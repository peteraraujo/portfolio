import { MetadataRoute } from 'next';
import { SITE_BASE_URL } from "@/utils/consts/Consts";
import prisma from "@/lib/db/Prisma";
import { AboutRoute, ContactRoute, ProjectsRoute } from "@/utils/metadata/Routes";

// Constants

const CHANGE_FREQUENCY_MONTHLY = 'monthly' as const;
const CHANGE_FREQUENCY_WEEKLY = 'weekly' as const;

/**
 * Sitemap Generator
 * 
 * Generates a sitemap.xml file for the application, including static routes
 * and dynamic project routes fetched from the database.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // Define static routes
    const staticUrls: MetadataRoute.Sitemap = [
        {
            url: SITE_BASE_URL,
            lastModified: new Date(),
            changeFrequency: CHANGE_FREQUENCY_MONTHLY,
            priority: 1.0,
        },
        {
            url: `${SITE_BASE_URL}${ProjectsRoute.path}`,
            lastModified: new Date(),
            changeFrequency: CHANGE_FREQUENCY_WEEKLY,
            priority: 0.9,
        },
        {
            url: `${SITE_BASE_URL}${AboutRoute.path}`,
            lastModified: new Date(),
            changeFrequency: CHANGE_FREQUENCY_MONTHLY,
            priority: 0.5,
        },
        {
            url: `${SITE_BASE_URL}${ContactRoute.path}`,
            lastModified: new Date(),
            changeFrequency: CHANGE_FREQUENCY_MONTHLY,
            priority: 0.5,
        },
    ];

    try {
        // Fetch dynamic project routes
        const projects = await prisma.projects.findMany({
            select: {
                path: true,
                updated_at: true,
            },
        });

        const projectUrls: MetadataRoute.Sitemap = projects.map((project) => ({
            url: `${SITE_BASE_URL}${ProjectsRoute.path}/${project.path}`,
            lastModified: project.updated_at,
            changeFrequency: CHANGE_FREQUENCY_MONTHLY,
            priority: 0.8,
        }));

        return [...staticUrls, ...projectUrls];
    } catch (error) {
        console.error("Failed to fetch projects for sitemap:", error);
        // Return at least the static URLs if database fails
        return staticUrls;
    }
}
