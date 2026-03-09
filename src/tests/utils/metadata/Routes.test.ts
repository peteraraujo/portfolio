import defaultPageLinks, {
    HomeRoute,
    ProjectsRoute,
    AboutRoute,
    ContactRoute,
    Route,
} from '@/utils/metadata/Routes';

/**
 * Test suite for Routes
 */
describe('Routes', () => {

    // Test individual route objects
    const routes: { [key: string]: Route } = {
        Home: HomeRoute,
        Projects: ProjectsRoute,
        About: AboutRoute,
        Contact: ContactRoute,
    };

    Object.entries(routes).forEach(([name, route]) => {
        describe(`${name}Route`, () => {
            it('should have a non-empty name property', () => {
                expect(route.name).toBe(name);
                expect(typeof route.name).toBe('string');
                expect(route.name.length).toBeGreaterThan(0);
            });

            it('should have a valid path property that starts with "/"', () => {
                expect(typeof route.path).toBe('string');
                expect(route.path.startsWith('/')).toBe(true);
            });
        });
    });

    // Test the default export
    describe('defaultPageLinks', () => {
        it('should be an array of Route objects', () => {
            expect(Array.isArray(defaultPageLinks)).toBe(true);
            expect(defaultPageLinks.length).toBeGreaterThan(0);
        });

        it('should contain all the exported routes', () => {
            const expectedRoutes = [HomeRoute, ProjectsRoute, AboutRoute, ContactRoute];
            expect(defaultPageLinks).toEqual(expect.arrayContaining(expectedRoutes));
            expect(defaultPageLinks.length).toBe(expectedRoutes.length);
        });

        it('should not contain any duplicate routes', () => {
            const paths = defaultPageLinks.map(route => route.path);
            const uniquePaths = new Set(paths);
            expect(uniquePaths.size).toBe(defaultPageLinks.length);
        });
    });
});
