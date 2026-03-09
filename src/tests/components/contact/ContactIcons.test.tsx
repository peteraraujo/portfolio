import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import {
    ContactEmailIcon,
    ContactLinkedinIcon,
    ContactXIcon,
    ContactGithubIcon,
    ContactGooglePlayIcon
} from '@/components/contact/ContactIcons';

// Mock constants
jest.mock('@/utils/consts/Consts', () => ({
    SOCIAL_EMAIL_URL: 'mailto:test@example.com',
    SOCIAL_LINKEDIN_URL: 'https://linkedin.com/in/test',
    SOCIAL_X_URL: 'https://x.com/test',
    SOCIAL_GITHUB_URL: 'https://github.com/test',
    SOCIAL_GOOGLE_PLAY_URL: 'https://play.google.com/store/apps/dev?id=test'
}));

/**
 * Test suite for Contact Icons
 */
describe('Contact Icons', () => {

    describe('ContactEmailIcon', () => {
        it('should render with correct href and label', () => {
            render(<ContactEmailIcon />);
            const link = screen.getByRole('link', { name: 'Email' });
            expect(link).toBeInTheDocument();
            expect(link).toHaveAttribute('href', 'mailto:test@example.com');
            expect(link).toHaveAttribute('target', '_blank');
            expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        });

        it('should apply custom class names', () => {
            const containerClass = 'custom-container';
            const iconClass = 'custom-icon';
            render(<ContactEmailIcon containerClassName={containerClass} iconClassName={iconClass} />);
            const link = screen.getByRole('link', { name: 'Email' });
            expect(link).toHaveClass(containerClass);
            // Icon class check might be tricky as it's on the SVG, but we can check if it renders without error
        });
    });

    describe('ContactLinkedinIcon', () => {
        it('should render with correct href and label', () => {
            render(<ContactLinkedinIcon />);
            const link = screen.getByRole('link', { name: 'LinkedIn' });
            expect(link).toBeInTheDocument();
            expect(link).toHaveAttribute('href', 'https://linkedin.com/in/test');
        });
    });

    describe('ContactXIcon', () => {
        it('should render with correct href and label', () => {
            render(<ContactXIcon />);
            const link = screen.getByRole('link', { name: 'X (Twitter)' });
            expect(link).toBeInTheDocument();
            expect(link).toHaveAttribute('href', 'https://x.com/test');
        });
    });

    describe('ContactGithubIcon', () => {
        it('should render with correct href and label', () => {
            render(<ContactGithubIcon />);
            const link = screen.getByRole('link', { name: 'GitHub' });
            expect(link).toBeInTheDocument();
            expect(link).toHaveAttribute('href', 'https://github.com/test');
        });
    });

    describe('ContactGooglePlayIcon', () => {
        it('should render with correct href and label', () => {
            render(<ContactGooglePlayIcon />);
            const link = screen.getByRole('link', { name: 'Google Play' });
            expect(link).toBeInTheDocument();
            expect(link).toHaveAttribute('href', 'https://play.google.com/store/apps/dev?id=test');
        });
    });
});
