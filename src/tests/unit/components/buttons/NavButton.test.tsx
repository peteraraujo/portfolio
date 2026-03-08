import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import NavButton from '@/components/buttons/NavButton';
import { useRouter } from 'next/navigation';

// Mock useRouter
jest.mock('next/navigation', () => ({
    useRouter: jest.fn(),
}));

/**
 * Test suite for NavButton Component
 */
describe('NavButton', () => {
    const mockPush = jest.fn();

    beforeEach(() => {
        (useRouter as jest.Mock).mockReturnValue({
            push: mockPush,
        });
        mockPush.mockClear();
    });

    it('should render the button with the correct text', () => {
        render(<NavButton text="Go Home" path="/" />);
        const button = screen.getByRole('button', { name: 'Go Home' });
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent('Go Home');
    });

    it('should navigate to the correct path when clicked', () => {
        render(<NavButton text="Go Home" path="/home" />);
        const button = screen.getByRole('button', { name: 'Go Home' });
        fireEvent.click(button);
        expect(mockPush).toHaveBeenCalledTimes(1);
        expect(mockPush).toHaveBeenCalledWith('/home');
    });

    it('should have type="button"', () => {
        render(<NavButton text="Go Home" path="/" />);
        const button = screen.getByRole('button', { name: 'Go Home' });
        expect(button).toHaveAttribute('type', 'button');
    });
});
