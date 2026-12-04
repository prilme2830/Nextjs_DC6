export type Project = {
    slug: string;
    name: string;
    description: string;
}

export const projects: Project[] = [
    { slug: "portfolio", name: "Portfolio", description: "A personal portfolio website" },
    { slug: "restaurant-management-system", name: "Restaurant Management System", description: "A system for managing restaurant operations" },
    { slug: "busgo", name: "BusGo", description: "A bus tracking and scheduling application" }
];

export function getProject(slug: string){
    return projects.find((p) => p.slug === slug);
}