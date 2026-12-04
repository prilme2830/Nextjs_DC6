import { projects } from "@/lib/projects";
import Link from "next/link";


export const metadata = {
    title: "Projects | April Mae"
}

export default function ProjectPage(){
    return(
        <main className="p-8">
        <h1 className="text-2xl font-bold">Project</h1>
        <ul>
            {projects.map((p) => (
            <li key={p.slug} className="mb-4">
                <Link href={`/projects/${p.slug}`} className="text-white hover:underline">
                    {p.name}
                </Link>
                <p>{p.description}</p>
            </li>
            ))}
        </ul>
        </main>
    );
}