import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import renderFormattedText from '@/utils/text/TextRenderer';

/**
 * TextRenderer Test Suite
 */
describe('renderFormattedText', () => {

    // Test 1: Basic Paragraph
    test('should render a simple paragraph for a plain line of text', () => {
        const text = "This is a simple paragraph.";
        render(renderFormattedText(text));
        const pElement = screen.getByText("This is a simple paragraph.");
        expect(pElement).toBeInTheDocument();
        expect(pElement.tagName).toBe('P');
        expect(pElement).toHaveClass('my-2');
    });

    // Test 2: Headings
    test('should render h1, h2, and h3 tags for headings', () => {
        const text = "# Heading 1\n## Heading 2\n### Heading 3";
        render(renderFormattedText(text));

        const h1 = screen.getByText('Heading 1');
        expect(h1).toBeInTheDocument();
        expect(h1.tagName).toBe('H1');
        expect(h1).toHaveClass('text-3xl font-bold my-4');

        const h2 = screen.getByText('Heading 2');
        expect(h2).toBeInTheDocument();
        expect(h2.tagName).toBe('H2');
        expect(h2).toHaveClass('text-2xl font-semibold my-3');

        const h3 = screen.getByText('Heading 3');
        expect(h3).toBeInTheDocument();
        expect(h3.tagName).toBe('H3');
        expect(h3).toHaveClass('text-xl font-semibold my-2');
    });

    // Test 3: Unordered List
    test('should render an unordered list', () => {
        const text = "* Item 1\n* Item 2";
        render(renderFormattedText(text));

        const ul = screen.getByRole('list');
        expect(ul.tagName).toBe('UL');
        expect(ul).toHaveClass('list-disc list-inside my-2');

        const listItems = screen.getAllByRole('listitem');
        expect(listItems).toHaveLength(2);
        expect(listItems[0]).toHaveTextContent('Item 1');
        expect(listItems[1]).toHaveTextContent('Item 2');
        expect(listItems[0]).toHaveClass('ml-4 my-1 list-outside');
    });

    // Test 4: Ordered List
    test('should render an ordered list', () => {
        const text = "1. First item\n2. Second item";
        render(renderFormattedText(text));

        const ol = screen.getByRole('list');
        expect(ol.tagName).toBe('OL');
        expect(ol).toHaveClass('list-decimal list-inside my-2');

        const listItems = screen.getAllByRole('listitem');
        expect(listItems).toHaveLength(2);
        expect(listItems[0]).toHaveTextContent('First item');
        expect(listItems[1]).toHaveTextContent('Second item');
        expect(listItems[0]).toHaveClass('ml-4 my-1 list-outside');
    });

    // Test 5: Inline Formatting
    test('should render inline formatting correctly', () => {
        const text = "This is **bold**, _italic_, `code`, and a [link](https://example.com).";
        render(renderFormattedText(text));

        const strong = screen.getByText('bold');
        expect(strong.tagName).toBe('STRONG');

        const em = screen.getByText('italic');
        expect(em.tagName).toBe('EM');

        const code = screen.getByText('code');
        expect(code.tagName).toBe('CODE');
        expect(code).toHaveClass('px-1 py-0.5 rounded text-sm bg-gray-100 dark:bg-gray-800');

        const link = screen.getByText('link');
        expect(link.tagName).toBe('A');
        expect(link).toHaveAttribute('href', 'https://example.com');
        expect(link).toHaveClass('font-semibold text-tertiary');
    });

    // Test 6: Mixed Content and List Flushing
    test('should handle mixed content and correctly flush lists', () => {
        const text = "A paragraph.\n\n* List item 1\n* List item 2\n\nA final paragraph.";
        render(renderFormattedText(text));

        expect(screen.getByText('A paragraph.')).toBeInTheDocument();
        expect(screen.getByText('List item 1')).toBeInTheDocument();
        expect(screen.getByText('List item 2')).toBeInTheDocument();
        expect(screen.getByText('A final paragraph.')).toBeInTheDocument();

        const ul = screen.getByRole('list');
        expect(ul).toBeInTheDocument();
        const listItems = screen.getAllByRole('listitem');
        expect(listItems).toHaveLength(2);
    });

    // Test 7: Custom ClassNames
    test('should apply custom class names when provided', () => {
        const text = "# Custom Header\nA custom paragraph.";
        const options = {
            h1ClassName: 'custom-h1-class',
            pClassName: 'custom-p-class',
            generalClassName: 'general-custom-class'
        };
        render(renderFormattedText(text, options));

        const h1 = screen.getByText('Custom Header');
        expect(h1).toHaveClass('custom-h1-class');
        expect(h1).toHaveClass('general-custom-class');

        const p = screen.getByText('A custom paragraph.');
        expect(p).toHaveClass('custom-p-class');
        expect(p).toHaveClass('general-custom-class');
    });

    // Test 8: Empty and Whitespace Input
    test('should render an empty fragment for empty or whitespace-only input', () => {
        const { container: container1 } = render(renderFormattedText(""));
        expect(container1.firstChild).toBeNull();

        const { container: container2 } = render(renderFormattedText("   \n   \n "));
        expect(container2.firstChild).toBeNull();
    });

    // Test 9: Link inside other elements
    test('should correctly render a link inside a heading', () => {
        const text = "## A heading with a [link](https://example.com)";
        render(renderFormattedText(text));

        const heading = screen.getByText(/A heading with a/);
        expect(heading.tagName).toBe('H2');
        const link = screen.getByText('link');
        expect(link).toBeInTheDocument();
        expect(link.tagName).toBe('A');
        expect(link).toHaveAttribute('href', 'https://example.com');
        expect(heading).toContainElement(link);
    });
});
