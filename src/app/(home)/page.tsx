import {Metadata} from "next";
import Landing from "@/app/(home)/_components/Landing";
import {HomeRoute} from "@/utils/metadata/Routes";
import generateMetadata from "@/utils/metadata/MetadataGenerator";
import {JsonLd, SITE_PERSON, WebSiteSchema} from "@/utils/metadata/JsonLdSchemaGenerator";
import {SITE_BASE_URL} from "@/utils/consts/Consts";
import Overview, { OverviewData } from "@/app/(home)/_components/Overview";

// Metadata
const PAGE_DESCRIPTION = "Explore the software projects, background, and skills of Peter Araujo, a Software Engineer creating efficient, intuitive, and high-quality solutions through thoughtful design and engineering"

export const metadata: Metadata = generateMetadata({
    title: "Home",
    description: PAGE_DESCRIPTION,
    canonicalPath: HomeRoute.path,
    keywords: [
        "software engineer portfolio website",
        "creative software engineer",
        "intuitive software design",
        "purposeful software solutions",
        "reliable web applications",
        "developer portfolio showcase"
    ]
});

const schema: WebSiteSchema = {
    '@type': 'WebSite',
    url: SITE_BASE_URL,
    name: 'Peter Araujo',
    description: PAGE_DESCRIPTION,
    publisher: SITE_PERSON,
    inLanguage: 'en-US'
};

// Data
const overviewData: OverviewData = {
    title: "Start Exploring",
    content: "Discover my projects, learn about my background, and get in touch.",
    cardDescriptions: {
        projects: "Explore software projects built to solve real-world problems.",
        about: "Learn about my background and development experience.",
        contact: "Reach out to discuss opportunities or collaborations."
    }
};


export default function Home() {

    return (
        <>
            <JsonLd schema={schema}/>
            <main>
                <Landing/>
                <Overview data={overviewData} />
            </main>
        </>
    );
}
