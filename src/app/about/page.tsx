import React from 'react';
import {Metadata} from "next";
import CoreClient, {AboutPageData} from './AboutCore';
import generateMetadata from "@/utils/metadata/MetadataGenerator";
import {AboutRoute} from "@/utils/metadata/Routes";
import {AboutPageSchema, JsonLd, SITE_PERSON} from "@/utils/metadata/JsonLdSchemaGenerator";

// Metadata
export const metadata: Metadata = generateMetadata({
    title: "About",
    description: "Learn about Peter Araujo, a Software Engineer passionate about building efficient, user-focused software that balances creativity, functionality, and impact.",
    canonicalPath: AboutRoute.path,
    keywords: [
        "professional software engineer bio",
        "about Peter Araujo",
        "software design philosophy",
        "efficient and user-focused development",
        "creative problem solving in software",
        "bilingual software engineer"
    ]
});

// Data
const data: AboutPageData = {
    profileImage: "/images/peter_araujo_profile_image.jpg",
    bio: {
        name: "Peter Araujo",
        title: "Software Engineer",
        content: `
Hi, I am a Software Engineer who loves building meaningful, impactful software. I focus on creating efficient, reliable, and user-focused software systems that balance design and functionality. For me, great software isn’t just about code, it’s about solving real problems in a way that makes people’s lives a little easier.

I have worked on projects ranging from everyday web tools to data-driven systems that support AI development. What keeps me motivated is finding the right spot between creativity and efficiency, turning complex ideas into something clear, useful, and enjoyable.

When I’m not coding, I like exploring new design ideas, learning about Software Development, and finding better ways to connect technology with everyday life. I’m also bilingual in English and Spanish, something that’s helped me work with diverse teams and people from around the world.
`
    },
    skills: [
        {icon: 'FaCode', title: "Web", details: "HTML, CSS, JS/TS (React, Next, Express)"},
        {icon: 'FaStar', title: "UI/UX (Web)", details: "CSS/SASS, Tailwind, Material"},
        {icon: 'FaBriefcase', title: "Java & Kotlin", details: "KMP, AWT/Swing, Spring, Android"},
        {icon: 'SiPython', title: "Python", details: "Django, Flask, Pandas, NumPy"},
        {icon: 'FaDatabase', title: "Databases", details: "H2, MySQL, PostgreSQL, Firestore"},
        {icon: 'GoGitBranch', title: "DevOps/Tools", details: "Docker, Git, GitHub, REST APIs"},
        {icon: 'IoLanguage', title: "Soft Skills", details: "Team leadership, project management"},
    ],
    education: [
        {
            degree: "M.S. in Software Engineering",
            institution: "Western Governors University",
            date: "July 2026",
        },
        {
            degree: "B.S. in Software Engineering",
            institution: "Western Governors University",
            date: "Jan 2026",
        },
    ],
    certifications: [
        {name: "Front-End Developer", issuer: "WGU, 2025"},
        {name: "Project+", issuer: "CompTIA, 2025"},
        {name: "Back-End Developer", issuer: "WGU, 2025"},
        {name: "ITIL® Foundation", issuer: "PeopleCert, 2025"},
    ],
    socials: {
        title: "Let's Connect",
        content: "I'm passionate about building impactful software and collaborating with diverse teams. Feel free to reach out or explore my work on other platforms.",
    }
};

/**
 * About Page Component
 *
 * Server Component that renders the About page with SEO metadata and structured data.
 */
const AboutPage = () => {
    const schema: AboutPageSchema = {
        '@type': 'AboutPage',
        mainEntity: SITE_PERSON
    };

    return (
        <>
            <JsonLd schema={schema}/>
            <CoreClient data={data}/>
        </>
    );
};

export default AboutPage;
