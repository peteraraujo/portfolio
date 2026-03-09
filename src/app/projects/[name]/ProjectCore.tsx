'use client'

import React from "react";
import { ImageObject, ImageViewer } from "@/components/images/ImageViewer";
import renderFormattedText from "@/utils/text/TextRenderer";
import { TabbedCard } from "@/components/containers/TabbedCard";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import GlowContainer from "@/components/containers/GlowContainer";
import {
    STYLE_HEADING_GRADIENT,
    STYLE_MAX_CONTENT_WIDTH,
    STYLE_PAGE_MENU_PADDING,
    STYLE_SURFACE
} from "@/utils/styles/GlobalStyles";

// Styles

const STYLE_PAGE = `
    ${STYLE_MAX_CONTENT_WIDTH}
    ${STYLE_PAGE_MENU_PADDING}
    min-h-screen
    mx-auto
`;

const STYLE_TITLE = `
    ${STYLE_HEADING_GRADIENT}
    text-3xl md:text-4xl font-extrabold tracking-tight mb-2 pb-2 ml-2
`;

const STYLE_COMPOSED_CARD = `flex flex-col lg:flex-row gap-6 lg:gap-8 mx-auto`;
const STYLE_IMAGE_CONTAINER = `flex-1 `;
const STYLE_TABS_CONTAINER = `flex-1 lg:max-h-[70dvh]`;

const STYLE_EXTRA_CONTAINER = `${STYLE_SURFACE} p-5 rounded-2xl mt-5`;
const STYLE_EXTRA_TITLE = ` select-none w-full`;

// Types

export interface ProjectContent {
    readonly id: string;
    readonly title: string;
    readonly content: string;
    readonly order: number;
}

export interface ProjectImage extends ImageObject {
    readonly description: string;
}

export interface Project {
    readonly title: string;
    readonly content: ReadonlyArray<ProjectContent>;
    readonly extra: ReadonlyArray<ProjectContent>;
    readonly images: ProjectImage[];
}

interface ProjectCoreProps {
    readonly data: Project;
}

/**
 * ProjectCore Component
 *
 * Renders the detailed view of a single project.
 * Includes an image viewer, tabbed content for details, and an expandable extra section.
 */
const ProjectCore = ({ data }: ProjectCoreProps) => {
    return (
        <main className={STYLE_PAGE}>
            <Breadcrumbs />
            <h1 className={STYLE_TITLE}>{data.title}</h1>

            <section className={STYLE_COMPOSED_CARD}>
                <ImageViewer images={data.images} className={STYLE_IMAGE_CONTAINER} />

                <TabbedCard
                    className={STYLE_TABS_CONTAINER}
                    data={data.content.map(c => ({
                        ...c,
                        content: renderFormattedText(c.content, {
                            generalClassName: "text-on-surface",
                            h2ClassName: "text-2xl font-semibold my-3 text-primary",
                            h3ClassName: "text-xl font-semibold my-2 text-primary"
                        })
                    }))}
                />
            </section>

            {data.extra.length > 0 && (
                <GlowContainer as="section" className={STYLE_EXTRA_CONTAINER} contentClassName="rounded-2xl">
                    {data.extra.map(e => (
                        <details key={e.id} id={e.id}>
                            <summary className={STYLE_EXTRA_TITLE}>{e.title}</summary>
                            {renderFormattedText(e.content, {
                                generalClassName: "text-on-surface",
                                h2ClassName: "text-2xl font-semibold my-3 text-primary",
                                h3ClassName: "text-xl font-semibold my-2 text-primary"
                            })}
                        </details>
                    ))}
                </GlowContainer>
            )}
        </main>
    );
};

export default ProjectCore;
