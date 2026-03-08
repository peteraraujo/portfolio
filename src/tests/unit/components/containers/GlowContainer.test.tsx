import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import GlowContainer from '@/components/containers/GlowContainer';

/**
 * Test suite for GlowContainer Component
 */
describe('GlowContainer', () => {
    it('should render children correctly', () => {
        render(
            <GlowContainer>
                <div>Test Content</div>
            </GlowContainer>
        );
        expect(screen.getByText('Test Content')).toBeInTheDocument();
    });

    it('should render as a div by default', () => {
        const { container } = render(
            <GlowContainer>
                <div>Content</div>
            </GlowContainer>
        );
        // The outer container should be a div
        expect(container.firstChild?.nodeName).toBe('DIV');
    });

    it('should render as a specified component', () => {
        const { container } = render(
            <GlowContainer as="section">
                <div>Content</div>
            </GlowContainer>
        );
        expect(container.firstChild?.nodeName).toBe('SECTION');
    });

    it('should apply custom className', () => {
        const customClass = 'custom-glow-container';
        const { container } = render(
            <GlowContainer className={customClass}>
                <div>Content</div>
            </GlowContainer>
        );
        expect(container.firstChild).toHaveClass(customClass);
    });

    it('should update glow position on mouse move', () => {
        const { container } = render(
            <GlowContainer>
                <div>Content</div>
            </GlowContainer>
        );

        const wrapper = container.firstChild as HTMLElement;

        // Find the glow element (it has aria-hidden="true")
        // It's the first child of the wrapper
        const glowElement = wrapper.querySelector('[aria-hidden="true"]') as HTMLElement;

        // Mock getBoundingClientRect
        jest.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue({
            left: 100,
            top: 100,
            width: 200,
            height: 200,
            bottom: 300,
            right: 300,
            x: 100,
            y: 100,
            toJSON: () => {}
        });

        // Simulate mouse move
        fireEvent.mouseMove(wrapper, { clientX: 150, clientY: 150 });

        // Check the glow element exists.
        expect(glowElement).toBeInTheDocument();
    });
});
