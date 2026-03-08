'use client';

import React, {memo} from 'react';
import {STYLE_MAX_CONTENT_WIDTH, STYLE_SURFACE} from "@/utils/styles/GlobalStyles";
import GlowContainer from '@/components/containers/GlowContainer';
import NavButton from "@/components/buttons/NavButton";

// Styles
const STYLE_GENERAL_CONTAINER = `${STYLE_MAX_CONTENT_WIDTH} mx-auto`;

const STYLE_GRID_LAYOUT = `
    grid grid-cols-1 md:grid-cols-2 gap-8 items-center
    p-6 md:p-8
`;

const STYLE_SHAPE_CONTAINER = `
    ${STYLE_SURFACE}
    flex items-center justify-center
    p-20
    rounded-2xl
`;

const STYLE_PARAGRAPH = "text-on-surface mb-8 text-lg";

const STYLE_TEXT_WRAPPER = 'text-left';

const STYLE_TITLE_GENERAL = `
    text-4xl md:text-6xl font-extrabold mb-2 pb-4
    text-transparent bg-clip-text
    drop-shadow-md
    blend-difference
    bg-gradient-to-br
`;

const STYLE_TITLE = `${STYLE_TITLE_GENERAL} from-primary to-tertiary`;

const STYLE_SECTION = `min-h-screen w-full flex items-center justify-center p-4`;

const STYLE_BLOB_SHAPE = 'w-50 h-50 md:w-80 md:h-80 shadow-2xl';

// Types
interface HeroBlobProps {
    title: string;
    paragraph: string;
    buttonText: string;
    buttonPath: string;
    shapePosition?: 'start' | 'end';
}

// Component
export const HeroBlob = memo(({
                                  title,
                                  paragraph,
                                  buttonText,
                                  buttonPath,
                                  shapePosition = 'end'
                              }: HeroBlobProps) => {
    const orderShape = shapePosition === 'start' ? 'md:order-1' : 'md:order-2';
    const orderText = shapePosition === 'start' ? 'md:order-2' : 'md:order-1';

    return (
        <section className={`${STYLE_SECTION} bg-gradient-to-b from-background to-transparent`}>
            <div className={STYLE_GENERAL_CONTAINER}>
                <div className={STYLE_GRID_LAYOUT}>
                    <div className={`${STYLE_TEXT_WRAPPER} ${orderText}`}>
                        <h1 className={STYLE_TITLE}>{title}</h1>
                        <p className={STYLE_PARAGRAPH}>{paragraph}</p>
                        <NavButton text={buttonText} path={buttonPath}/>
                    </div>
                    <GlowContainer className={`${STYLE_SHAPE_CONTAINER} ${orderShape}`}>
                        <div
                            className={`${STYLE_BLOB_SHAPE} bg-gradient-to-br from-hero-blob-from to-hero-blob-to animate-morph`}
                            style={{
                                willChange: 'border-radius'
                            }}
                            aria-hidden="true"
                        />
                    </GlowContainer>
                </div>
            </div>
        </section>
    );
});

HeroBlob.displayName = 'HeroBlob';
