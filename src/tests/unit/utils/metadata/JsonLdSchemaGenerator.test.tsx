import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import { JsonLd, SITE_PERSON, Schema, WebSiteSchema } from '@/utils/metadata/JsonLdSchemaGenerator';
import { SITE_BASE_URL } from '@/utils/consts/Consts';

/**
 * Test suite for JsonLdSchemaGenerator
 */
describe('JsonLdSchemaGenerator', () => {

    // Test SITE_PERSON constant
    describe('SITE_PERSON', () => {
        it('should have correct properties', () => {
            expect(SITE_PERSON['@type']).toBe('Person');
            expect(SITE_PERSON.name).toBe('Peter Araujo');
            expect(SITE_PERSON.url).toBe(SITE_BASE_URL);
            expect(SITE_PERSON.jobTitle).toBe('Software Engineer');
            expect(SITE_PERSON.image).toContain('peter_araujo_profile_image.jpg');
            expect(Array.isArray(SITE_PERSON.knowsAbout)).toBe(true);
            expect(Array.isArray(SITE_PERSON.sameAs)).toBe(true);
        });
    });

    // Test JsonLd Component
    describe('JsonLd Component', () => {
        it('should render a script tag with type application/ld+json', () => {
            const mockSchema: WebSiteSchema = {
                '@type': 'WebSite',
                url: 'https://example.com',
                name: 'Example Site',
                description: 'An example website',
                publisher: SITE_PERSON,
            };

            const { container } = render(<JsonLd schema={mockSchema} />);
            const scriptTag = container.querySelector('script');

            expect(scriptTag).toBeInTheDocument();
            expect(scriptTag).toHaveAttribute('type', 'application/ld+json');
        });

        it('should contain the correct JSON-LD content', () => {
            const mockSchema: WebSiteSchema = {
                '@type': 'WebSite',
                url: 'https://example.com',
                name: 'Example Site',
                description: 'An example website',
                publisher: SITE_PERSON,
            };

            const { container } = render(<JsonLd schema={mockSchema} />);
            const scriptTag = container.querySelector('script');
            
            if (!scriptTag) {
                throw new Error('Script tag not found');
            }

            const jsonContent = JSON.parse(scriptTag.innerHTML);

            expect(jsonContent['@context']).toBe('https://schema.org');
            expect(jsonContent['@type']).toBe('WebSite');
            expect(jsonContent.name).toBe('Example Site');
            expect(jsonContent.url).toBe('https://example.com');
            expect(jsonContent.description).toBe('An example website');
            expect(jsonContent.publisher).toEqual(expect.objectContaining({
                '@type': 'Person',
                name: 'Peter Araujo'
            }));
        });

        it('should handle different schema types', () => {
            const mockPersonSchema: Schema = {
                ...SITE_PERSON,
                '@type': 'Person'
            };

            const { container } = render(<JsonLd schema={mockPersonSchema} />);
            const scriptTag = container.querySelector('script');
            
            if (!scriptTag) {
                throw new Error('Script tag not found');
            }

            const jsonContent = JSON.parse(scriptTag.innerHTML);
            expect(jsonContent['@type']).toBe('Person');
            expect(jsonContent.name).toBe('Peter Araujo');
        });
    });
});
