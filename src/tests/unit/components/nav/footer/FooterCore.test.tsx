
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FooterCore from '@/components/nav/footer/FooterCore';

/**
 * FooterCore Component Test Suite
 *
 * This suite tests the FooterCore component to ensure it renders all expected
 * elements, including navigation links, social media icons, and copyright information.
 */
describe('FooterCore', () => {
    // Test Section: Basic Rendering
    describe('Basic Rendering', () => {
        beforeEach(() => {
            render(<FooterCore />);
        });

        it('should render the logo', () => {
            expect(screen.getByLabelText('Go to homepage')).toBeInTheDocument();
        });

        it('should render the default navigation links', () => {
            expect(screen.getByText('Home')).toBeInTheDocument();
            expect(screen.getByText('Projects')).toBeInTheDocument();
            expect(screen.getByText('About')).toBeInTheDocument();
            expect(screen.getByText('Contact')).toBeInTheDocument();
        });

        it('should render all social media icons', () => {
            expect(screen.getByLabelText('Social Media Links')).toBeInTheDocument();
            // Check for the presence of the container for each icon
            const socialLinks = screen.getByLabelText('Social Media Links');
            expect(socialLinks.children.length).toBe(5);
        });

        it('should render the copyright notice with the current year', () => {
            const currentYear = new Date().getFullYear();
            const copyrightText = `Copyright © 2023–${currentYear}, Peter Araujo. All rights reserved.`;
            expect(screen.getByText(copyrightText)).toBeInTheDocument();
        });
    });

    // Test Section: Prop Handling
    describe('Prop Handling', () => {
        it('should render custom page links when provided', () => {
            const customLinks = [
                { name: 'Custom1', path: '/custom1' },
                { name: 'Custom2', path: '/custom2' },
            ];
            render(<FooterCore pageLinks={customLinks} />);

            expect(screen.getByText('Custom1')).toBeInTheDocument();
            expect(screen.getByText('Custom2')).toBeInTheDocument();
            // Default links should not be present
            expect(screen.queryByText('Home')).not.toBeInTheDocument();
        });
    });
});
