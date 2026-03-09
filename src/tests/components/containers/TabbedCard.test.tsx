import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { TabbedCard, TabbedCardData } from '@/components/containers/TabbedCard';

/**
 * Test suite for TabbedCard Component
 */
describe('TabbedCard', () => {
    const mockData: TabbedCardData[] = [
        {
            id: 'tab1',
            title: 'Tab 1',
            content: <div>Content 1</div>
        },
        {
            id: 'tab2',
            title: 'Tab 2',
            content: <div>Content 2</div>
        },
        {
            id: 'tab3',
            title: 'Tab 3',
            content: <div>Content 3</div>
        }
    ];

    it('should render nothing if data is empty', () => {
        const { container } = render(<TabbedCard data={[]} />);
        expect(container).toBeEmptyDOMElement();
    });

    it('should render the first tab content by default', () => {
        render(<TabbedCard data={mockData} />);

        // Check if tab buttons are rendered
        expect(screen.getByRole('tab', { name: 'Tab 1' })).toBeInTheDocument();
        expect(screen.getByRole('tab', { name: 'Tab 2' })).toBeInTheDocument();
        expect(screen.getByRole('tab', { name: 'Tab 3' })).toBeInTheDocument();

        // Check if first content is visible
        expect(screen.getByText('Content 1')).toBeInTheDocument();

        // Check if other contents are not visible (they are not rendered in the DOM)
        expect(screen.queryByText('Content 2')).not.toBeInTheDocument();
        expect(screen.queryByText('Content 3')).not.toBeInTheDocument();
    });

    it('should switch content when a tab is clicked', () => {
        render(<TabbedCard data={mockData} />);

        const tab2Button = screen.getByRole('tab', { name: 'Tab 2' });
        fireEvent.click(tab2Button);

        expect(screen.getByText('Content 2')).toBeInTheDocument();
        expect(screen.queryByText('Content 1')).not.toBeInTheDocument();

        // Check active state styling/attributes
        expect(tab2Button).toHaveAttribute('aria-selected', 'true');
        expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveAttribute('aria-selected', 'false');
    });

    it('should apply custom className', () => {
        const customClass = 'custom-test-class';
        const { container } = render(<TabbedCard data={mockData} className={customClass} />);

        // The GlowContainer wraps the content, so we look for the class there or on a child
        // Based on implementation: contentClassName={`flex flex-col gap-6 ${className}`}
        // GlowContainer renders a div with contentClassName inside.

        // Since GlowContainer is a custom component, we might need to inspect the structure.
        // But usually it renders a div.
        const elementWithClass = container.getElementsByClassName(customClass);
        expect(elementWithClass.length).toBeGreaterThan(0);
    });

    it('should have correct accessibility attributes', () => {
        render(<TabbedCard data={mockData} />);

        const tabList = screen.getByRole('tablist');
        expect(tabList).toBeInTheDocument();

        const tab1 = screen.getByRole('tab', { name: 'Tab 1' });
        expect(tab1).toHaveAttribute('aria-controls', 'panel-tab1');
        expect(tab1).toHaveAttribute('id', 'tab-tab1');

        const panel = screen.getByRole('tabpanel');
        expect(panel).toHaveAttribute('aria-labelledby', 'tab-tab1');
        expect(panel).toHaveAttribute('id', 'panel-tab1');
    });
});
