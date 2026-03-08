import { Metadata } from 'next';
import { SITE_BASE_URL, SITE_NAME, SOCIAL_X_USER } from "@/utils/consts/Consts";

/**
 * Props for generating page metadata.
 */
interface PageMetadataProps {
    /** The title of the page. */
    title: string;
    /** A brief description of the page for SEO. */
    description: string;
    /** The canonical path for the page (e.g., '/about'). */
    canonicalPath: string;
    /** Optional array of keywords for SEO. */
    keywords?: string[];
    /** Optional URL for the Open Graph image. */
    ogImage?: string;
}

/**
 * Generates metadata for a page.
 *
 * @param props - The properties for generating the metadata.
 * @returns The generated metadata object for a Next.js page.
 */
export default function generateMetadata(props: PageMetadataProps): Metadata {
    // Keywords
    const baseKeywords: string[] = [
        "Peter Araujo",
        "software engineer",
        "software developer",
        "web development",
        "software design",
        "software engineering portfolio",
        "creative software solutions",
        "reliable software systems",
        "full stack developer",
        "technology and innovation"
    ];
    const combinedKeywords = [...baseKeywords, ...(props.keywords || [])];

    // URL
    const canonicalUrl = SITE_BASE_URL + props.canonicalPath;

    // Main Metadata
    return {
        title: {
            default: `${props.title} | ${SITE_NAME}`,
            template: `%s | ${SITE_NAME}`,
        },
        description: props.description,
        keywords: combinedKeywords.join(', '),

        metadataBase: new URL(SITE_BASE_URL),
        applicationName: SITE_NAME,
        generator: 'Next.js',

        robots: {
            index: true,
            follow: true,
            noarchive: false,
            nosnippet: false,
            noimageindex: false,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },

        openGraph: {
            title: props.title,
            description: props.description,
            url: canonicalUrl,
            siteName: SITE_NAME,
            images: props.ogImage
                ? [{ url: props.ogImage, width: 1200, height: 630, alt: `${props.title} image` }]
                : [{ url: '/images/peter_araujo_profile_image.jpg', width: 1200, height: 630, alt: 'Peter Araujo' }],
            locale: 'en_US',
            type: 'website',
        },

        twitter: {
            card: 'summary_large_image',
            site: SOCIAL_X_USER,
            creator: SOCIAL_X_USER,
            title: props.title,
            description: props.description,
            images: props.ogImage || '/images/peter_araujo_profile_image.jpg',
        },

        alternates: {
            canonical: canonicalUrl,
        },

        manifest: '/site.webmanifest',

        formatDetection: {
            telephone: false,
            email: false,
            address: false,
        },
    };
}
