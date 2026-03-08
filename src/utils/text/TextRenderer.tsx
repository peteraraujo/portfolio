import React, { JSX, ReactNode } from "react";

/**
 * Defines the customizable CSS classes for different rendered elements.
 */
interface RenderOptions {
    generalClassName?: string;
    pClassName?: string;
    ulClassName?: string;
    olClassName?: string;
    liClassName?: string;
    h1ClassName?: string;
    h2ClassName?: string;
    h3ClassName?: string;
    aClassName?: string;
    codeClassName?: string;
}

// Inline Formatting
const INLINE_FORMATTING_REGEX = /(\*\*(.*?)\*\*|\*(.*?)\*|_(.*?)_|`(.*?)`|\[([^\]]+)]\(([^)]+)\))/;

/**
 * Parses a line of text for inline markdown constructs like bold, italic, etc.
 * @param line - The raw string to parse.
 * @param aClassName - CSS class for anchor tags.
 * @param codeClassName - CSS class for inline code tags.
 * @returns An array of React nodes.
 */
const parseInlineFormatting = (line: string, aClassName: string, codeClassName: string): ReactNode[] => {
    const nodes: ReactNode[] = [];
    let remaining = line;
    let key = 0;

    while (remaining.length > 0) {
        const match = INLINE_FORMATTING_REGEX.exec(remaining);
        if (!match) {
            nodes.push(remaining);
            break;
        }

        const before = remaining.slice(0, match.index);
        if (before) {
            nodes.push(before);
        }

        // Bold: **text**
        if (match[2]) {
            nodes.push(<strong key={key++}>{match[2]}</strong>);
        }
        // Italic: *text* or _text_
        else if (match[3] || match[4]) {
            nodes.push(<em key={key++}>{match[3] || match[4]}</em>);
        }
        // Inline Code: `code`
        else if (match[5]) {
            nodes.push(
                <code key={key++} className={codeClassName}>
                    {match[5]}
                </code>
            );
        }
        // Link: [text](url)
        else if (match[6] && match[7]) {
            nodes.push(
                <a key={key++} href={match[7]} target="_blank" rel="noopener noreferrer" className={aClassName}>
                    {match[6]}
                </a>
            );
        }

        remaining = remaining.slice(match.index + match[0].length);
    }
    return nodes;
};


/**
 * Renders a string with markdown-like formatting into safe JSX elements.
 *
 * This function supports:
 * - Headings (#, ##, ###)
 * - Unordered lists (*, -, •)
 * - Ordered lists (1., 2.)
 * - Bold (**text**), Italic (*text* or _text_)
 * - Inline code (`code`)
 * - Links ([text](url))
 *
 * @param text - The input string to render.
 * @param options - Optional custom CSS classes for elements.
 * @returns A JSX.Element containing the rendered content.
 */
export default function renderFormattedText(
    text: string,
    options: RenderOptions = {}
): JSX.Element {
    // Default class names
    const {
        generalClassName = "",
        pClassName = "my-2",
        ulClassName = "list-disc list-inside my-2",
        olClassName = "list-decimal list-inside my-2",
        liClassName = "ml-4 my-1 list-outside",
        h1ClassName = "text-3xl font-bold my-4",
        h2ClassName = "text-2xl font-semibold my-3",
        h3ClassName = "text-xl font-semibold my-2",
        aClassName = "font-semibold text-tertiary",
        codeClassName = "px-1 py-0.5 rounded text-sm bg-gray-100 dark:bg-gray-800"
    } = options;

    const elements: JSX.Element[] = [];
    let listItems: { type: 'ul' | 'ol'; items: string[] } | null = null;

    const lines = text.split(/\r?\n/);

    // List Flushing
    const flushList = () => {
        if (!listItems) return;

        const ListTag = listItems.type;
        const listClassName = ListTag === 'ul' ? ulClassName : olClassName;

        elements.push(
            <ListTag key={`list-${elements.length}`} className={`${generalClassName} ${listClassName}`}>
                {listItems.items.map((item, i) => (
                    <li key={`li-${elements.length}-${i}`} className={`${generalClassName} ${liClassName}`}>
                        {parseInlineFormatting(item, aClassName, codeClassName)}
                    </li>
                ))}
            </ListTag>
        );
        listItems = null;
    };

    // Main Rendering Loop
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        const headingMatch = /^\s*(#{1,3})\s+(.*)/.exec(line);
        const bulletMatch = /^\s*[-*•]\s+(.*)/.exec(line);
        const numberedMatch = /^\s*\d+\.\s+(.*)/.exec(line);

        if (headingMatch) {
            flushList();
            const level = headingMatch[1].length;
            const content = headingMatch[2];
            const Tag = `h${level}` as keyof JSX.IntrinsicElements;
            const className = level === 1 ? h1ClassName : level === 2 ? h2ClassName : h3ClassName;
            elements.push(
                <Tag key={`h-${i}`} className={`${generalClassName} ${className}`}>
                    {parseInlineFormatting(content, aClassName, codeClassName)}
                </Tag>
            );
        } else if (bulletMatch) {
            const content = bulletMatch[1];
            if (listItems?.type !== 'ul') {
                flushList();
                listItems = { type: 'ul', items: [] };
            }
            listItems.items.push(content);
        } else if (numberedMatch) {
            const content = numberedMatch[1];
            if (listItems?.type !== 'ol') {
                flushList();
                listItems = { type: 'ol', items: [] };
            }
            listItems.items.push(content);
        } else if (line.trim() === "") {
            flushList();
        } else {
            flushList();
            elements.push(
                <p key={`p-${i}`} className={`${generalClassName} ${pClassName}`}>
                    {parseInlineFormatting(line, aClassName, codeClassName)}
                </p>
            );
        }
    }

    // Finalization
    flushList();

    return <>{elements}</>;
}
