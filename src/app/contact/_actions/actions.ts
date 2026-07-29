'use server'

import prisma from '@/lib/db/Prisma'
import { headers } from 'next/headers'

// Types

interface SaveContactMessageResult {
    success: boolean;
    error?: string;
}

interface RecaptchaAssessment {
    tokenProperties?: {
        valid?: boolean;
        action?: string;
    };
    riskAnalysis?: {
        score?: number;
    };
}

// Constants

const RECAPTCHA_ACTION = 'contact';
const RECAPTCHA_SCORE_THRESHOLD = 0.5;

// Helpers

/**
 * Sanitizes input string by removing potential XSS vectors and trimming whitespace.
 * @param input - The raw input string.
 * @param maxLen - Maximum allowed length.
 * @returns Sanitized string.
 */
function sanitizeString(input: string, maxLen = 1000): string {
    if (!input) return '';
    // Remove control characters and trim
    let sanitized = input.trim().replace(/[\x00-\x1F\x7F]/g, "");
    // Basic HTML entity encoding for <, >, ", ', &
    sanitized = sanitized
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    return sanitized.slice(0, maxLen);
}

/**
 * Validates email format using a stricter regex.
 * @param email - The email address to validate.
 * @returns True if valid, false otherwise.
 */
function isValidEmail(email: string): boolean {
    // RFC 5322 compliant regex (simplified for common use cases)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}

// Actions

export async function saveContactMessage(formData: FormData): Promise<SaveContactMessageResult> {
    try {
        // Get config
        const projectId = process.env.GCLOUD_PROJECT_ID;
        const apiKey = process.env.RECAPTCHA_ENTERPRISE_API_KEY;
        const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

        if (!projectId || !apiKey || !siteKey) {
            console.error('Missing reCAPTCHA configuration.');
            return { success: false, error: 'Server configuration error.' };
        }

        // Validate input
        const rawName = formData.get('name');
        const rawEmail = formData.get('email');
        const rawMessage = formData.get('message');
        const rawToken = formData.get('token');

        const name = typeof rawName === 'string' ? sanitizeString(rawName, 200) : '';
        const email = typeof rawEmail === 'string' ? sanitizeString(rawEmail, 200) : '';
        const message = typeof rawMessage === 'string' ? sanitizeString(rawMessage, 2000) : '';
        const token = typeof rawToken === 'string' ? rawToken : '';

        if (!name || !email || !message) {
            return { success: false, error: 'All fields are required.' };
        }
        if (!isValidEmail(email)) {
            return { success: false, error: 'Invalid email address.' };
        }
        if (!token) {
             return { success: false, error: 'Security check failed.' };
        }

        // Get request info
        const headersList = await headers();
        const userAgent = headersList.get('user-agent') || '';
        const forwarded = headersList.get('x-forwarded-for');
        const userIpAddress = forwarded ? forwarded.split(',')[0].trim() : '0.0.0.0';

        // Verify reCAPTCHA
        const verifyRes = await fetch(
            `https://recaptchaenterprise.googleapis.com/v1/projects/${projectId}/assessments?key=${apiKey}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'User-Agent': 'Next.js-App'
                },
                body: JSON.stringify({
                    event: {
                        token,
                        expectedAction: RECAPTCHA_ACTION,
                        siteKey,
                        userAgent,
                        userIpAddress,
                    },
                }),
            }
        );

        if (!verifyRes.ok) {
            console.error('reCAPTCHA verification failed:', verifyRes.statusText);
            return { success: false, error: 'Verification failed.' };
        }

        const result = (await verifyRes.json()) as RecaptchaAssessment;

        if (!result.tokenProperties?.valid) {
            console.warn('Invalid reCAPTCHA token:', result);
            return { success: false, error: 'Invalid reCAPTCHA token.' };
        }

        if (result.tokenProperties.action !== RECAPTCHA_ACTION) {
            console.warn('reCAPTCHA action mismatch:', result.tokenProperties.action);
            return { success: false, error: 'reCAPTCHA action mismatch.' };
        }

        if (typeof result.riskAnalysis?.score !== 'number' || result.riskAnalysis.score < RECAPTCHA_SCORE_THRESHOLD) {
            console.warn('Low reCAPTCHA score:', result.riskAnalysis?.score);
            return { success: false, error: 'Security check failed (low score).' };
        }

        // Save to database
        // Note: Prisma handles SQL injection protection automatically.
        await prisma.contact_messages.create({
            data: { name, email, message },
        });

        return { success: true };

    } catch (error) {
        console.error('Error saving contact message:', error);
        return { success: false, error: 'An unexpected error occurred.' };
    }
}
