import {
    SITE_BASE_URL,
    SOCIAL_GITHUB_URL,
    SOCIAL_GOOGLE_PLAY_URL,
    SOCIAL_LINKEDIN_URL,
    SOCIAL_X_URL
} from "@/utils/consts/Consts";

// Schema Interfaces

/**
 * Defines the base structure for all schema.org types.
 */
interface BaseSchema {
    '@type': string;
}

/**
 * URL representing the type of application, according to Schema.org.
 */
type ApplicationCategory =
    | 'GameApplication'
    | 'SocialNetworkingApplication'
    | 'TravelApplication'
    | 'ShoppingApplication'
    | 'SportsApplication'
    | 'LifestyleApplication'
    | 'BusinessApplication'
    | 'DeveloperApplication'
    | 'DriverApplication'
    | 'EducationalApplication'
    | 'HealthApplication'
    | 'FinanceApplication'
    | 'MedicalApplication'
    | 'MusicApplication'
    | 'NewsApplication'
    | 'Tool'
    | 'WeatherApplication'
    | 'CommunicationApplication'
    | 'VideoApplication'
    | 'ProductivityApplication'
    | 'PhotographyApplication'
    | 'MultimediaApplication';


/**
 * Describes a person, typically the site owner or author.
 * @see https://schema.org/Person
 */
interface Person extends BaseSchema {
    '@type': 'Person';
    name: string;
    url: string;
    jobTitle?: string;
    image?: string;
    sameAs?: string[];
    knowsAbout?: string[];
    alumniOf?: Organization;
}

/**
 * Describes an organization, such as a company or institution.
 * @see https://schema.org/Organization
 */
interface Organization extends BaseSchema {
    '@type': 'Organization';
    name: string;
    url?: string;
    logo?: string;
}

/**
 * Describes a software project, like a web or mobile app.
 * @see https://schema.org/SoftwareApplication
 */
export interface SoftwareApplicationSchema extends BaseSchema {
    '@type': 'SoftwareApplication';
    name: string;
    url: string;
    applicationCategory: ApplicationCategory;
    description: string;
    image: string;
    creator: Person;
    keywords?: string;
    dateCreated: string;
    dateModified: string;
    breadcrumb?: BreadcrumbList
}

/**
 * Describes the website itself, typically used on the homepage.
 * @see https://schema.org/WebSite
 */
export interface WebSiteSchema extends BaseSchema {
    '@type': 'WebSite';
    url: string;
    name: string;
    description: string;
    publisher: Person | Organization;
    inLanguage?: string;
}

/**
 * Describes an 'About' page.
 * @see https://schema.org/AboutPage
 */
export interface AboutPageSchema extends BaseSchema {
    '@type': 'AboutPage';
    mainEntity: Person | Organization;
}

/**
 * Describes a 'Contact' page.
 * @see https://schema.org/ContactPage
 */
export interface ContactPageSchema extends BaseSchema {
    '@type': 'ContactPage';
    mainEntity: Person | Organization;
}

/**
 * Describes a breadcrumb navigation trail.
 * @see https://schema.org/BreadcrumbList
 */
interface BreadcrumbList extends BaseSchema {
    '@type': 'BreadcrumbList';
    itemListElement: {
        '@type': 'ListItem';
        position: number;
        name: string;
        item: string; // URL
    }[];
}

/**
 * Describes a page that is a collection of other items, like a project list.
 * @see https://schema.org/CollectionPage
 */
export interface CollectionPageSchema extends BaseSchema {
    '@type': 'CollectionPage';
    name: string;
    description: string;
    url: string;
    breadcrumb?: BreadcrumbList;
    mainEntity: {
        '@type': 'ItemList';
        itemListElement: {
            '@type': 'ListItem';
            position: number;
            item: SoftwareApplicationSchema;
        }[];
    };
}


/**
 * A union type representing all possible schemas used on the site.
 */
export type Schema =
    | Person
    | Organization
    | SoftwareApplicationSchema
    | WebSiteSchema
    | AboutPageSchema
    | ContactPageSchema
    | CollectionPageSchema;

// Site-Specific Constants

/**
 * Represents the primary person associated with the website (the owner or main author).
 */
export const SITE_PERSON: Person = {
    '@type': 'Person',
    name: 'Peter Araujo',
    url: SITE_BASE_URL,
    jobTitle: 'Software Engineer',
    knowsAbout: ['React', 'Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'HTML', 'Software Engineering', 'Software Development', 'CSS', 'Python', 'Kotlin', 'Java', 'JavaScript', 'MySQL', 'PostgreSQL', 'Android', 'Compose', 'Tailwind', 'Material', 'Docker'],
    image: `${SITE_BASE_URL}/images/peter_araujo_profile_image.jpg`,
    sameAs: [
        SOCIAL_LINKEDIN_URL,
        SOCIAL_GITHUB_URL,
        SOCIAL_X_URL,
        SOCIAL_GOOGLE_PLAY_URL
    ]
};

// JSON-LD Generator Component

/**
 * A React component that generates and embeds a JSON-LD script tag into the page.
 * This helps search engines understand the content and context of the page.
 *
 * @param schema - The schema.org data to be embedded.
 */
export const JsonLd = ({schema}: { schema: Schema }) => {
    // Merges the provided schema with the required '@context'.
    const fullSchema = {
        '@context': 'https://schema.org',
        ...schema,
    };

    // Renders the script tag with the stringified JSON-LD data.
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{__html: JSON.stringify(fullSchema, null, 2)}}
        />
    );
};
