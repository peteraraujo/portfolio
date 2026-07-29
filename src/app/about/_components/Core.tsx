'use client';

import React, { FC } from 'react';
import Image from 'next/image';
import { IconType } from 'react-icons';
import { FaCode, FaStar, FaBriefcase, FaDatabase } from 'react-icons/fa';
import { SiPython } from 'react-icons/si';
import { GoGitBranch } from 'react-icons/go';
import { IoLanguage } from 'react-icons/io5';

import GlowContainer from "@/components/containers/GlowContainer";
import {
    STYLE_HEADING_GRADIENT,
    STYLE_MAX_CONTENT_WIDTH,
    STYLE_PAGE_MENU_PADDING,
    STYLE_SURFACE
} from "@/utils/styles/GlobalStyles";
import renderText from '@/utils/text/TextRenderer';
import {
    ContactEmailIcon,
    ContactGithubIcon,
    ContactGooglePlayIcon,
    ContactLinkedinIcon,
    ContactXIcon
} from '@/components/contact/ContactIcons';

// Types

export type IconKey =
    | 'FaCode'
    | 'FaStar'
    | 'FaBriefcase'
    | 'SiPython'
    | 'FaDatabase'
    | 'GoGitBranch'
    | 'IoLanguage';

export interface Skill {
    readonly icon: IconKey;
    readonly title: string;
    readonly details: string;
}

export interface Education {
    readonly degree: string;
    readonly institution: string;
    readonly date: string;
}

export interface Certification {
    readonly name: string;
    readonly issuer: string;
}

export interface Bio {
    readonly name: string;
    readonly title: string;
    readonly content: string;
}

export interface Socials {
    readonly title: string;
    readonly content: string;
}

export interface AboutPageData {
    readonly profileImage: string;
    readonly bio: Bio;
    readonly skills: ReadonlyArray<Skill>;
    readonly education: ReadonlyArray<Education>;
    readonly certifications: ReadonlyArray<Certification>;
    readonly socials: Socials;
}

interface CoreClientProps {
    readonly data: AboutPageData;
}

// Constants & Styles

const STYLE_CARD_THEME = `
    ${STYLE_SURFACE}
    p-6 md:p-8
    rounded-2xl
`;

const STYLE_TEXT_SECTION_HEADING = `text-primary`;
const STYLE_TEXT_SECONDARY = `text-on-surface`;
const STYLE_TEXT_SUBTLE = `text-on-surface-variant`;

const STYLE_TEXT_BIO = `
    text-4xl font-bold 
    ${STYLE_HEADING_GRADIENT}
`;

const STYLE_HEADING_SECONDARY_ACCENT = `text-secondary`;
const STYLE_HEADING_TERTIARY_ACCENT_PURPLE = `text-secondary`;
const STYLE_HEADING_TERTIARY_ACCENT_BLUE = `text-tertiary`;

const STYLE_SKILL_ICON_COLOR = `text-tertiary`;
const STYLE_SOCIAL_LINK = "text-tertiary/60 transition-transform hover:scale-110 hover:text-tertiary/80";

const ICON_MAP: Record<IconKey, IconType> = {
    FaCode,
    FaStar,
    FaBriefcase,
    SiPython,
    FaDatabase,
    GoGitBranch,
    IoLanguage
};

/**
 * CoreClient Component
 *
 * Renders the main content for the About page, including bio, skills, education, and certifications.
 */
const CoreClient: FC<CoreClientProps> = ({ data }) => {
    return (
        <main className={`relative w-full ${STYLE_PAGE_MENU_PADDING} min-h-screen flex items-center justify-center p-4 font-sans overflow-hidden`}>
            <div className={`${STYLE_MAX_CONTENT_WIDTH} z-10 w-full mx-auto grid grid-cols-1 md:grid-cols-4 gap-6`}>

                {/* Profile Image */}
                <GlowContainer as="section" className={`${STYLE_CARD_THEME} md:col-span-1 flex items-center justify-center`}>
                    <div className="relative w-40 h-40">
                        <Image
                            src={data.profileImage}
                            alt={data.bio.name}
                            fill
                            className="rounded-full object-cover border-4 border-outline-variant/50 shadow-lg"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            priority
                            onError={(e) => console.error("Profile image failed to load", e)}
                        />
                    </div>
                </GlowContainer>

                {/* Bio */}
                <GlowContainer as="section" className={`${STYLE_CARD_THEME} md:col-span-3`}>
                    <h1 className={`mb-2 ${STYLE_TEXT_BIO}`}>{data.bio.name}</h1>
                    <h2 className={`text-xl mb-4 ${STYLE_HEADING_SECONDARY_ACCENT}`}>{data.bio.title}</h2>
                    {renderText(data.bio.content)}
                </GlowContainer>

                {/* Skills */}
                <GlowContainer as="section" className={`${STYLE_CARD_THEME} md:col-span-4`}>
                    <h2 className={`text-2xl font-bold mb-6 ${STYLE_HEADING_TERTIARY_ACCENT_PURPLE}`}>Skills</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        {data.skills.map((skill) => {
                            const IconComponent = ICON_MAP[skill.icon];
                            return (
                                <div key={skill.title} className={`${STYLE_TEXT_SECONDARY}`}>
                                    <div className="flex items-center mb-1">
                                        {IconComponent && (
                                            <IconComponent
                                                className={`mr-2 w-4 h-4 ${STYLE_SKILL_ICON_COLOR}`}
                                                aria-hidden="true"
                                            />
                                        )}
                                        <h3 className="font-semibold text-lg">{skill.title}</h3>
                                    </div>
                                    <p className={`${STYLE_TEXT_SUBTLE} text-sm pl-6`}>{skill.details}</p>
                                </div>
                            );
                        })}
                    </div>
                </GlowContainer>

                {/* Education */}
                <GlowContainer as="section" className={`${STYLE_CARD_THEME} md:col-span-2`}>
                    <h2 className={`text-2xl font-bold mb-4 ${STYLE_HEADING_TERTIARY_ACCENT_BLUE}`}>Education</h2>
                    <div className="space-y-4">
                        {data.education.map((edu) => (
                            <div key={edu.degree}>
                                <h3 className={`font-semibold text-lg ${STYLE_TEXT_SECTION_HEADING}`}>{edu.degree}</h3>
                                <p className={`${STYLE_TEXT_SECONDARY}`}>{edu.institution}</p>
                                <p className={`${STYLE_TEXT_SUBTLE} text-sm`}>{edu.date}</p>
                            </div>
                        ))}
                    </div>
                </GlowContainer>

                {/* Certifications */}
                <GlowContainer as="section" className={`${STYLE_CARD_THEME} md:col-span-2`}>
                    <h2 className={`text-2xl font-bold mb-4 ${STYLE_HEADING_SECONDARY_ACCENT}`}>Certifications</h2>
                    <div className="space-y-3">
                        {data.certifications.map((cert) => (
                            <div key={cert.name}>
                                <h3 className="font-semibold">{cert.name}</h3>
                                <p className={`${STYLE_TEXT_SUBTLE} text-sm`}>{cert.issuer}</p>
                            </div>
                        ))}
                    </div>
                </GlowContainer>

                {/* Socials */}
                <GlowContainer as="section" className={`${STYLE_CARD_THEME} md:col-span-4`}>
                    <h2 className={`text-2xl font-bold mb-4 ${STYLE_TEXT_SECTION_HEADING}`}>{data.socials.title}</h2>
                    <p className={`${STYLE_TEXT_SUBTLE} mb-6 text-sm max-w-2xl`}>{data.socials.content}</p>
                    <div className="flex items-center space-x-6">
                        <ContactEmailIcon iconClassName="h-6 w-6" containerClassName={STYLE_SOCIAL_LINK}/>
                        <ContactLinkedinIcon iconClassName="h-5 w-5" containerClassName={STYLE_SOCIAL_LINK}/>
                        <ContactXIcon iconClassName="h-5 w-5" containerClassName={STYLE_SOCIAL_LINK}/>
                        <ContactGithubIcon iconClassName="h-5 w-5" containerClassName={STYLE_SOCIAL_LINK}/>
                        <ContactGooglePlayIcon iconClassName="h-5 w-5" containerClassName={STYLE_SOCIAL_LINK}/>
                    </div>
                </GlowContainer>
            </div>
        </main>
    );
};

export default CoreClient;
