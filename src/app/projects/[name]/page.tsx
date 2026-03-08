import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import prisma from "@/lib/db/Prisma";
import generateCustomMetadata from "@/utils/metadata/MetadataGenerator";
import { ProjectsRoute } from "@/utils/metadata/Routes";
import ProjectCore, { Project, ProjectContent, ProjectImage } from "./ProjectCore";
import { JsonLd, SITE_PERSON, SoftwareApplicationSchema } from "@/utils/metadata/JsonLdSchemaGenerator";
import { SITE_BASE_URL } from "@/utils/consts/Consts";

// Types

interface CompleteProject extends Project {
    readonly path: string;
    readonly description: string;
    readonly keywords: string;
    readonly dateCreated: Date;
    readonly dateModified: Date;
}

// Data Fetching

/**
 * Cached data fetcher to prevent duplicate database queries.
 * Utilizes React cache to share data between generateMetadata and the page component.
 */
const getProject = cache(async (path: string): Promise<CompleteProject | null> => {
    try {
        const project = await prisma.projects.findFirst({
            where: { path },
            include: {
                project_images: {
                    orderBy: { display_order: "asc" },
                    select: {
                        images: {
                            select: {
                                image_file: true,
                                alt_text: true,
                                description: true,
                            },
                        },
                    },
                },
            },
        });

        if (!project) {
            return null;
        }

        /**
         * Helper to safely map JSON content to ProjectContent array.
         * 
         * Expected JSON Structure:
         * {
         *   "unique_key": { "title": "...", "content": "...", "order": 1 },
         *   "another_key": { "title": "...", "content": "...", "order": 2 }
         * }
         */
        const mapJsonToContent = (jsonData: unknown): ProjectContent[] => {
            if (!jsonData || typeof jsonData !== "object" || Array.isArray(jsonData)) {
                return [];
            }

            return Object.entries(jsonData as Record<string, unknown>).map(([key, value]) => {
                const item = (value && typeof value === 'object' && !Array.isArray(value))
                    ? value as Record<string, unknown>
                    : {};

                return {
                    id: key,
                    title: typeof item.title === 'string' ? item.title : "",
                    content: typeof item.content === 'string' ? item.content : "",
                    order: typeof item.order === 'number' ? item.order : 0
                };
            });
        };

        const content: ProjectContent[] = mapJsonToContent(project.content).sort((a, b) => a.order - b.order);
        const extra: ProjectContent[] = mapJsonToContent(project.extra).sort((a, b) => a.order - b.order);

        const images: ProjectImage[] = project.project_images.map((p) => ({
            src: p.images.image_file,
            alt: p.images.alt_text,
            description: p.images.description ?? "",
        }));

        return {
            title: project.name,
            content,
            extra,
            images,
            dateCreated: project.created_at,
            dateModified: project.updated_at,
            path: project.path,
            keywords: project.keywords,
            description: project.description
        };
    } catch (error) {
        console.error(`Error fetching data for project "${path}":`, error);
        return null;
    }
});

// Metadata

export const revalidate = 3600;

export async function generateMetadata({
    params,
}: {
    params: Promise<{ name: string }>;
}): Promise<Metadata> {
    const { name } = await params;
    const project = await getProject(name);

    if (!project) {
        return generateCustomMetadata({
            title: "Not Found",
            description: "The requested project could not be found.",
            canonicalPath: `${ProjectsRoute.path}/${name}`,
        });
    }

    return generateCustomMetadata({
        title: project.title,
        description: project.description || `Learn more about ${project.title}`,
        keywords: project.keywords ? project.keywords.split(", ") : [],
        canonicalPath: `${ProjectsRoute.path}/${name}`,
    });
}

// Component

/**
 * Project Detail Page Component
 *
 * Server Component that fetches details for a specific project.
 * Renders the project detail view and generates structured data (JSON-LD).
 */
export default async function ProjectPage({
    params,
}: {
    params: Promise<{ name: string }>;
}) {
    const { name } = await params;
    const project = await getProject(name);

    if (!project) {
        notFound();
    }

    const schema: SoftwareApplicationSchema = {
        '@type': 'SoftwareApplication',
        applicationCategory: "DeveloperApplication",
        name: project.title,
        url: `${SITE_BASE_URL}/projects/${project.path}`,
        description: project.description,
        image: project.images[0]?.src || `${SITE_BASE_URL}/images/peter_araujo_logo.svg`,
        creator: SITE_PERSON,
        keywords: project.keywords,
        dateCreated: project.dateCreated.toISOString(),
        dateModified: project.dateModified.toISOString(),
        breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_BASE_URL },
                { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_BASE_URL}${ProjectsRoute.path}` },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: project.title,
                    item: `${SITE_BASE_URL}${ProjectsRoute.path}${project.path}`
                }
            ]
        },
    };

    return (
        <>
            <JsonLd schema={schema} />
            <ProjectCore data={project} />
        </>
    );
}
