'use client'

import React, { useEffect } from 'react';
import Script from 'next/script'
import {
    STYLE_MAX_CONTENT_WIDTH,
    STYLE_PAGE_MENU_PADDING,
    STYLE_SURFACE
} from "@/utils/styles/GlobalStyles";
import { useContactForm } from './useContactForm';
import ContactInfo from './ContactInfo';

// Styles

const STYLE_PAGE = `
${STYLE_PAGE_MENU_PADDING}
w-full min-h-screen relative overflow-hidden
flex items-center
justify-center p-4
text-on-background`;

const STYLE_FORM_CARD = `
 p-8 w-full
${STYLE_SURFACE}
rounded-2xl `;

const STYLE_SUCCESS_MESSAGE_BOX = `
py-3 px-4
bg-tertiary-container/20 
border border-tertiary/20 rounded-lg
text-center text-on-tertiary-container font-medium select-none`;

const STYLE_ERROR_MESSAGE_BOX = `
py-3 px-4
bg-error-container/20 
border border-error/20 rounded-lg
text-center text-on-error-container font-medium select-none
`;

const STYLE_INPUT = `
w-full p-3 my-2
bg-transparent
border-2 border-outline-variant/20 rounded-lg
placeholder:text-on-surface-variant/80 select-none
transition-all duration-300
focus:border-outline-variant/40 focus:bg-secondary-container/10  focus:outline-none`;

const STYLE_BUTTON = `
w-full
py-3
bg-primary/20
select-none
border border-outline-variant/10 rounded-full shadow-xl
text-on-primary-container font-bold
transition-all duration-300 ease-in-out
hover:bg-primary/30
active:scale-[0.98]
disabled:opacity-50
disabled:cursor-not-allowed`;

const STYLE_ERROR_TEXT = `
mt-2
select-none
text-error text-sm`;

// Types

interface ContactPageData {
    readonly title: string;
    readonly content: string;
}

interface ContactPageProps {
    readonly data: ContactPageData;
}

/**
 * ContactPage Component
 *
 * Renders the contact form and information section.
 * Handles reCAPTCHA integration and form submission.
 */
const ContactPage = ({ data }: ContactPageProps) => {
    const { formData, errors, status, serverError, handleChange, handleSubmit } = useContactForm();
    const recaptchaKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

    // Manage reCAPTCHA badge visibility
    useEffect(() => {
        let interval: NodeJS.Timeout;

        const setBadgeVisibility = (visible: boolean) => {
            try {
                const badge = document.querySelector<HTMLElement>('.grecaptcha-badge');
                if (badge) {
                    badge.style.visibility = visible ? 'visible' : 'hidden';
                    return true;
                }
                return false;
            } catch (e) {
                return false;
            }
        };

        const showBadge = () => {
             if (!setBadgeVisibility(true)) {
                let attempts = 0;
                interval = setInterval(() => {
                    attempts++;
                    if (setBadgeVisibility(true) || attempts >= 10) {
                        clearInterval(interval);
                    }
                }, 500);
            }
        }

        if (window.grecaptcha?.enterprise) {
             window.grecaptcha.enterprise.ready(showBadge);
        } else {
            showBadge();
        }

        return () => {
            if (interval) clearInterval(interval);
            setBadgeVisibility(false);
        };
    }, []);

    return (
        <main className={STYLE_PAGE}>
            {recaptchaKey && (
                <Script
                    src={`https://www.google.com/recaptcha/enterprise.js?render=${recaptchaKey}`}
                    strategy="afterInteractive"
                />
            )}

            <div className={`${STYLE_MAX_CONTENT_WIDTH} relative z-10 w-full grid md:grid-cols-2 gap-8 items-center`}>
                <ContactInfo title={data.title} content={data.content} />

                <section className={STYLE_FORM_CARD}>
                    <form onSubmit={handleSubmit} className="space-y-6 bg-transparent" noValidate>
                        <label className="block">
                            <span className="sr-only">Your Name</span>
                            <input
                                type="text"
                                name="name"
                                placeholder="What's your name?"
                                value={formData.name}
                                onChange={handleChange}
                                className={STYLE_INPUT}
                                aria-invalid={!!errors.name}
                                aria-describedby={errors.name ? "name-error" : undefined}
                                disabled={status === 'submitting'}
                            />
                            {errors.name && <p id="name-error" className={STYLE_ERROR_TEXT}>{errors.name}</p>}
                        </label>
                        <label className="block">
                            <span className="sr-only">Your Email</span>
                            <input
                                type="email"
                                name="email"
                                placeholder="And your email?"
                                value={formData.email}
                                onChange={handleChange}
                                className={STYLE_INPUT}
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? "email-error" : undefined}
                                disabled={status === 'submitting'}
                            />
                            {errors.email && <p id="email-error" className={STYLE_ERROR_TEXT}>{errors.email}</p>}
                        </label>
                        <label className="block">
                            <span className="sr-only">Your Message</span>
                            <textarea
                                name="message"
                                placeholder="What's on your mind?"
                                value={formData.message}
                                onChange={handleChange}
                                className={STYLE_INPUT + " resize-none"}
                                rows={4}
                                aria-invalid={!!errors.message}
                                aria-describedby={errors.message ? "message-error" : undefined}
                                disabled={status === 'submitting'}
                            />
                            {errors.message && <p id="message-error" className={STYLE_ERROR_TEXT}>{errors.message}</p>}
                        </label>

                        {status === 'success' && (
                            <div className={STYLE_SUCCESS_MESSAGE_BOX} role="alert">
                                Message Sent! Thank you.
                            </div>
                        )}
                        {status === 'error' && (
                            <div className={STYLE_ERROR_MESSAGE_BOX} role="alert">
                                {serverError || "Something went wrong. Please try again."}
                            </div>
                        )}

                        {(status === 'idle' || status === 'submitting') && (
                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className={STYLE_BUTTON}
                            >
                                {status === 'submitting' ? 'Sending...' : 'Send'}
                            </button>
                        )}
                    </form>
                </section>
            </div>
        </main>
    );
};

export default ContactPage;
