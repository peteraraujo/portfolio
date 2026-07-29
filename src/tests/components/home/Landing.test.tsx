
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Landing from '@/app/(home)/_components/Landing';

/**
 * Landing Component Test Suite
 *
 * This suite tests the Landing component to ensure it renders all
 * its constituent parts correctly, including the logo, name, and subtext.
 */
describe('Landing', () => {
    // Test Section: Basic Rendering
    describe('Basic Rendering', () => {
        it('should render the logo', () => {
            render(<Landing />);
            expect(screen.getByLabelText('Peter Araujo Logo')).toBeInTheDocument();
        });

        it('should render the name', () => {
            render(<Landing />);
            expect(screen.getByLabelText('Peter Araujo')).toBeInTheDocument();
        });

        it('should render the default subtext', () => {
            render(<Landing />);
            expect(screen.getByText('Passionate about elegant design and efficient code.')).toBeInTheDocument();
        });
    });

    // Test Section: Prop Handling
    describe('Prop Handling', () => {
        it('should render custom subtext when provided', () => {
            const customSubtext = 'This is a custom subtext.';
            render(<Landing subtext={customSubtext} />);
            expect(screen.getByText(customSubtext)).toBeInTheDocument();
        });
    });
});
