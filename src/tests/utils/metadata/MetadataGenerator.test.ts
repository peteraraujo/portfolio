import generateMetadata from '@/utils/metadata/MetadataGenerator';
import { SITE_BASE_URL, SITE_NAME, SOCIAL_X_USER } from '@/utils/consts/Consts';

/**
 * Test suite for generateMetadata
 */
describe('generateMetadata', () => {

    const defaultProps = {
        title: 'Test Page',
        description: 'This is a test page description.',
        canonicalPath: '/test-page',
    };

    // Test 1: Basic Metadata Generation
    it('should generate metadata with default values', () => {
        const metadata = generateMetadata(defaultProps);
        const canonicalUrl = SITE_BASE_URL + defaultProps.canonicalPath;

        // Basic metadata
        expect(metadata.title).toEqual({
            default: `${defaultProps.title} | ${SITE_NAME}`,
            template: `%s | ${SITE_NAME}`,
        });
        expect(metadata.description).toBe(defaultProps.description);
        expect(metadata.metadataBase).toEqual(new URL(SITE_BASE_URL));

        // Alternates
        expect(metadata.alternates?.canonical).toBe(canonicalUrl);

        // Open Graph
        expect(metadata.openGraph?.title).toBe(defaultProps.title);
        expect(metadata.openGraph?.description).toBe(defaultProps.description);
        expect(metadata.openGraph?.url).toBe(canonicalUrl);
        expect(metadata.openGraph?.siteName).toBe(SITE_NAME);
        expect(metadata.openGraph?.images).toEqual([
            { url: '/images/peter_araujo_profile_image.jpg', width: 1200, height: 630, alt: 'Peter Araujo' }
        ]);

        // Twitter
        expect(metadata.twitter?.site).toBe(SOCIAL_X_USER);
        expect(metadata.twitter?.creator).toBe(SOCIAL_X_USER);
        expect(metadata.twitter?.title).toBe(defaultProps.title);
        expect(metadata.twitter?.description).toBe(defaultProps.description);
        expect(metadata.twitter?.images).toBe('/images/peter_araujo_profile_image.jpg');
    });

    // Test 2: Custom Keywords
    it('should combine base keywords with provided keywords', () => {
        const props = { ...defaultProps, keywords: ['custom', 'test'] };
        const metadata = generateMetadata(props);
        const keywords = metadata.keywords as string;

        expect(keywords).toContain('Peter Araujo');
        expect(keywords).toContain('custom');
        expect(keywords).toContain('test');
    });

    // Test 3: Custom Open Graph Image
    it('should use the provided Open Graph image', () => {
        const ogImageUrl = '/images/custom-og-image.jpg';
        const props = { ...defaultProps, ogImage: ogImageUrl };
        const metadata = generateMetadata(props);

        // Open Graph
        expect(metadata.openGraph?.images).toEqual([
            { url: ogImageUrl, width: 1200, height: 630, alt: `${props.title} image` }
        ]);

        // Twitter
        expect(metadata.twitter?.images).toBe(ogImageUrl);
    });

    // Test 4: Root Path
    it('should handle the root canonical path correctly', () => {
        const props = { ...defaultProps, canonicalPath: '/' };
        const metadata = generateMetadata(props);
        const canonicalUrl = SITE_BASE_URL + '/';

        expect(metadata.alternates?.canonical).toBe(canonicalUrl);
        expect(metadata.openGraph?.url).toBe(canonicalUrl);
    });

    // Test 5: Robots meta tags
    it('should include correct robot meta tags', () => {
        const metadata = generateMetadata(defaultProps);
        expect(metadata.robots).toBeDefined();
    });
});
