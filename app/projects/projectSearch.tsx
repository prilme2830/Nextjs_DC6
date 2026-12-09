
"use client";

import { useState } from "react";
import Link from "next/link";
import { Project } from "@/lib/projects";

type ProjectSearchProps = {
    projects: Project[];
};

export default function ProjectSearch({ projects }: ProjectSearchProps) {
    const [search, setSearch] = useState("");

    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full max-w-md border border-gray-300 rounded-md p-3 mb-6 text-black"
            />

            {filteredProjects.length > 0 ? (
                <ul>
                    {filteredProjects.map((project) => (
                        <li key={project.slug} className="mb-4">
                            <Link
                                href={`/projects/${project.slug}`}
                                className="text-blue-600 hover:underline font-semibold"
                            >
                                {project.name}
                            </Link>

                            <p>{project.description}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-500">
                    No projects found.
                </p>
            )}
        </div>
    );
}
