"use client";

import React, { useState, useMemo, memo } from "react";
import { STYLE_SURFACE } from "@/utils/styles/GlobalStyles";
import GlowContainer from "@/components/containers/GlowContainer";

// Styles
const STYLE_BTN_TRANSITION = "transition-all duration-300 ease-in-out hover:bg-primary/15 active:scale-[0.98]";
const STYLE_BG_ON_HOVER = "transition-all duration-300 ease-in-out hover:bg-primary/15";

const STYLE_TAB_LIST = "flex flex-wrap gap-2 sm:gap-3";

const STYLE_TAB_BASE = "px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl font-semibold select-none text-sm sm:text-base";

const STYLE_TAB_ACTIVE = "bg-primary/20 text-on-background shadow-md";

const STYLE_TAB_INACTIVE = "text-on-background/70";

const STYLE_CONTENT = "transition-opacity overflow-auto duration-300 ease-in-out opacity-100 animate-fade-in text-sm sm:text-base [scrollbar-width:thin]";

// Types
export interface TabbedCardData {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface TabbedCardProps {
  data: TabbedCardData[];
  className?: string;
}

// Component
export const TabbedCard = memo(({ data, className = "" }: TabbedCardProps) => {
  const [active, setActive] = useState<string | undefined>(data[0]?.id);

  const activeContent = useMemo(() => {
    return data.find((tab) => tab.id === active)?.content;
  }, [data, active]);

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <GlowContainer
      contentClassName={`flex flex-col gap-6 ${className}`}
      className={`${STYLE_SURFACE} p-4 rounded-2xl flex-1`}
    >
      <div className={STYLE_TAB_LIST} role="tablist">
        {data.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={`
                ${STYLE_TAB_BASE}
                ${STYLE_BTN_TRANSITION}
                ${isActive ? STYLE_TAB_ACTIVE : `${STYLE_TAB_INACTIVE} ${STYLE_BG_ON_HOVER}`}
              `.trim()}
            >
              {tab.title}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div
        key={active}
        id={`panel-${active}`}
        role="tabpanel"
        aria-labelledby={`tab-${active}`}
        className={STYLE_CONTENT}
      >
        {activeContent}
      </div>
    </GlowContainer>
  );
});

TabbedCard.displayName = "TabbedCard";
