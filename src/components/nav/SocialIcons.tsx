import React, { memo } from "react";
import { SiGithub, SiGoogleplay, SiX, } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import {
  SOCIAL_EMAIL_URL,
  SOCIAL_GITHUB_URL,
  SOCIAL_GOOGLE_PLAY_URL,
  SOCIAL_LINKEDIN_URL,
  SOCIAL_X_URL
} from "@/utils/consts/Consts";

// Styles
const STYLE_ICON = `
text-tertiary
transition-all transform
hover:text-tertiary/80 hover:scale-110
`.trim();

// Types
interface ContactIconProps {
  containerClassName?: string;
  iconClassName?: string;
}

interface BaseIconProps extends ContactIconProps {
  href: string;
  icon: React.ElementType;
  label: string;
}

// Helper Component
const BaseIcon = memo(({
  href,
  icon: Icon,
  label,
  containerClassName = STYLE_ICON,
  iconClassName = "w-7 h-7"
}: BaseIconProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={containerClassName}
    aria-label={label}
  >
    <Icon className={iconClassName} />
  </a>
));

BaseIcon.displayName = "BaseIcon";

// Exported Components
export const ContactEmailIcon = memo(({ containerClassName, iconClassName = "w-10 h-10" }: ContactIconProps) => (
  <BaseIcon
    href={SOCIAL_EMAIL_URL}
    icon={MdEmail}
    label="Email"
    containerClassName={containerClassName}
    iconClassName={iconClassName}
  />
));
ContactEmailIcon.displayName = "ContactEmailIcon";

export const ContactLinkedinIcon = memo(({ containerClassName, iconClassName = "w-8 h-8" }: ContactIconProps) => (
  <BaseIcon
    href={SOCIAL_LINKEDIN_URL}
    icon={FaLinkedin}
    label="LinkedIn"
    containerClassName={containerClassName}
    iconClassName={iconClassName}
  />
));
ContactLinkedinIcon.displayName = "ContactLinkedinIcon";

export const ContactXIcon = memo(({ containerClassName, iconClassName }: ContactIconProps) => (
  <BaseIcon
    href={SOCIAL_X_URL}
    icon={SiX}
    label="X (Twitter)"
    containerClassName={containerClassName}
    iconClassName={iconClassName}
  />
));
ContactXIcon.displayName = "ContactXIcon";

export const ContactGithubIcon = memo(({ containerClassName, iconClassName }: ContactIconProps) => (
  <BaseIcon
    href={SOCIAL_GITHUB_URL}
    icon={SiGithub}
    label="GitHub"
    containerClassName={containerClassName}
    iconClassName={iconClassName}
  />
));
ContactGithubIcon.displayName = "ContactGithubIcon";

export const ContactGooglePlayIcon = memo(({ containerClassName, iconClassName }: ContactIconProps) => (
  <BaseIcon
    href={SOCIAL_GOOGLE_PLAY_URL}
    icon={SiGoogleplay}
    label="Google Play"
    containerClassName={containerClassName}
    iconClassName={iconClassName}
  />
));
ContactGooglePlayIcon.displayName = "ContactGooglePlayIcon";
