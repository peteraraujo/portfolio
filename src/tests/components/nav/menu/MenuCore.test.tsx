import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import MenuCore from '@/components/nav/menu/MenuCore';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { Route } from '@/utils/metadata/Routes';

// Mocks
jest.mock('next/navigation', () => ({
    usePathname: jest.fn(),
}));

jest.mock('@/context/ThemeContext', () => ({
    useTheme: jest.fn(),
}));

const mockMenuItems: Route[] = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
];

/**
 * MenuCore Component Test Suite
 *
 * This suite tests the MenuCore component, covering its desktop and mobile
 * behaviors, theme switching, active link highlighting, and scroll interactions.
 */
describe('MenuCore', () => {
    let mockSetTheme: jest.Mock;

    beforeEach(() => {
        mockSetTheme = jest.fn();
        (useTheme as jest.Mock).mockReturnValue({
            theme: 'light',
            setTheme: mockSetTheme,
        });
        (usePathname as jest.Mock).mockReturnValue('/');
        
        // Mock for ResizeObserver
        window.ResizeObserver = jest.fn().mockImplementation(() => ({
            observe: jest.fn(),
            unobserve: jest.fn(),
            disconnect: jest.fn(),
        }));

        // Reset window properties
        Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1024 });
        Object.defineProperty(window, 'scrollY', { writable: true, configurable: true, value: 0 });
        window.dispatchEvent(new Event('resize'));
    });

    // Desktop Menu
    describe('Desktop Menu', () => {
        it('should render navigation links', () => {
            render(<MenuCore menuItems={mockMenuItems} />);
            expect(screen.getByText('Home')).toBeInTheDocument();
            expect(screen.getByText('About')).toBeInTheDocument();
            expect(screen.getByText('Projects')).toBeInTheDocument();
        });

        it('should highlight the active link', () => {
            (usePathname as jest.Mock).mockReturnValue('/about');
            render(<MenuCore menuItems={mockMenuItems} />);
            const activeLink = screen.getByText('About');
            expect(activeLink).toHaveClass('text-on-surface-variant');
        });

        it('should open the theme dropdown and allow changing themes', () => {
            render(<MenuCore menuItems={mockMenuItems} />);
            const themeButton = screen.getByLabelText('Change theme');
            fireEvent.click(themeButton);

            const darkThemeOption = screen.getByText('dark');
            fireEvent.click(darkThemeOption);
            expect(mockSetTheme).toHaveBeenCalledWith('dark');
        });
    });

    // Scroll Behavior
    describe('Scroll Behavior', () => {
        it('should hide logo and theme button on scroll', async () => {
            render(<MenuCore menuItems={mockMenuItems} />);
            
            expect(screen.getByLabelText('Change theme')).toBeInTheDocument();

            fireEvent.scroll(window, { target: { scrollY: 100 } });

            await waitFor(() => {
                expect(screen.queryByLabelText('Change theme')).not.toBeInTheDocument();
            });
        });
    });

    // Mobile Menu
    describe('Mobile Menu', () => {
        beforeEach(() => {
            Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 500 });
            window.dispatchEvent(new Event('resize'));
        });

        it('should open the mobile menu on hamburger click', async () => {
            render(<MenuCore menuItems={mockMenuItems} />);
            
            expect(screen.getAllByText('Home')).toHaveLength(1);

            const hamburgerButton = screen.getByLabelText('Open menu');
            fireEvent.click(hamburgerButton);

            await waitFor(() => {
                expect(screen.getAllByText('Home')).toHaveLength(2);
                expect(screen.getAllByText('About')).toHaveLength(2);
                expect(screen.getAllByText('Projects')).toHaveLength(2);
            });
        });

        it('should allow changing themes from the mobile menu', async () => {
            render(<MenuCore menuItems={mockMenuItems} />);
            fireEvent.click(screen.getByLabelText('Open menu'));

            await waitFor(() => {
                expect(screen.getByLabelText('Light theme')).toBeInTheDocument();
            });

            const darkThemeButton = screen.getByLabelText('Dark theme');
            fireEvent.click(darkThemeButton);
            expect(mockSetTheme).toHaveBeenCalledWith('dark');

            const lightThemeButton = screen.getByLabelText('Light theme');
            fireEvent.click(lightThemeButton);
            expect(mockSetTheme).toHaveBeenCalledWith('light');

            const systemThemeButton = screen.getByLabelText('System theme');
            fireEvent.click(systemThemeButton);
            expect(mockSetTheme).toHaveBeenCalledWith('system');
        });

        it('should close the mobile menu when a link is clicked', async () => {
            render(<MenuCore menuItems={mockMenuItems} />);
            fireEvent.click(screen.getByLabelText('Open menu'));

            await waitFor(() => {
                expect(screen.getAllByText('Home')).toHaveLength(2);
            });

            const homeLinks = screen.getAllByText('Home');
            const mobileHomeLink = homeLinks[homeLinks.length - 1];
            fireEvent.click(mobileHomeLink);

            await waitFor(() => {
                expect(screen.getAllByText('Home')).toHaveLength(1);
            });
        });

        it('should close the mobile menu when clicking outside', async () => {
            render(<MenuCore menuItems={mockMenuItems} />);
            fireEvent.click(screen.getByLabelText('Open menu'));

            await waitFor(() => {
                expect(screen.getAllByText('Home')).toHaveLength(2);
            });

            fireEvent.mouseDown(document.body);

            await waitFor(() => {
                expect(screen.getAllByText('Home')).toHaveLength(1);
            });
        });
    });
});
