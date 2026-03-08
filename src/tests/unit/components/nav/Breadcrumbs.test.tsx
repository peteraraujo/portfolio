
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Breadcrumbs from '@/components/nav/Breadcrumbs';
import { usePathname } from 'next/navigation';

// Mock next/navigation
jest.mock('next/navigation', () => ({
    usePathname: jest.fn(),
}));

/**
 * Breadcrumbs Component Test Suite
 *
 * This suite tests the Breadcrumbs component to ensure it correctly parses
 * the current path, renders the appropriate breadcrumb items, and handles
 * edge cases like long paths or the home page.
 */
describe('Breadcrumbs', () => {
    // Test Section: Basic Rendering
    describe('Basic Rendering', () => {
        it('should not render on the home page', () => {
            (usePathname as jest.Mock).mockReturnValue('/');
            const { container } = render(<Breadcrumbs />);
            expect(container).toBeEmptyDOMElement();
        });

        it('should render breadcrumbs for a simple path', () => {
            (usePathname as jest.Mock).mockReturnValue('/about');
            render(<Breadcrumbs />);
            
            expect(screen.getByText('Home')).toBeInTheDocument();
            expect(screen.getByText('About')).toBeInTheDocument();
        });

        it('should render breadcrumbs for a nested path', () => {
            (usePathname as jest.Mock).mockReturnValue('/blog/post-1');
            render(<Breadcrumbs />);

            expect(screen.getByText('Home')).toBeInTheDocument();
            expect(screen.getByText('Blog')).toBeInTheDocument();
            expect(screen.getByText('Post-1')).toBeInTheDocument();
        });
    });

    // Test Section: Truncation and Ellipsis
    describe('Truncation and Ellipsis', () => {
        it('should truncate long labels', () => {
            (usePathname as jest.Mock).mockReturnValue('/very-long-path-name-that-should-be-truncated');
            render(<Breadcrumbs />);

            expect(screen.getByText(/Very-long-path-name-.../)).toBeInTheDocument();
        });

        it('should show ellipsis for very deep paths', () => {
            (usePathname as jest.Mock).mockReturnValue('/a/b/c/d/e');
            render(<Breadcrumbs />);

            expect(screen.getByText('Home')).toBeInTheDocument();
            expect(screen.getByText('...')).toBeInTheDocument();
            expect(screen.getByText('D')).toBeInTheDocument();
            expect(screen.getByText('E')).toBeInTheDocument();
            // Intermediate items should be hidden
            expect(screen.queryByText('A')).not.toBeInTheDocument();
            expect(screen.queryByText('B')).not.toBeInTheDocument();
            expect(screen.queryByText('C')).not.toBeInTheDocument();
        });
    });
});
