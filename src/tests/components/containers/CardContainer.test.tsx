import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { OverlayCard, CardItem } from '@/components/containers/CardContainer';

/**
 * Test suite for OverlayCard Component
 */
describe('OverlayCard', () => {
    const mockData: CardItem = {
        id: 'card1',
        title: 'Test Card',
        image: {
            path: '/test-image.jpg',
            alt: 'Test Image Alt'
        }
    };

    it('should render the card with correct title and image', () => {
        render(<OverlayCard data={mockData} />);

        expect(screen.getByText('Test Card')).toBeInTheDocument();
        const img = screen.getByAltText('Test Image Alt');
        expect(img).toBeInTheDocument();
        expect(img).toHaveAttribute('src', expect.stringContaining(encodeURIComponent(mockData.image.path)));
    });

    it('should call onClick handler when clicked', () => {
        const handleClick = jest.fn();
        render(<OverlayCard data={mockData} onClick={handleClick} />);

        const card = screen.getByRole('button');
        fireEvent.click(card);

        expect(handleClick).toHaveBeenCalledTimes(1);
        expect(handleClick).toHaveBeenCalledWith('card1');
    });

    it('should handle keyboard interaction (Enter key)', () => {
        const handleClick = jest.fn();
        render(<OverlayCard data={mockData} onClick={handleClick} />);

        const card = screen.getByRole('button');
        fireEvent.keyDown(card, { key: 'Enter' });

        expect(handleClick).toHaveBeenCalledTimes(1);
        expect(handleClick).toHaveBeenCalledWith('card1');
    });

    it('should handle keyboard interaction (Space key)', () => {
        const handleClick = jest.fn();
        render(<OverlayCard data={mockData} onClick={handleClick} />);

        const card = screen.getByRole('button');
        fireEvent.keyDown(card, { key: ' ' });

        expect(handleClick).toHaveBeenCalledTimes(1);
        expect(handleClick).toHaveBeenCalledWith('card1');
    });

    it('should display error message if image fails to load', () => {
        render(<OverlayCard data={mockData} />);

        const img = screen.getByAltText('Test Image Alt');
        fireEvent.error(img);

        expect(screen.getByText('Image not available')).toBeInTheDocument();
        expect(screen.queryByAltText('Test Image Alt')).not.toBeInTheDocument();
    });

    it('should have correct accessibility attributes', () => {
        render(<OverlayCard data={mockData} />);

        const card = screen.getByRole('button');
        expect(card).toHaveAttribute('aria-label', 'View details for Test Card');
        expect(card).toHaveAttribute('tabIndex', '0');
    });
});
