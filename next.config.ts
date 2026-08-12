import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === 'development';

const defaultPolicy: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': ["'self'", "'unsafe-inline'", isDev ? "'unsafe-eval'" : ""].filter(Boolean),
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", "data:"],
    'font-src': ["'self'"],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
    'frame-src': [
        "'self'",
        "https://www.google.com/recaptcha/",
        "https://recaptcha.google.com/recaptcha/"
    ],
    'connect-src': [
        "'self'",
        "https://www.google.com/recaptcha/"
    ],
    'upgrade-insecure-requests': []
};

const contactPolicy: Record<string, string[]> = {
    ...defaultPolicy,
    'script-src': [...defaultPolicy['script-src'], 'https://www.google.com/recaptcha/', 'https://www.gstatic.com/recaptcha/'],
    'frame-src': [...defaultPolicy['frame-src'], 'https://www.google.com/recaptcha/', 'https://recaptcha.google.com/recaptcha/'],
    'connect-src': [...defaultPolicy['connect-src'], 'https://www.google.com/recaptcha/']
};

const stringifyPolicy = (policy: Record<string, string[]>) =>
    Object.entries(policy)
        .map(([key, values]) => (values.length > 0 ? `${key} ${values.join(' ')}` : key))
        .join('; ');

const defaultSecurityHeaders = [
    { key: 'X-DNS-Prefetch-Control', value: 'on' },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' }
];

const nextConfig: NextConfig = {
    output: "standalone",
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    {
                        key: 'Content-Security-Policy',
                        value: stringifyPolicy(defaultPolicy),
                    },
                ],
            },
            {
                source: "/contact",
                headers: [
                    {
                        key: 'Content-Security-Policy',
                        value: stringifyPolicy(contactPolicy),
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
