import React, {memo} from 'react';
import Link from "next/link";
import {
    ContactEmailIcon,
    ContactGithubIcon,
    ContactGooglePlayIcon,
    ContactLinkedinIcon,
    ContactXIcon
} from "@/components/contact/ContactIcons";
import {PeterAraujoLogo} from "@/components/images/PeterAraujoLogo";
import InteractiveGlowContainer from "@/components/containers/GlowContainer";
import {HomeRoute} from "@/utils/metadata/Routes";
import {STYLE_MAX_CONTENT_WIDTH, STYLE_SURFACE_HIGH} from "@/utils/styles/GlobalStyles";

// Styles
const STYLE_FOOTER_WRAPPER = "flex justify-center p-4";

const STYLE_CONTAINER_SHELL = `
    ${STYLE_MAX_CONTENT_WIDTH}
    w-full
    ${STYLE_SURFACE_HIGH}
    rounded-2xl 
    transition-all duration-300 ease-in-out
`;

const STYLE_CONTENT_LAYOUT = `
  p-6
  flex flex-col items-center gap-6
`;

const STYLE_CONTENT_WRAPPER = `
  w-full
  relative z-20 flex flex-col items-center gap-6 text-center justify-center
  md:flex-row md:items-center md:justify-between
`;

const STYLE_LOGO_CONTAINER = "w-50 h-fit select-none block";
const STYLE_LOGO = "text-primary w-full h-auto";

const STYLE_NAV = `
  flex flex-col items-center gap-4 text-sm
  md:flex-row md:gap-x-6 md:justify-center flex-1
`;

const STYLE_NAV_LINK = "text-secondary/80 font-bold transition-colors hover:text-secondary select-none";

const STYLE_SOCIALS_CONTAINER = "flex space-x-5 items-center";
const STYLE_SOCIAL_LINK = "text-tertiary/60 transition-transform hover:scale-110 hover:text-tertiary/80 flex items-center justify-center";
const STYLE_COPYRIGHT = "text-xs text-on-background/60 select-none block text-center";

// Types
interface PageLink {
    name: string;
    path: string;
}

interface FooterBalancedGlowBarProps {
    pageLinks?: PageLink[];
}

const DEFAULT_PAGE_LINKS: PageLink[] = [
    {name: 'Home', path: '/'},
    {name: 'Projects', path: '/projects'},
    {name: 'About', path: '/about'},
    {name: 'Contact', path: '/contact'},
];

// Component
const FooterBalancedGlowBar = memo(({
                                        pageLinks = DEFAULT_PAGE_LINKS,
                                    }: FooterBalancedGlowBarProps) => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={STYLE_FOOTER_WRAPPER} role="contentinfo">
            <InteractiveGlowContainer
                className={STYLE_CONTAINER_SHELL}
                borderRadius="1rem"
            >
                <div className={STYLE_CONTENT_LAYOUT}>
                    <div className={STYLE_CONTENT_WRAPPER}>
                        <Link
                            href={HomeRoute.path}
                            className={STYLE_LOGO_CONTAINER}
                            aria-label="Go to homepage"
                        >
                            <PeterAraujoLogo className={STYLE_LOGO}/>
                        </Link>

                        <nav className={STYLE_NAV} aria-label="Footer Navigation">
                            {pageLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.path}
                                    className={STYLE_NAV_LINK}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        <div className={STYLE_SOCIALS_CONTAINER} aria-label="Social Media Links">
                            <ContactEmailIcon iconClassName="h-6 w-6" containerClassName={STYLE_SOCIAL_LINK}/>
                            <ContactLinkedinIcon iconClassName="h-5 w-5" containerClassName={STYLE_SOCIAL_LINK}/>
                            <ContactXIcon iconClassName="h-5 w-5" containerClassName={STYLE_SOCIAL_LINK}/>
                            <ContactGithubIcon iconClassName="h-5 w-5" containerClassName={STYLE_SOCIAL_LINK}/>
                            <ContactGooglePlayIcon iconClassName="h-5 w-5" containerClassName={STYLE_SOCIAL_LINK}/>
                        </div>
                    </div>

                    <small className={STYLE_COPYRIGHT}>
                        Copyright © 2023–{currentYear}, Peter Araujo. All rights reserved.
                    </small>
                </div>
            </InteractiveGlowContainer>
        </footer>
    );
});

FooterBalancedGlowBar.displayName = 'FooterBalancedGlowBar';

export default FooterBalancedGlowBar;
