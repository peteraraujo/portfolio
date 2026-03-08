export interface Route {
    name: string;
    path: string;
}

export const HomeRoute: Route = {
    name: "Home",
    path: "/"
};

export const ProjectsRoute: Route = {
    name: "Projects",
    path: "/projects"
};
export const AboutRoute: Route = {
    name: "About",
    path: "/about"
};
export const ContactRoute: Route = {
    name: "Contact",
    path: "/contact"
};

const defaultPageLinks: Route[] = [
    HomeRoute,
    ProjectsRoute,
    AboutRoute,
    ContactRoute,
];

export default defaultPageLinks;
