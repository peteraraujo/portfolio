import React, { JSX, useState, memo, useCallback } from 'react';
import { MdErrorOutline } from 'react-icons/md';
import Image from 'next/image';

// Styles
const STYLE_CARD_GRADIENT = 'bg-gradient-to-t from-surface/40 via-surface/15 to-transparent ';
const STYLE_CARD_TITLE = 'text-on-surface';

// Types
export interface CardImage {
  path: string;
  alt: string;
}

export interface CardItem {
  id: string;
  title: string;
  image: CardImage;
}

interface OverlayCardProps {
  data: CardItem;
  onClick?: (id: string) => void;
}

// Component
export const OverlayCard = memo(({ data, onClick }: OverlayCardProps): JSX.Element => {
  const { id, title, image } = data;
  const [hasError, setHasError] = useState(false);

  const handleCardClick = useCallback(() => {
    if (onClick) {
      onClick(id.toString());
    }
  }, [onClick, id]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  }, [handleCardClick]);

  return (
    <div
      onClick={handleCardClick}
      className="group relative cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-80 bg-surface"
      tabIndex={0}
      role="button"
      aria-label={`View details for ${title}`}
      onKeyDown={handleKeyDown}
    >
      {hasError ? (
        <div className="w-full h-full flex flex-col items-center justify-center text-on-surface-variant/70 gap-2">
          <MdErrorOutline className="w-8 h-8" />
          <p className="text-sm">Image not available</p>
        </div>
      ) : (
        <Image
          src={image.path}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
          onError={() => setHasError(true)}
        />
      )}
      {/* Gradient Overlay */}
      <div className={`absolute inset-0 ${STYLE_CARD_GRADIENT}`} aria-hidden="true"></div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 p-6 w-full">
        <h3 className={`text-2xl font-bold transition-transform duration-300 ease-in-out group-hover:-translate-y-1 ${STYLE_CARD_TITLE}`}>
          {title}
        </h3>
      </div>
    </div>
  );
});

OverlayCard.displayName = 'OverlayCard';
