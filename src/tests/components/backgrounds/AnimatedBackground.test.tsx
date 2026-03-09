import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import AuroraBackground from '@/components/backgrounds/AnimatedBackground';

// Mocks
class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
}

window.ResizeObserver = ResizeObserver;

/**
 * Test suite for AuroraBackground Component
 */
describe('AuroraBackground', () => {
    let originalGetContext: any;

    beforeAll(() => {
        originalGetContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = jest.fn(() => ({
            clearRect: jest.fn(),
            beginPath: jest.fn(),
            arc: jest.fn(),
            fill: jest.fn(),
            scale: jest.fn(),
        })) as any;
    });

    afterAll(() => {
        HTMLCanvasElement.prototype.getContext = originalGetContext;
    });

    it('should render the canvas element', () => {
        const { container } = render(<AuroraBackground />);
        const canvas = container.querySelector('canvas');
        expect(canvas).toBeInTheDocument();
    });

    it('should have aria-hidden attribute set to true', () => {
        const { container } = render(<AuroraBackground />);
        const wrapper = container.firstChild;
        expect(wrapper).toHaveAttribute('aria-hidden', 'true');
    });

    it('should apply custom className', () => {
        const customClass = 'custom-bg-class';
        const { container } = render(<AuroraBackground className={customClass} />);
        const wrapper = container.firstChild;
        expect(wrapper).toHaveClass(customClass);
    });
});
