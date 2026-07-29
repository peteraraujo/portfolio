"use client";

import React, {memo} from 'react';
import {motion, Variants} from 'framer-motion';

// Styles
export const LANDING_SUBTEXT_STYLE = "mt-4 md:mt-6 text-base md:text-lg font-poppins font-medium max-w-xs md:max-w-md";

// Animation Variants
const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {staggerChildren: 0.4, delayChildren: 0.5},
    },
};

const pathVariants: Variants = {
    hidden: {pathLength: 0, opacity: 0},
    visible: {
        pathLength: 1,
        opacity: 1,
        transition: {duration: 1.5, ease: "easeInOut"},
    },
};

const circleVariants: Variants = {
    hidden: {scale: 0},
    visible: {
        scale: 1,
        transition: {duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2}
    }
};

const nameVariants: Variants = {
    hidden: {opacity: 0},
    visible: {
        opacity: 1,
        transition: {duration: 1.5, ease: "easeInOut", delay: 2.5}
    }
};

const subtextVariants: Variants = {
    hidden: {opacity: 0},
    visible: {
        opacity: 1,
        transition: {delay: 4.0, duration: 1}
    }
};

// Foreground components
const AnimatedLogo = memo(() => {
    return (
        <motion.svg
            className="w-32 h-32 md:w-40 md:h-40"
            viewBox="0 0 1080 1080"
            initial="hidden"
            animate="visible"
            aria-label="Peter Araujo Logo"
        >
            <g transform="matrix(2.16 0 0 2.16 540 540)">
                <motion.g transform="matrix(3.87 0 0 3.87 0 0)" variants={circleVariants}>
                    <ellipse style={{stroke: 'none', strokeWidth: 1, fill: 'var(--color-on-surface)'}} cx="0" cy="0"
                             rx="64.584" ry="64.584"/>
                </motion.g>
                <motion.g variants={containerVariants}>
                    <motion.g transform="matrix(13.87 0 0 13.87 -117.85 -0.01)">
                        <motion.path
                            style={{stroke: 'none', strokeWidth: 1, fill: 'var(--color-surface)'}}
                            transform=" translate(-3.5, -12)"
                            d="M 6.5 19.5 C 6.359 19.5 6.219 19.441 6.121 19.325 L 0.12100000000000044 12.325 C -0.039999999999999564 12.138 -0.039999999999999564 11.862 0.12100000000000044 11.674999999999999 L 6.121 4.674999999999999 C 6.301 4.464999999999999 6.617000000000001 4.440999999999999 6.8260000000000005 4.620999999999999 C 7.035 4.8 7.06 5.116 6.879 5.325 L 1.159 12 L 6.88 18.675 C 7.06 18.884 7.036 19.2 6.826 19.38 C 6.731 19.46 6.615 19.5 6.5 19.5 z"
                            variants={pathVariants}
                        />
                    </motion.g>
                    <motion.g transform="matrix(13.87 0 0 13.87 0.01 0)">
                        <motion.path
                            style={{stroke: 'none', strokeWidth: 1, fill: 'var(--color-surface)'}}
                            transform=" translate(-12, -12)"
                            d="M 7.5 23.5 C 7.437 23.5 7.373 23.488 7.311 23.463 C 7.056 23.359 6.933 23.067 7.038 22.811 L 16.038 0.8109999999999999 C 16.143 0.5559999999999999 16.437 0.43399999999999994 16.69 0.5379999999999999 C 16.945 0.6419999999999999 17.068 0.9339999999999999 16.963 1.19 L 7.963000000000001 23.19 C 7.884 23.383 7.697 23.5 7.5 23.5 z"
                            variants={pathVariants}
                        />
                    </motion.g>
                    <motion.g transform="matrix(13.87 0 0 13.87 117.85 -0.01)">
                        <motion.path
                            style={{stroke: 'none', strokeWidth: 1, fill: 'var(--color-surface)'}}
                            transform=" translate(-20.5, -12)"
                            d="M 17.5 19.5 C 17.385 19.5 17.269 19.46 17.175 19.379 C 16.965 19.199 16.941 18.884 17.121000000000002 18.674000000000003 L 22.841 12 L 17.12 5.325 C 16.94 5.1160000000000005 16.964000000000002 4.8 17.174 4.62 C 17.384 4.44 17.698999999999998 4.464 17.878999999999998 4.674 L 23.878999999999998 11.674 C 24.04 11.860999999999999 24.04 12.136999999999999 23.878999999999998 12.324 L 17.878999999999998 19.323999999999998 C 17.781 19.441 17.641 19.5 17.5 19.5 z"
                            variants={pathVariants}
                        />
                    </motion.g>
                </motion.g>
            </g>
        </motion.svg>
    );
});
AnimatedLogo.displayName = "AnimatedLogo";

const AnimatedName = memo(() => {
    return (
        <motion.svg
            className="w-full max-w-xs md:max-w-md mt-4"
            viewBox="4.95 -35.05 298.87 45.05"
            initial="hidden"
            animate="visible"
            variants={nameVariants}
            aria-label="Peter Araujo"
        >
            <path
                d="m20.15-18.4-2.8 1.6-.75-1.3 2.8-1.6q3.45-1.9 3.45-6.05 0-7.75-11.8-7.75h-4.6V0h-1.5v-35h6.1q6.6 0 9.95 2.42 3.35 2.43 3.35 6.83 0 5-4.2 7.35Zm29.2 14.45 1.1 1Q47.7.5 41.45.5T32.5-3.05Q29.8-6.6 29.8-14.5q0-7.9 2.7-11.45 2.7-3.55 8.95-3.55 7.25 0 9.85 4.75L39.05-14.5H36.7l12.65-10.55Q47.15-28 41.45-28q-2.5 0-4.2.52-1.7.53-3.13 1.95Q32.7-24.1 32-21.38q-.7 2.73-.7 6.88t.7 6.87q.7 2.73 2.12 4.15 1.43 1.43 3.13 1.95 1.7.53 4.2.53 5.7 0 7.9-2.95ZM54.7-29h22.5v1.5H66.7V0h-1.5v-27.5H54.7V-29Zm46.54 25.05 1.1 1Q99.59.5 93.34.5t-8.95-3.55q-2.7-3.55-2.7-11.45 0-7.9 2.7-11.45 2.7-3.55 8.95-3.55 7.25 0 9.85 4.75L90.94-14.5h-2.35l12.65-10.55Q99.04-28 93.34-28q-2.5 0-4.2.52-1.7.53-3.12 1.95-1.43 1.43-2.13 4.15-.7 2.73-.7 6.88t.7 6.87q.7 2.73 2.13 4.15 1.42 1.43 3.12 1.95 1.7.53 4.2.53 5.7 0 7.9-2.95Zm21.3-10.6L129.34 0h-1.65l-7-15 .88-.43q.77-.37 1.07-.55.3-.17 1-.62.7-.45 1.05-.88.35-.42.78-1 .42-.57.62-1.3.2-.72.2-1.57 0-3.15-3-4.65-3-1.5-7.45-1.5h-4V0h-1.5v-29h5.5q5.9 0 8.93 2.05 3.02 2.05 3.02 5.6 0 2.3-1.55 4.07-1.55 1.78-3.7 2.73ZM151.99 0v-1.5h18.4l-10.6-29.15L148.64 0h-1.6l12.75-35.05L172.54 0h-20.55Zm38.39-14.55L197.18 0h-1.65l-7-15 .88-.43q.77-.37 1.07-.55.3-.17 1-.62.7-.45 1.05-.88.35-.42.78-1 .42-.57.62-1.3.2-.72.2-1.57 0-3.15-3-4.65-3-1.5-7.45-1.5h-4V0h-1.5v-29h5.5q5.9 0 8.93 2.05 3.02 2.05 3.02 5.6 0 2.3-1.55 4.07-1.55 1.78-3.7 2.73ZM206.63 0v-1.5h16.3l-10.25-24.15L201.78 0h-1.6l12.5-29.5L225.18 0h-18.55Zm23.75-29h1.5v14.5q0 7.45 2.37 10.47Q236.63-1 240.78-1t6.52-3.03q2.38-3.02 2.38-10.47V-29h1.5v14.5q0 15-10.4 15t-10.4-15V-29Zm24 30.95h1.8q1.35 6.55 7.75 6.55 4.15 0 5.5-2.32 1.35-2.33 1.35-6.78V-29h1.5V-.6q0 1.4-.05 2.25-.05.85-.25 2.3-.2 1.45-.75 2.33-.55.87-1.43 1.85-.87.97-2.37 1.42-1.5.45-3.5.45-7.85 0-9.55-8.05Zm41.99-29.43q-1.7-.52-4.2-.52t-4.2.52q-1.7.53-3.12 1.95-1.43 1.43-2.13 4.15-.7 2.73-.7 6.88t.7 6.87q.7 2.73 2.13 4.15 1.42 1.43 3.12 1.95 1.7.53 4.2.53t4.2-.53q1.7-.52 3.13-1.95 1.42-1.42 2.12-4.15.7-2.72.7-6.87t-.7-6.88q-.7-2.72-2.12-4.15-1.43-1.42-3.13-1.95Zm4.75 24.43Q298.42.5 292.17.5q-6.25 0-8.95-3.55-2.7-3.55-2.7-11.45 0-7.9 2.7-11.45 2.7-3.55 8.95-3.55 6.25 0 8.95 3.55 2.7 3.55 2.7 11.45 0 7.9-2.7 11.45Z"
                fill="var(--color-on-surface)"
            />
        </motion.svg>
    );
});
AnimatedName.displayName = "AnimatedName";

// Background components
const BlueprintGrid = memo(() => (
    <div
        className="absolute inset-0 z-0"
        style={{
            '--grid-color': 'var(--color-outline-variant)',
            backgroundImage: `
                linear-gradient(var(--grid-color) 1px, transparent 1px),
                linear-gradient(to right, var(--grid-color) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            opacity: 0.5,
        } as React.CSSProperties}
    />
));
BlueprintGrid.displayName = "BlueprintGrid";

const LiquidChromeBackground = memo(() => (
    <div className="transform-gpu absolute inset-0 z-5 overflow-hidden">
        <svg className="absolute w-0 h-0">
            <filter id="liquid-blob">
                <feGaussianBlur in="SourceGraphic" stdDeviation="35" result="blur"/>
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -12"
                               result="blob"/>
            </filter>
        </svg>
        <div className="absolute w-full h-full" style={{filter: 'url(#liquid-blob)'}}>
            {/* This is the new, central blob */}
            <motion.div
                className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 opacity-80"
                style={{transform: 'translate(-50%, -50%)'}}
            />

            {/* These are the original, moving blobs */}
            <motion.div animate={{x: ['-15%', '10%', '-15%'], y: ['-15%', '15%', '-15%'], scale: [1, 1.1, 1]}}
                        transition={{duration: 40, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror'}}
                        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-tr from-fuchsia-500 to-cyan-500 opacity-70"/>
            <motion.div animate={{x: ['10%', '-15%', '10%'], y: ['10%', '-10%', '10%'], scale: [1.1, 1, 1.1]}}
                        transition={{duration: 35, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror'}}
                        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-tr from-yellow-400 to-pink-500 opacity-70"/>
            <motion.div animate={{x: ['25%', '-20%', '25%'], y: ['-20%', '25%', '-20%']}}
                        transition={{duration: 25, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror'}}
                        className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-gradient-to-tr from-lime-400 to-teal-500 opacity-70"/>
            <motion.div animate={{x: ['-20%', '15%', '-20%'], y: ['15%', '-25%', '15%']}}
                        transition={{duration: 30, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror'}}
                        className="absolute bottom-1/2 right-1/3 w-56 h-56 rounded-full bg-gradient-to-tr from-orange-400 to-red-500 opacity-70"/>
            <motion.div animate={{x: ['-5%', '5%', '-5%'], y: ['5%', '-5%', '5%']}}
                        transition={{duration: 20, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror'}}
                        className="absolute top-1/3 right-1/2 w-32 h-32 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 opacity-70"/>
            <motion.div animate={{x: ['-10%', '10%', '-10%'], y: ['20%', '-20%', '20%']}}
                        transition={{duration: 28, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror'}}
                        className="absolute top-3/4 left-1/2 w-24 h-24 rounded-full bg-gradient-to-tr from-green-400 to-blue-500 opacity-60"/>
            <motion.div animate={{x: ['15%', '-15%', '15%'], y: ['-10%', '10%', '-10%']}}
                        transition={{duration: 32, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror'}}
                        className="absolute bottom-1/3 left-1/4 w-28 h-28 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 opacity-60"/>
        </div>
    </div>
));
LiquidChromeBackground.displayName = "LiquidChromeBackground";

// Scene component
const LiquidChromeScene = memo(({subtext}: { subtext: string }) => (
    <div
        className="text-center z-20 flex flex-col items-center"
        style={{filter: 'drop-shadow(0 4px 15px rgba(0,0,0,0.4))'}}
    >
        <AnimatedLogo/>
        <AnimatedName/>
        <motion.p
            initial="hidden"
            animate="visible"
            variants={subtextVariants}
            className={LANDING_SUBTEXT_STYLE}
            style={{color: 'var(--color-on-surface)'}}
        >
            {subtext}
        </motion.p>
    </div>
));
LiquidChromeScene.displayName = "LiquidChromeScene";

// Main component
interface LiquidChromeLandingProps {
    subtext?: string;
}

export default function LiquidChromeLanding({subtext = "Passionate about elegant design and efficient code."}: LiquidChromeLandingProps) {
    return (
        <section
            className="isolate relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden transition-colors duration-500 bg-background"
        >
            <BlueprintGrid/>
            <LiquidChromeBackground/>
            <div className="relative z-20 w-full flex-grow flex items-center justify-center p-4">
                <LiquidChromeScene subtext={subtext}/>
            </div>
            <div
                className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t  from-background via-transparent to-transparent z-10 pointer-events-none"
                aria-hidden="true"
            />
        </section>
    );
}
