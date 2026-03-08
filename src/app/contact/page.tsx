import ContactPage from './ContactPage'
import { Metadata } from "next";
import generateMetadata from "@/utils/metadata/MetadataGenerator";
import { ContactRoute } from "@/utils/metadata/Routes";
import { ContactPageSchema, JsonLd, SITE_PERSON } from '@/utils/metadata/JsonLdSchemaGenerator';

// Metadata

export const metadata: Metadata = generateMetadata({
    title: "Contact",
    description: "Get in touch with Peter Araujo. Reach out to discuss new opportunities, collaborations, or software ideas focused on design, technology, and innovation.",
    canonicalPath: ContactRoute.path,
    keywords: [
        "contact software engineer for collaboration",
        "hire a software developer",
        "software project inquiries",
        "work with a web developer",
        "tech collaboration opportunities",
        "developer networking contact"
    ]
})

// Data

interface ContactPageData {
    title: string;
    content: string;
}

const data: ContactPageData = {
    title: "Let’s Connect",
    content: `
    I’m always open to chatting about new opportunities, collaborations, or tech ideas. Clear communication and collaboration are at the heart of every successful project, and it all starts with a conversation.
Send me a message or contact me through one of my socials. I’d love to hear from you. I’ll get back to you as soon as I can.

    `
}

/**
 * Contact Page Component
 * 
 * Server Component that renders the Contact page with SEO metadata and structured data.
 */
export default function ContactPageComponent() {

    const schema: ContactPageSchema = {
        '@type': 'ContactPage',
        mainEntity: SITE_PERSON
    };

    return (
        <>
            <JsonLd schema={schema} />
            <ContactPage data={data} />
        </>
    );
}
