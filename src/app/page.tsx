import React from "react";
import {Metadata} from "next";
import Landing from "@/components/home/Landing";
import {HomeRoute} from "@/utils/metadata/Routes";
import generateMetadata from "@/utils/metadata/MetadataGenerator";
import {JsonLd, SITE_PERSON, WebSiteSchema} from "@/utils/metadata/JsonLdSchemaGenerator";
import {SITE_BASE_URL} from "@/utils/consts/Consts";
import Overview from "@/components/home/Overview";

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
interface SectionData {
    title: string;
    content: string;
    buttonText: string;
}

const data: { projects: SectionData } = {
    projects: {
        title: "Explore My Work",
        content: `
        A collection of projects focused on creating reliable, intuitive, and purposeful software. Each project is built around solving real-world problems through thoughtful design and careful engineering.

`,
        buttonText: "See my projects"
    }
};

export default function Home() {

    return (
        <>
            <JsonLd schema={schema}/>
            <main>
                <Landing/>
                {/*<HeroBlob*/}
                {/*    title={data.projects.title}*/}
                {/*    paragraph={data.projects.content}*/}
                {/*    buttonText={data.projects.buttonText}*/}
                {/*    buttonPath={ProjectsRoute.path}*/}
                {/*    shapePosition="end"*/}
                {/*/>*/}
                <Overview />
            </main>
        </>
    );
}
