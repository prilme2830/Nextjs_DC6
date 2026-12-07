import { notFound } from "next/navigation";
import {getProject, projects} from "@/lib/projects";
import Link from "next/link";
import FavoriteButton from "./favoriteButton";

export const instant = false;

export function generateStaticParams() {
   return projects.map((project)=>({slug: project.slug}));
}

export default async function ProjectPage({
    params,
}:PageProps<"/projects/[slug]">){
    const {slug} = await params;

    await new Promise((resolve) => setTimeout(resolve, 2000));
    if(slug === "broken"){
        throw new Error("This project failed to load. Please try again later.");
    }

     const project = getProject(slug);

     if(!project){
        notFound();
     }

    return(
        <main className="p-8">
            <h1 className="text-2xl font-bold">{project?.name}</h1>
            <p>{project?.description}</p>
            <FavoriteButton />
            <Link href="/projects" className="text-blue-500 hover:underline">
                Back to Projects
            </Link>
        </main>
    );
}