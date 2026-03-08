import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {STYLE_SURFACE} from "@/utils/styles/GlobalStyles";
import { MdChevronLeft, MdChevronRight, MdClose, MdErrorOutline } from 'react-icons/md';

// Styles
const STYLE_IMAGE_VIEWER_MAIN_CONTAINER_VISUAL = `${STYLE_SURFACE} rounded-xl cursor-pointer`;
const STYLE_IMAGE_VIEWER_FULLSCREEN_OVERLAY_VISUAL = "bg-surface/80 backdrop-blur-md";
const STYLE_IMAGE_VIEWER_COUNTER_VISUAL = "bg-tertiary-container/60 text-on-tertiary-container text-sm rounded-full backdrop-blur-xl border border-outline-variant/5 shadow-lg";
const STYLE_IMAGE_VIEWER_DESCRIPTION_VISUAL = "bg-secondary-container/60 text-on-secondary-container text-sm rounded-full backdrop-blur-xl border border-outline-variant/5 shadow-lg";
const STYLE_IMAGE_VIEWER_ICON_BUTTON_BASE = "p-2 rounded-full bg-tertiary-container/60 text-on-tertiary-container hover:bg-tertiary-container/75 backdrop-blur-xl border border-outline-variant/5 shadow-lg transition-all duration-300 ease-in-out ";
const STYLE_IMAGE_VIEWER_PLACEHOLDER_WRAPPER_VISUAL = "transparent animate-pulse";
const STYLE_IMAGE_VIEWER_PLACEHOLDER_BAR_CONTAINER_VISUAL = "bg-tertiary-container rounded-full";
const STYLE_IMAGE_VIEWER_PLACEHOLDER_BAR_VISUAL = "bg-on-tertiary-container";

// Types
export interface ImageObject {
    src: string;
    alt: string;
    description?: string;
}

interface ImageViewerProps {
    images: ImageObject[];
    startIndex?: number;
    className?: string;
}

interface ImageViewerCoreProps {
    images: ImageObject[];
    currentIndex: number;
    onIndexChange: (index: number) => void;
    onClose?: () => void;
    isFullscreen?: boolean;
    onClick?: () => void;
}

interface LoadedImageProps {
    src: string;
    alt: string;
}

interface IconButtonProps {
    children: React.ReactNode;
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

// Helpers
const IconButton = ({ children, className = '', ...props }: IconButtonProps) => (
    <button className={`${STYLE_IMAGE_VIEWER_ICON_BUTTON_BASE} ${className}`} {...props}>
        {children}
    </button>
);

export const ImageLoadingPlaceholder = () => (
    <div className={`absolute inset-0 flex items-center justify-center ${STYLE_IMAGE_VIEWER_PLACEHOLDER_WRAPPER_VISUAL}`}>
        <div className={`w-24 h-1 overflow-hidden ${STYLE_IMAGE_VIEWER_PLACEHOLDER_BAR_CONTAINER_VISUAL}`}>
            <div className={`w-1/3 h-full animate-[shimmer_1.5s_infinite] ${STYLE_IMAGE_VIEWER_PLACEHOLDER_BAR_VISUAL}`}></div>
        </div>
        <style>{`
            @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }
        `}</style>
    </div>
);

const LoadedImage = ({ src, alt }: LoadedImageProps) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    return (
        <div className="relative w-full h-full">
            {!isLoaded && !hasError && <ImageLoadingPlaceholder />}
            {hasError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-on-surface-variant/70 gap-2">
                    <MdErrorOutline className="w-8 h-8" />
                    <p className="text-sm">Could not load image</p>
                </div>
            )}
            <Image
                src={src}
                alt={alt}
                fill
                className={`object-contain transition-opacity duration-500 ${isLoaded && !hasError ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setIsLoaded(true)}
                onError={() => setHasError(true)}
            />
        </div>
    );
};

// Component
const ImageViewerCore = ({ images, currentIndex, onIndexChange, onClose, isFullscreen = false, onClick }: ImageViewerCoreProps) => {
    const [offset, setOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState(0);
    const [bounce, setBounce] = useState<null | 'left' | 'right'>(null);
    const dragThreshold = 50;

    useEffect(() => {
        if (images.length <= 1) return;
        const nextIndex = (currentIndex + 1) % images.length;
        const prevIndex = (currentIndex - 1 + images.length) % images.length;
        // Preload next and previous images
        const nextImg = new window.Image();
        nextImg.src = images[nextIndex].src;
        const prevImg = new window.Image();
        prevImg.src = images[prevIndex].src;
    }, [currentIndex, images]);

    // Navigation Logic
    const navigatePrev = useCallback(() => {
        if (images.length <= 1) {
            triggerBounce('right');
            return;
        }
        onIndexChange((currentIndex - 1 + images.length) % images.length);
    }, [currentIndex, images.length, onIndexChange]);

    const navigateNext = useCallback(() => {
        if (images.length <= 1) {
            triggerBounce('left');
            return;
        }
        onIndexChange((currentIndex + 1) % images.length);
    }, [currentIndex, images.length, onIndexChange]);

    // Event Handlers
    const handlePrevClick = useCallback((e: React.MouseEvent | KeyboardEvent) => {
        e.stopPropagation();
        navigatePrev();
    }, [navigatePrev]);

    const handleNextClick = useCallback((e: React.MouseEvent | KeyboardEvent) => {
        e.stopPropagation();
        navigateNext();
    }, [navigateNext]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') handleNextClick(e);
            else if (e.key === 'ArrowLeft') handlePrevClick(e);
            else if (e.key === 'Escape' && onClose) onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleNextClick, handlePrevClick, onClose]);

    const triggerBounce = (direction: 'left' | 'right') => {
        setBounce(direction);
        setTimeout(() => setBounce(null), 300);
    };

    const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDragging(true);
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        setDragStart(clientX);
        e.preventDefault();
    };

    const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDragging) return;
        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        setOffset(clientX - dragStart);
    };

    const handleDragEnd = () => {
        if (!isDragging) return;
        setIsDragging(false);
        const dragDistance = offset;
        setOffset(0);

        if (dragDistance > dragThreshold) navigatePrev();
        else if (dragDistance < -dragThreshold) navigateNext();
        else if (onClick && Math.abs(dragDistance) < 10) onClick();
    };

    const containerStyle: React.CSSProperties = {
        transform: `translateX(calc(-${currentIndex * 100}% + ${offset}px))`,
        transition: isDragging ? 'none' : 'transform 0.3s ease-in-out',
    };

    let bounceClass = '';
    if (bounce === 'left') bounceClass = 'animate-[bounce-left_0.3s_ease-in-out]';
    if (bounce === 'right') bounceClass = 'animate-[bounce-right_0.3s_ease-in-out]';

    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center select-none">
            <div
                className={`w-full h-full overflow-hidden ${isFullscreen ? 'cursor-grab active:cursor-grabbing' : ''}`}
                onMouseDown={handleDragStart}
                onMouseMove={handleDragMove}
                onMouseUp={handleDragEnd}
                onMouseLeave={handleDragEnd}
                onTouchStart={handleDragStart}
                onTouchMove={handleDragMove}
                onTouchEnd={handleDragEnd}
            >
                <div className={`flex w-full h-full ${bounceClass}`} style={containerStyle}>
                    {images.map(({src, alt}, index) => (
                        <div key={index} className="flex-shrink-0 w-full h-full flex items-center justify-center p-4">
                            <LoadedImage src={src} alt={alt} />
                        </div>
                    ))}
                </div>
            </div>

            {images.length > 1 && (
                <>
                    <div className={`absolute top-1/2 -translate-y-1/2 ${!isFullscreen ? 'left-2 opacity-0 group-hover:opacity-100 transition-opacity' : 'left-4 md:left-8'}`}>
                        <IconButton onClick={handlePrevClick}>
                            <MdChevronLeft className={!isFullscreen ? 'w-6 h-6' : 'w-6 h-6 md:w-8 md:h-8'} />
                        </IconButton>
                    </div>
                    <div className={`absolute top-1/2 -translate-y-1/2 ${!isFullscreen ? 'right-2 opacity-0 group-hover:opacity-100 transition-opacity' : 'right-4 md:right-8'}`}>
                        <IconButton onClick={handleNextClick}>
                            <MdChevronRight className={!isFullscreen ? 'w-6 h-6' : 'w-6 h-6 md:w-8 md:h-8'} />

                        </IconButton>
                    </div>
                </>
            )}

            {isFullscreen && onClose && (
                <div className="absolute top-4 right-4 md:top-6 md:right-8">
                    <IconButton onClick={onClose}><MdClose className="w-6 h-6 md:w-8 md:h-8" /></IconButton>
                </div>
            )}

            {images[currentIndex]?.description && (
                <div className={`absolute bottom-16 left-4 right-4 text-center pointer-events-none transition-opacity duration-300 ${isDragging ? 'opacity-0' : (isFullscreen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100')}`}>
                    <p className={`inline-block max-w-full truncate px-4 py-2 ${STYLE_IMAGE_VIEWER_DESCRIPTION_VISUAL}`}>
                        {images[currentIndex].description}
                    </p>
                </div>
            )}

            {images.length > 1 && (
                <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 ${STYLE_IMAGE_VIEWER_COUNTER_VISUAL}`}>
                    {currentIndex + 1} / {images.length}
                </div>
            )}
        </div>
    );
};

// Main component
export function ImageViewer({ images, startIndex = 0, className = "" }: ImageViewerProps) {
    const [currentIndex, setCurrentIndex] = useState(startIndex);
    const [fullscreen, setFullscreen] = useState(false);

    const handleOpenFullscreen = () => setFullscreen(true);
    const handleCloseFullscreen = () => setFullscreen(false);

    return (
        <div className={`relative w-full flex flex-col gap-2 ${className}`}>
            <div className={`relative w-full h-auto aspect-[4/3] overflow-hidden group ${STYLE_IMAGE_VIEWER_MAIN_CONTAINER_VISUAL}`}>
                <ImageViewerCore
                    images={images}
                    currentIndex={currentIndex}
                    onIndexChange={setCurrentIndex}
                    onClick={handleOpenFullscreen}
                    isFullscreen={false}
                />
            </div>

            {fullscreen && (
                <div className={`fixed inset-0 z-50 animate-[fade-in_0.3s_ease-out] ${STYLE_IMAGE_VIEWER_FULLSCREEN_OVERLAY_VISUAL}`}>
                    <ImageViewerCore
                        images={images}
                        currentIndex={currentIndex}
                        onIndexChange={setCurrentIndex}
                        onClose={handleCloseFullscreen}
                        isFullscreen={true}
                    />
                </div>
            )}

            <style>{`
                @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
                @keyframes bounce-left { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-20px); } }
                @keyframes bounce-right { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(20px); } }
            `}</style>
        </div>
    );
}
