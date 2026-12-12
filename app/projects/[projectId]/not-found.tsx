import Link from "next/link";

import { ArrowRight } from "lucide-react";
import { getProjects } from "@/app/lib/projects";

export default async function NotFound() {

  const projects = await getProjects().catch(() => []);

  return (
    <main id="top" className="min-h-screen bg-background flex items-center">
      <div className="max-w-6xl w-full mx-auto px-6 py-32">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-4">Project Not Found</h1>
        <p className="max-w-xl text-lg text-muted-foreground text-pretty mb-10">
          The project you&apos;re looking for doesn&apos;t exist. Here&apos;s what I have:
        </p>

        {projects.length > 0 && (
          <ul className="max-w-xl border-t border-border mb-10">
            {projects.map((project) => (
              <li key={project.id} className="border-b border-border">
                <Link
                  href={`/projects/${project.id}`}
                  className="group flex items-center justify-between gap-4 py-4 text-lg font-semibold text-foreground hover:text-primary transition-colors"
                >
                  {project.name}
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true"/>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <Link href="/projects" className="text-sm font-medium text-primary hover:underline underline-offset-4">
          See All Projects
        </Link>
      </div>
    </main>
  );
}
