'use client'

import React, { memo } from 'react';
import {
    ContactEmailIcon,
    ContactGithubIcon,
    ContactGooglePlayIcon,
    ContactLinkedinIcon,
    ContactXIcon
} from "@/components/contact/ContactIcons";
import { STYLE_HEADING_GRADIENT } from "@/utils/styles/GlobalStyles";
import renderFormattedText from "@/utils/text/TextRenderer";

const STYLE_TITLE = `text-4xl md:text-6xl font-extrabold tracking-tight text-primary mb-4 ${STYLE_HEADING_GRADIENT}`;
const STYLE_PARAGRAPH = `text-lg md:text-xl text-secondary`;

interface ContactInfoProps {
    readonly title: string;
    readonly content: string;
}

const ContactInfo = memo(({ title, content }: ContactInfoProps) => {
    return (
        <section className="text-left">
            <h1 className={STYLE_TITLE}>{title}</h1>
            {renderFormattedText(content, { pClassName: STYLE_PARAGRAPH })}
            <div className="flex items-center justify-center md:justify-start gap-4 mt-8">
                <ContactEmailIcon />
                <ContactLinkedinIcon />
                <ContactXIcon />
                <ContactGithubIcon />
                <ContactGooglePlayIcon />
            </div>
        </section>
    );
});

ContactInfo.displayName = 'ContactInfo';

export default ContactInfo;
