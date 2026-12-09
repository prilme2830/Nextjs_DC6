
import { projects } from "@/lib/projects";
import ProjectSearch from "./projectSearch";

export const metadata = {
    title: "Projects | April Mae"
};

export default function ProjectPage() {
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-6">
                My Projects
            </h1>

            <ProjectSearch projects={projects} />
        </main>
    );
}
