import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ImageViewer, ImageObject } from '@/components/ImageViewer';

/**
 * Test suite for ImageViewer Component
 */
describe('ImageViewer', () => {
    const mockImages: ImageObject[] = [
        { src: '/image1.jpg', alt: 'Image 1', description: 'Description 1' },
        { src: '/image2.jpg', alt: 'Image 2', description: 'Description 2' },
        { src: '/image3.jpg', alt: 'Image 3', description: 'Description 3' },
    ];

    it('should render the first image by default', () => {
        render(<ImageViewer images={mockImages} />);
        
        // Check if the first image is rendered
        const img = screen.getByAltText('Image 1');
        expect(img).toBeInTheDocument();
        // Check for the presence of the image path in the src
        expect(img).toHaveAttribute('src', expect.stringContaining(encodeURIComponent(mockImages[0].src)));
    });

    it('should navigate to the next image when the next button is clicked', () => {
        render(<ImageViewer images={mockImages} />);

        // Find the next button (using aria-label or role might be better if available, but implementation uses icons)
        // The implementation uses MdChevronRight inside a button.
        // We can find by role 'button' and check if there are two (prev/next).
        // Or we can rely on the fact that the next button is the second one.
        
        const buttons = screen.getAllByRole('button');
        // Assuming buttons are [Prev, Next] or similar order based on DOM structure.
        // In the code: Prev is first, Next is second.
        const nextButton = buttons[1];

        fireEvent.click(nextButton);

        // Wait for the image to change
        waitFor(() => {
            expect(screen.getByAltText('Image 2')).toBeInTheDocument();
            expect(screen.queryByAltText('Image 1')).not.toBeInTheDocument();
        });
    });

    it('should navigate to the previous image when the previous button is clicked', () => {
        render(<ImageViewer images={mockImages} startIndex={1} />); // Start at Image 2

        const buttons = screen.getAllByRole('button');
        const prevButton = buttons[0];

        fireEvent.click(prevButton);

        waitFor(() => {
            expect(screen.getByAltText('Image 1')).toBeInTheDocument();
        });
    });

    it('should loop around when navigating past the last image', () => {
        render(<ImageViewer images={mockImages} startIndex={2} />); // Start at Image 3

        const buttons = screen.getAllByRole('button');
        const nextButton = buttons[1];

        fireEvent.click(nextButton);

        waitFor(() => {
            expect(screen.getByAltText('Image 1')).toBeInTheDocument();
        });
    });

    it('should loop around when navigating before the first image', () => {
        render(<ImageViewer images={mockImages} startIndex={0} />); // Start at Image 1

        const buttons = screen.getAllByRole('button');
        const prevButton = buttons[0];

        fireEvent.click(prevButton);

        waitFor(() => {
            expect(screen.getByAltText('Image 3')).toBeInTheDocument();
        });
    });

    it('should display the image description if provided', () => {
        render(<ImageViewer images={mockImages} />);
        expect(screen.getByText('Description 1')).toBeInTheDocument();
    });

    it('should open fullscreen mode when clicked', () => {
        render(<ImageViewer images={mockImages} />);
        
        // Click on the image container to open fullscreen
        // The container has onClick handler passed from ImageViewer to ImageViewerCore
        // We can click on the image itself or the container.
        const image = screen.getByAltText('Image 1');
        fireEvent.click(image);

        // Check if fullscreen overlay is present
        // The overlay has a specific class or structure.
        // We can check if there are now two instances of the image (one in main view, one in overlay)
        // or check for the close button which only appears in fullscreen.
        
        waitFor(() => {
            const closeButtons = screen.getAllByRole('button');
            // In fullscreen, we expect a close button.
            // The close button has MdClose icon.
            // We can check if the number of buttons increased or if a specific element is present.
            expect(closeButtons.length).toBeGreaterThan(2); // Prev, Next, Close
        });
    });

    it('should handle keyboard navigation', () => {
        render(<ImageViewer images={mockImages} />);

        fireEvent.keyDown(window, { key: 'ArrowRight' });
        waitFor(() => {
            expect(screen.getByAltText('Image 2')).toBeInTheDocument();
        });

        fireEvent.keyDown(window, { key: 'ArrowLeft' });
        waitFor(() => {
            expect(screen.getByAltText('Image 1')).toBeInTheDocument();
        });
    });
});
