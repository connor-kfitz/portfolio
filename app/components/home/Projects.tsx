import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import FeaturedProject from './FeaturedProject';

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {

  const featuredProjects = projects.filter((project) => project.featured);
  const hasMoreProjects = featuredProjects.length < projects.length;

  return (
    <section id="projects" className="bg-background">
      <div className="section-container">

        {/* Title */}
        <div className="max-w-2xl mb-12 md:mb-20">
          <h2 className="section-title text-foreground">Featured Projects</h2>
          <p className="section-subtitle mb-0">
            A selection of recent projects. Click on the links to view live demos or explore the source code.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="flex flex-col gap-20 md:gap-28">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.id} project={project} reversed={index % 2 === 1}/>
          ))}
        </div>

        {/* View All CTA */}
        {hasMoreProjects && (
          <div className="flex mt-16">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View All Projects
              <ArrowRight className="w-3.5 h-3.5"/>
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}
