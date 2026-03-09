'use client';

import React, {useState, useEffect, useRef, useCallback} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {Sun, Moon, SunMoon, Menu as MenuIcon} from 'lucide-react';
import {usePathname} from 'next/navigation';
import {useTheme} from '@/context/ThemeContext';
import {PeterAraujoLogo} from "@/components/images/PeterAraujoLogo";
import {HomeRoute, Route} from "@/utils/metadata/Routes";
import {STYLE_MAX_CONTENT_WIDTH, STYLE_SURFACE_HIGHEST} from "@/utils/styles/GlobalStyles";
import Link from "next/link";

// Styles
const MENU_LINK_BASE = "font-semibold select-none whitespace-nowrap z-10";
const MENU_LINK_TEXT_ACTIVE = "text-on-surface-variant";
const MENU_LINK_TEXT_INACTIVE = "text-on-surface-variant/70";
const MENU_ACTIVE_PILL_BG = "bg-on-background/10";
const MENU_ICON_BUTTON_BASE = "text-on-surface hover:bg-on-surface/10 transition-colors";
const MENU_HAMBURGER_ANIMATION = "transition-transform duration-300 active:scale-90";
const MENU_DIVIDER = "w-full border-t border-outline-variant/10 my-4";
const STYLE_LOGO_BASE = "w-50 md:w-30 lg:w-40 h-fit select-none";
const STYLE_LOGO = "text-primary";

// Types
type Theme = 'system' | 'light' | 'dark';

export type GlassMenuClientProps = {
    menuItems: Route[];
};

// Logo Component
const Logo = React.memo(({ className }: { className?: string }) => (
    <Link href={HomeRoute.path} className={`${STYLE_LOGO_BASE} ${className || ''}`}>
        <PeterAraujoLogo className={STYLE_LOGO}/>
    </Link>
));
Logo.displayName = 'Logo';

// Theme Dropdown Component
interface ThemeDropdownProps {
    setTheme: (theme: Theme) => void;
    closeDropdown: () => void;
}

const ThemeDropdown: React.FC<ThemeDropdownProps> = ({setTheme, closeDropdown}) => {
    const themeOptions: { name: Theme; icon: React.ReactNode }[] = [
        {name: 'light', icon: <Sun size={20} className="text-on-background"/>},
        {name: 'dark', icon: <Moon size={20} className="text-on-background"/>},
        {name: 'system', icon: <SunMoon size={20} className="text-on-background"/>},
    ];

    return (
        <motion.div
            initial={{opacity: 0, y: -10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -10}}
            transition={{duration: 0.2, ease: 'easeInOut'}}
            className={`absolute top-14 right-0 p-2 rounded-2xl ${STYLE_SURFACE_HIGHEST} w-40`}
        >
            {themeOptions.map(option => (
                <button
                    key={option.name}
                    onClick={() => {
                        setTheme(option.name);
                        closeDropdown();
                    }}
                    className={`w-full flex items-center gap-3 text-left px-3 py-2 rounded-lg text-on-surface ${MENU_ICON_BUTTON_BASE}`}
                >
                    {option.icon}
                    <span className="capitalize text-on-surface">{option.name}</span>
                </button>
            ))}
        </motion.div>
    );
};

// Main Component
const GlassMenuClient = ({menuItems}: GlassMenuClientProps) => {
    const pathname = usePathname();
    const {theme, setTheme} = useTheme();

    // states
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isThemeOpen, setIsThemeOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [pillState, setPillState] = useState({x: 0, width: 0, opacity: 0});

    const menuRef = useRef<HTMLDivElement>(null);
    const themeRef = useRef<HTMLDivElement>(null);
    const linksContainerRef = useRef<HTMLDivElement>(null);
    const linkRefs = useRef(new Map<string, HTMLAnchorElement | null>());

    // hooks
    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setIsScrolled(window.scrollY > 50);
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, {passive: true});
        handleScroll(); // Check initial state
        return () => window.removeEventListener('scroll', handleScroll);
    }, [mounted]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) setIsMobileMenuOpen(false);
            if (themeRef.current && !themeRef.current.contains(event.target as Node)) setIsThemeOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // --- Manual Animation Logic ---
    useEffect(() => {
        const activeItem = menuItems.find(item =>
            (item.path === '/' && pathname === '/') || (item.path !== '/' && pathname.startsWith(item.path))
        );

        if (activeItem) {
            const activeNode = linkRefs.current.get(activeItem.path);
            if (activeNode) {
                setPillState({
                    x: activeNode.offsetLeft,
                    width: activeNode.offsetWidth,
                    opacity: 1
                });
            }
        } else {
            setPillState(prev => ({...prev, opacity: 0}));
        }
    }, [pathname, menuItems]);

    const CurrentThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : SunMoon;

    const toggleTheme = useCallback(() => setIsThemeOpen(v => !v), []);
    const toggleMobileMenu = useCallback(() => setIsMobileMenuOpen(v => !v), []);
    const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);
    const closeThemeDropdown = useCallback(() => setIsThemeOpen(false), []);

    // Helper to determine active state
    const isRouteActive = (itemPath: string) =>
        (itemPath === '/' && pathname === '/') || (itemPath !== '/' && pathname.startsWith(itemPath));

    return (
        <header ref={menuRef} className="w-full z-50 h-24 flex items-center fixed top-0 text-on-surface">
            <div className="w-full px-4 md:px-8">
                <div className={`${STYLE_MAX_CONTENT_WIDTH} mx-auto hidden md:flex items-center justify-center`}>
                    <motion.div
                        initial={false}
                        animate={isScrolled ? {width: "auto"} : {width: "100%"}}
                        transition={{duration: 0.6, ease: [0.32, 0.72, 0, 1]}}
                        className={`flex items-center justify-center relative ${STYLE_SURFACE_HIGHEST} rounded-full`}
                    >
                        <nav ref={linksContainerRef} className="relative flex items-center flex-shrink-0">
                            <motion.div
                                className={`absolute h-full top-0 rounded-full ${MENU_ACTIVE_PILL_BG}`}
                                animate={pillState}
                                transition={{duration: 0.6, ease: [0.32, 0.72, 0, 1]}}
                            />
                            {menuItems.map((item) => {
                                const isActive = isRouteActive(item.path);
                                return (
                                    <Link
                                        key={item.path}
                                        href={item.path}
                                        ref={(el) => {
                                            linkRefs.current.set(item.path, el);
                                        }}
                                        className={`${MENU_LINK_BASE} flex items-center gap-2 rounded-full px-6 py-3 relative ${isActive ? MENU_LINK_TEXT_ACTIVE : MENU_LINK_TEXT_INACTIVE}`}
                                    >
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>
                        <AnimatePresence>
                            {!isScrolled && (
                                <>
                                    <motion.div
                                        className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center"
                                        initial={{opacity: 1}} exit={{opacity: 0}}
                                        transition={{duration: 0.2, ease: 'easeInOut'}}
                                    >
                                        <Logo className="absolute"/>
                                    </motion.div>
                                    <motion.div
                                        ref={themeRef}
                                        className="absolute right-8 top-1/2 -translate-y-1/2"
                                        initial={{opacity: 1}} exit={{opacity: 0}}
                                        transition={{duration: 0.2, ease: 'easeInOut'}}
                                    >
                                        <button onClick={toggleTheme}
                                                className={`flex items-center justify-center h-10 w-10 rounded-full ${MENU_ICON_BUTTON_BASE}`}
                                                aria-label="Change theme">
                                            <CurrentThemeIcon
                                                className={`text-on-surface transition-opacity duration-200 ${mounted ? 'opacity-100' : 'opacity-0'}`}/>
                                        </button>
                                        <AnimatePresence>
                                            {isThemeOpen && <ThemeDropdown setTheme={setTheme as (t: Theme) => void}
                                                                           closeDropdown={closeThemeDropdown}/>}
                                        </AnimatePresence>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
                <div className="md:hidden w-full flex justify-end">
                    <button onClick={toggleMobileMenu}
                            className={`${STYLE_SURFACE_HIGHEST} flex items-center justify-center w-12 h-12 rounded-full mr-2 ${MENU_HAMBURGER_ANIMATION}`}
                            aria-label="Open menu">
                        <MenuIcon/>
                    </button>
                </div>
            </div>
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{opacity: 0, y: -15, scale: 0.98}}
                        animate={{opacity: 1, y: 0, scale: 1}}
                        exit={{opacity: 0, y: -15, scale: 0.98}}
                        transition={{duration: 0.25, ease: [0.32, 0.72, 0, 1]}}
                        className="md:hidden absolute top-24 inset-x-2 sm:inset-x-4 max-w-sm mx-auto z-50 bg-secondary/5 backdrop-blur-xl rounded-2xl overflow-hidden backdrop-opacity-80"
                    >
                        <motion.div
                            className="absolute inset-0 "
                            initial={{opacity: 1}}
                            animate={{opacity: 0}}
                            transition={{duration: 0.3, delay: 0.05}}
                        />

                        <nav className="relative z-10 flex flex-col items-center gap-2 p-4 bg-transparent">
                            <Logo/>
                            <div className={MENU_DIVIDER}/>
                            {menuItems.map((item) => {
                                const isActive = isRouteActive(item.path);
                                return (
                                    <Link key={item.path} href={item.path} onClick={closeMobileMenu}
                                          className={`w-full text-center rounded-xl py-3 text-lg ${MENU_LINK_BASE} ${isActive ? MENU_ACTIVE_PILL_BG : ''}`}>
                                        {item.name}
                                    </Link>
                                )
                            })}
                            <div className={MENU_DIVIDER}/>
                            <div className='w-full flex justify-around items-center'>
                                <button onClick={() => setTheme('light')}
                                        className={`w-16 h-12 flex items-center justify-center rounded-full ${MENU_ICON_BUTTON_BASE}`}
                                        aria-label="Light theme"><Sun className="text-on-background"/></button>
                                <button onClick={() => setTheme('dark')}
                                        className={`w-16 h-12 flex items-center justify-center rounded-full ${MENU_ICON_BUTTON_BASE}`}
                                        aria-label="Dark theme"><Moon className="text-on-background"/></button>
                                <button onClick={() => setTheme('system')}
                                        className={`w-16 h-12 flex items-center justify-center rounded-full ${MENU_ICON_BUTTON_BASE}`}
                                        aria-label="System theme"><SunMoon className="text-on-background"/></button>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default GlassMenuClient;
