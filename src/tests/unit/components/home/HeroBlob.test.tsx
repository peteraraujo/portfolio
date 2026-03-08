
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HeroBlob } from '@/components/home/HeroBlob';

// Mock NavButton to avoid testing its implementation details
jest.mock('@/components/buttons/NavButton', () => {
    return function MockNavButton({ text, path }: { text: string; path: string }) {
        return <button data-testid="nav-button" data-path={path}>{text}</button>;
    };
});

/**
 * HeroBlob Component Test Suite
 *
 * This suite tests the HeroBlob component to ensure it renders correctly,
 * handles props as expected, and that its layout variations function properly.
 */
describe('HeroBlob', () => {
    // Test Section: Basic Rendering
    describe('Basic Rendering', () => {
        it('should render the title, paragraph, and button', () => {
            render(
                <HeroBlob
                    title="Test Title"
                    paragraph="Test paragraph."
                    buttonText="Click Me"
                    buttonPath="/test"
                />
            );

            expect(screen.getByText('Test Title')).toBeInTheDocument();
            expect(screen.getByText('Test paragraph.')).toBeInTheDocument();
            expect(screen.getByText('Click Me')).toBeInTheDocument();
        });
    });

    // Test Section: Prop Handling
    describe('Prop Handling', () => {
        it('should pass the correct path to NavButton', () => {
            render(
                <HeroBlob
                    title="Test Title"
                    paragraph="Test paragraph."
                    buttonText="Click Me"
                    buttonPath="/test"
                />
            );

            const button = screen.getByTestId('nav-button');
            expect(button).toHaveAttribute('data-path', '/test');
        });

        it('should apply the correct order classes for shapePosition="start"', () => {
            const { container } = render(
                <HeroBlob
                    title="Test Title"
                    paragraph="Test paragraph."
                    buttonText="Click Me"
                    buttonPath="/test"
                    shapePosition="start"
                />
            );

            const textWrapper = container.querySelector('.md\\:order-2');
            const shapeContainer = container.querySelector('.md\\:order-1');

            expect(textWrapper).toBeInTheDocument();
            expect(shapeContainer).toBeInTheDocument();
        });

        it('should apply the correct order classes for shapePosition="end" (default)', () => {
            const { container } = render(
                <HeroBlob
                    title="Test Title"
                    paragraph="Test paragraph."
                    buttonText="Click Me"
                    buttonPath="/test"
                />
            );

            const textWrapper = container.querySelector('.md\\:order-1');
            const shapeContainer = container.querySelector('.md\\:order-2');

            expect(textWrapper).toBeInTheDocument();
            expect(shapeContainer).toBeInTheDocument();
        });
    });
});
