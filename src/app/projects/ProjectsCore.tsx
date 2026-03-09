'use client'

import React from "react";
import { useRouter } from "next/navigation";
import { CardItem, OverlayCard } from "@/components/containers/CardContainer";
import {
    STYLE_HEADING_GRADIENT,
    STYLE_MAX_CONTENT_WIDTH,
    STYLE_PAGE_MENU_PADDING
} from "@/utils/styles/GlobalStyles";
import { ProjectsRoute } from "@/utils/metadata/Routes";

// Styles

const STYLE_PAGE = `
${STYLE_MAX_CONTENT_WIDTH}
${STYLE_PAGE_MENU_PADDING}
min-h-screen
mx-auto
p-5
`;

const STYLE_TITLE = `text-primary ${STYLE_HEADING_GRADIENT} pb-4 text-4xl md:text-5xl font-bold text-center`;
const STYLE_SUBTITLE = 'text-secondary mt-2 mb-15 text-lg text-center ';
const STYLE_CARD_CONTAINER = `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8`;

// Types

export interface ProjectItem extends CardItem {
    readonly path: string;
}

export interface ProjectsPageData {
    readonly title: string;
    readonly subtitle: string;
    readonly items: ReadonlyArray<ProjectItem>;
}

interface ProjectsCoreProps {
    readonly data: ProjectsPageData;
}

/**
 * ProjectsCore Component
 *
 * Client component responsible for rendering the grid of project cards.
 * Handles navigation to individual project pages.
 */
const ProjectsCore = ({ data }: ProjectsCoreProps) => {
    const router = useRouter();

    const handleCardClick = (path: string) => {
        router.push(`${ProjectsRoute.path}/${path}`);
    };

    return (
        <main className={STYLE_PAGE}>
            <h1 className={STYLE_TITLE}>{data.title}</h1>
            <p className={STYLE_SUBTITLE}>{data.subtitle}</p>
            <section className={STYLE_CARD_CONTAINER}>
                {data.items.map((card) => (
                    <OverlayCard
                        key={card.id}
                        data={card}
                        onClick={() => handleCardClick(card.path)}
                    />
                ))}
            </section>
        </main>
    );
};

export default ProjectsCore;
