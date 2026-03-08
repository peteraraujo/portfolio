'use client';

import React, {useMemo, memo} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';

// Styles
const STYLE_BC_WRAPPER = 'inline-flex items-center text-sm p-2 rounded-lg select-none';
const STYLE_BC_ITEM_ACTIVE = 'bg-secondary/10 text-on-surface pointer-events-none';
const STYLE_BC_ITEM_INACTIVE = 'text-on-surface/70 hover:bg-surface-variant/5 hover:text-on-surface transition-colors';
const STYLE_BC_ITEM_BASE = 'px-3 py-1 rounded-md';
const STYLE_BC_SEPARATOR = 'mx-2 text-outline/90';
const STYLE_BC_ELLIPSIS = 'px-3 py-1 text-outline';

// Types
interface BreadcrumbItem {
    label: string;
    href: string;
    isEllipsis?: boolean;
}

// Helper function to format label
const formatLabel = (part: string): string => {
    const label = part.charAt(0).toUpperCase() + part.slice(1);
    return label.length > 20 ? `${label.substring(0, 20)}...` : label;
};

const Breadcrumbs = memo(() => {
    const pathname = usePathname();

    const crumbs = useMemo<BreadcrumbItem[]>(() => {
        if (!pathname) return [];

        const pathParts = pathname.split('/').filter(Boolean);
        const breadcrumbs: BreadcrumbItem[] = [{label: 'Home', href: '/'}];

        let currentPath = '';
        pathParts.forEach((part) => {
            currentPath += `/${part}`;
            breadcrumbs.push({
                label: formatLabel(part),
                href: currentPath,
            });
        });

        return breadcrumbs;
    }, [pathname]);

    const displayedCrumbs = useMemo<BreadcrumbItem[]>(() => {
        if (crumbs.length <= 4) {
            return crumbs;
        }
        // Show first, ellipsis, and last two
        return [
            crumbs[0],
            {label: '...', href: '#', isEllipsis: true},
            ...crumbs.slice(-2),
        ];
    }, [crumbs]);

    if (crumbs.length <= 1) return null; // Don't show if only Home

    return (
        <nav aria-label="Breadcrumb">
            <ol className={STYLE_BC_WRAPPER}>
                {displayedCrumbs.map((crumb, index) => {
                    const isLast = index === displayedCrumbs.length - 1;
                    const isEllipsis = crumb.isEllipsis;

                    if (isEllipsis) {
                        return (
                            <li key={`ellipsis-${index}`} className="flex items-center" aria-hidden="true">
                                <span className={STYLE_BC_SEPARATOR}>/</span>
                                <span className={STYLE_BC_ELLIPSIS}>...</span>
                            </li>
                        );
                    }

                    return (
                        <li key={crumb.href} className="flex items-center">
                            {index > 0 && (
                                <span className={STYLE_BC_SEPARATOR} aria-hidden="true">/</span>
                            )}
                            <Link
                                href={crumb.href}
                                className={`${STYLE_BC_ITEM_BASE} ${isLast ? STYLE_BC_ITEM_ACTIVE : STYLE_BC_ITEM_INACTIVE}`}
                                aria-current={isLast ? 'page' : undefined}
                            >
                                {crumb.label}
                            </Link>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
});

Breadcrumbs.displayName = 'Breadcrumbs';

export default Breadcrumbs;
