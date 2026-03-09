import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { PeterAraujoLogo } from '@/components/images/PeterAraujoLogo';

/**
 * Test suite for PeterAraujoLogo Component
 */
describe('PeterAraujoLogo', () => {
    it('should render the logo SVG', () => {
        render(<PeterAraujoLogo />);
        const svg = screen.getByRole('img', { name: "Peter's Logo" });
        expect(svg).toBeInTheDocument();
        expect(svg.tagName).toBe('svg');
    });

    it('should apply custom className', () => {
        const customClass = 'custom-logo-class';
        render(<PeterAraujoLogo className={customClass} />);
        const svg = screen.getByRole('img', { name: "Peter's Logo" });
        expect(svg).toHaveClass(customClass);
    });

    it('should pass other props to the SVG element', () => {
        render(<PeterAraujoLogo data-testid="logo-test" width="100" height="100" />);
        const svg = screen.getByTestId('logo-test');
        expect(svg).toHaveAttribute('width', '100');
        expect(svg).toHaveAttribute('height', '100');
    });

    it('should have correct accessibility attributes', () => {
        render(<PeterAraujoLogo />);
        const svg = screen.getByRole('img', { name: "Peter's Logo" });
        expect(svg).toHaveAttribute('aria-label', "Peter's Logo");
    });
});
