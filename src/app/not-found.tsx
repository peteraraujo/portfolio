import React from 'react';
import Link from "next/link";
import { HomeRoute } from "@/utils/metadata/Routes";
import { STYLE_HEADING_GRADIENT, STYLE_MAX_CONTENT_WIDTH, STYLE_PAGE_MENU_PADDING } from "@/utils/styles/GlobalStyles";
import generateMetadata from "@/utils/metadata/MetadataGenerator";

export const metadata = generateMetadata({
    title: "Not Found",
    description: "Requested page does not exist or is not available.",
    canonicalPath: ""
})

// Styles
// Container
const STYLE_WRAPPER = `
    ${STYLE_PAGE_MENU_PADDING}
    ${STYLE_MAX_CONTENT_WIDTH}
    min-h-screen
    max-w-md
    flex flex-col items-center justify-center
    mx-auto 
    p-8
    text-center
    `;
const STYLE_SVG_CONTAINER = 'w-[200px] h-auto';

// Beaker
const STYLE_BEAKER_OUTLINE = 'stroke-tertiary-container/50';
const STYLE_BEAKER_LIQUID = 'fill-tertiary/70 opacity-50';

// Bubble
const STYLE_BUBBLE_BASE = 'fill-secondary animate-rise opacity-70';

// Text and Button
const STYLE_CODE = `text-secondary mt-4 font-bold`;
const STYLE_HEADING = `${STYLE_HEADING_GRADIENT} text-xl md:text-2xl mt-2 text-primary font-bold`;
const STYLE_DESCRIPTION = 'mt-4 text-lg text-on-surface';

const STYLE_BUTTON = `
    mt-5
    py-3
    px-8
    bg-primary/20
    select-none
    border border-outline-variant/10 rounded-full shadow-xl
    text-on-primary-container font-bold
    transition-all duration-300 ease-in-out
    hover:bg-primary/30
    active:scale-[0.98]
    disabled:opacity-50
    disabled:cursor-not-allowed
`;

// Types
interface Bubble {
    cx: number;
    cy: number;
    r: number;
    style: React.CSSProperties;
}

const bubbles: Bubble[] = [
    { cx: 40, cy: 100, r: 5, style: { animationDelay: '0s', animationDuration: '3s' } },
    { cx: 60, cy: 105, r: 7, style: { animationDelay: '0.5s', animationDuration: '3.5s' } },
    { cx: 50, cy: 95, r: 4, style: { animationDelay: '1s', animationDuration: '3s' } },
    { cx: 55, cy: 108, r: 6, style: { animationDelay: '1.7s', animationDuration: '2.5s' } },
];

/**
 * 404-Page Component
 * Displays a playful "lab experiment" graphic with rising bubbles.
 */
const NotFound = () => {

    return (
        <main className={STYLE_WRAPPER}>
            <svg viewBox="0 0 100 120" className={STYLE_SVG_CONTAINER} aria-hidden="true">
                <path
                    d="M10 110 L30 10 H70 L90 110 Z"
                    className={STYLE_BEAKER_OUTLINE}
                    strokeWidth="2"
                    fill="none"
                />
                <path
                    d="M15 108 L33 15 H67 L85 108 Z"
                    className={STYLE_BEAKER_LIQUID}
                />
                <g>
                    {bubbles.map((bubble, index) => (
                        <circle
                            key={index}
                            cx={bubble.cx}
                            cy={bubble.cy}
                            r={bubble.r}
                            className={STYLE_BUBBLE_BASE}
                            style={bubble.style}
                        />
                    ))}
                </g>
            </svg>
            <header>
                <code className={STYLE_CODE}>404</code>
                <h1 className={STYLE_HEADING}>Page Not Found</h1>
            </header>

            <p className={STYLE_DESCRIPTION}>
                The requested page is unavailable. Check the URL or return to the homepage.
            </p>
            <Link href={HomeRoute.path} className={STYLE_BUTTON}>
                Home
            </Link>
        </main>
    );
};

export default NotFound;
