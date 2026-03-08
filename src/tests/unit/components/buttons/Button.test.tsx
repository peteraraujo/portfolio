import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from '@/components/buttons/Button';

/**
 * Test suite for Button Component
 */
describe('Button', () => {
    it('should render the button with the correct text', () => {
        render(<Button text="Click Me" />);
        const button = screen.getByRole('button', { name: 'Click Me' });
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent('Click Me');
    });

    it('should call onClick handler when clicked', () => {
        const handleClick = jest.fn();
        render(<Button text="Click Me" onClick={handleClick} />);
        const button = screen.getByRole('button', { name: 'Click Me' });
        fireEvent.click(button);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should be disabled when the disabled prop is true', () => {
        const handleClick = jest.fn();
        render(<Button text="Click Me" onClick={handleClick} disabled />);
        const button = screen.getByRole('button', { name: 'Click Me' });
        expect(button).toBeDisabled();
        fireEvent.click(button);
        expect(handleClick).not.toHaveBeenCalled();
    });

    it('should apply custom className', () => {
        const customClass = 'custom-btn-class';
        render(<Button text="Click Me" className={customClass} />);
        const button = screen.getByRole('button', { name: 'Click Me' });
        expect(button).toHaveClass(customClass);
    });

    it('should pass other props to the button element', () => {
        render(<Button text="Click Me" data-testid="custom-button" />);
        const button = screen.getByTestId('custom-button');
        expect(button).toBeInTheDocument();
    });
});
