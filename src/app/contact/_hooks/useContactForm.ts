'use client'

import { useState, useCallback, ChangeEvent, FormEvent } from 'react';
import { saveContactMessage } from '../_actions/actions';

// Types

export interface FormDataState {
    readonly name: string;
    readonly email: string;
    readonly message: string;
}

export interface FormErrors {
    readonly name?: string;
    readonly email?: string;
    readonly message?: string;
}

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

// Hook

export const useContactForm = () => {
    const [formData, setFormData] = useState<FormDataState>({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState<FormErrors>({});
    const [status, setStatus] = useState<FormStatus>('idle');
    const [serverError, setServerError] = useState<string | null>(null);

    const handleChange = useCallback((e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (name in errors) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name as keyof FormErrors];
                return newErrors;
            });
        }
    }, [errors]);

    const handleSubmit = useCallback(async (e: FormEvent) => {
        e.preventDefault();
        setServerError(null);

        // Validation
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) newErrors.name = "Name is required.";
        if (!formData.email.trim()) newErrors.email = "Email is required.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Email is invalid.";
        if (!formData.message.trim()) newErrors.message = "Message is required.";

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        setStatus('submitting');
        try {
            await new Promise<void>(resolve => {
                if (window.grecaptcha?.enterprise) {
                    window.grecaptcha.enterprise.ready(() => resolve());
                } else {
                    resolve();
                }
            });

            if (!window.grecaptcha?.enterprise) {
                console.error("reCAPTCHA not loaded");
                setStatus('error');
                setServerError("Security check failed. Please refresh the page.");
                return;
            }

            const token = await window.grecaptcha.enterprise.execute(
                process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!,
                { action: 'contact' }
            );

            const fd = new FormData();
            fd.append('name', formData.name);
            fd.append('email', formData.email);
            fd.append('message', formData.message);
            fd.append('token', token);

            const result = await saveContactMessage(fd);

            if (result.success) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => {
                    setStatus('idle');
                    setServerError(null);
                }, 5000);
            } else {
                setStatus('error');
                setServerError(result.error || "Something went wrong. Please try again.");
                setTimeout(() => {
                    setStatus('idle');
                    setServerError(null);
                }, 5000);
            }

        } catch (error) {
            console.error("Form submission error:", error);
            setStatus('error');
            setServerError("An unexpected error occurred.");
            setTimeout(() => {
                setStatus('idle');
                setServerError(null);
            }, 5000);
        }
    }, [formData]);

    return { formData, errors, status, serverError, handleChange, handleSubmit };
};
