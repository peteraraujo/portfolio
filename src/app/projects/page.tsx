import { Metadata } from "next";
import prisma from '@/lib/db/Prisma';
import ProjectsCore, { ProjectItem, ProjectsPageData } from "@/app/projects/ProjectsCore";
import generateMetadata from "@/utils/metadata/MetadataGenerator";
import { ProjectsRoute } from "@/utils/metadata/Routes";
import { CollectionPageSchema, JsonLd, SITE_PERSON } from "@/utils/metadata/JsonLdSchemaGenerator";
import { SITE_BASE_URL } from "@/utils/consts/Consts";

// Metadata

export const metadata: Metadata = generateMetadata({
    title: "Projects",
    description: "Discover software projects by Peter Araujo focused on solving real-world problems through design, usability, and scalable engineering.",
    canonicalPath: ProjectsRoute.path,
    keywords: [
        "real-world software engineering projects",
        "scalable software development",
        "automation and data-driven systems",
        "web application projects",
        "software design and usability",
        "engineering project portfolio"
    ]
});

export const revalidate = 3600;

// Types

interface CompleteProjectItem extends ProjectItem {
    readonly description: string;
    readonly dateCreated: Date;
    readonly dateModified: Date;
}

// Data Fetching

async function getProjectsData(): Promise<CompleteProjectItem[]> {
    try {
        const projectsFromDb = await prisma.projects.findMany({
            orderBy: {
                created_at: 'desc',
            },
            select: {
                id: true,
                name: true,
                project_images: {
                    orderBy: {
                        display_order: 'asc',
                    },
                    take: 1,
                    select: {
                        images: {
                            select: {
                                image_file: true,
                                alt_text: true,
                            },
                        },
                    },
                },
                path: true,
                updated_at: true,
                created_at: true,
                description: true,
            },
        });

        return projectsFromDb.map((project) => ({
            id: project.id.toString(),
            title: project.name,
            image: {
                path: project.project_images[0]?.images.image_file ?? '',
                alt: project.project_images[0]?.images.alt_text ?? project.name,
            },
            path: project.path,
            description: project.description,
            dateCreated: project.created_at,
            dateModified: project.updated_at
        }));
    } catch (error) {
        console.error("Failed to fetch projects:", error);
        return [];
    }
}

/**
 * Projects Page Component
 *
 * Server Component that fetches project data and renders the projects grid.
 * Generates structured data (JSON-LD) for SEO.
 */
export default async function ProjectPage() {
    const projects = await getProjectsData();

    const data: ProjectsPageData = {
        title: "Projects",
        subtitle: `Every project represents a journey, from idea to execution, where attention to detail, structure, and scalability come together. The principle is always the same: to build software that not only works well but feels right to use.`,
        items: projects
    };

    const schema: CollectionPageSchema = {
        '@type': 'CollectionPage',
        name: 'Software Development Projects',
        description: 'Discover software projects by Peter Araujo focused on solving real-world problems through design, usability, and scalable engineering.',
        url: `${SITE_BASE_URL}${ProjectsRoute.path}`,
        breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: SITE_BASE_URL,
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Projects',
                    item: `${SITE_BASE_URL}${ProjectsRoute.path}`,
                },
            ],
        },
        mainEntity: {
            '@type': 'ItemList',
            itemListElement: projects.map((project, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: {
                    '@type': 'SoftwareApplication',
                    name: project.title,
                    description: project.description,
                    url: `${SITE_BASE_URL}/projects/${project.path}`,
                    operatingSystem: 'Web-based',
                    creator: SITE_PERSON,
                    image: project.image?.path || '',
                    dateCreated: project.dateCreated.toISOString(),
                    dateModified: project.dateModified.toISOString(),
                    applicationCategory: "DeveloperApplication"
                }
            }))
        }
    };

    return (
        <>
            <JsonLd schema={schema} />
            <ProjectsCore data={data} />
        </>
    );
}
