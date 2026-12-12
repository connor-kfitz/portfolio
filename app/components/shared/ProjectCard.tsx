import Link from 'next/link';
import Image from 'next/image';

import ProjectLinks from './ProjectLinks';
import ProjectTechList from './ProjectTechList';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {

  const coverImage = project.images[0];

  return (
    <article className="group relative flex flex-col bg-card rounded-2xl card-hover border border-border overflow-hidden">

      {/* Screenshot */}
      {coverImage && (
        <div className="relative aspect-[16/10] border-b border-border bg-muted">
          <Image
            src={coverImage.src}
            alt={`${project.name} website screenshot`}
            fill
            sizes="(min-width: 1152px) 536px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-col flex-grow p-6 md:p-8">
        <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors">
          <Link href={`/projects/${project.id}`} className="after:absolute after:inset-0 after:rounded-2xl">
            {project.name}
          </Link>
        </h3>
        <p className="text-muted-foreground mb-4 flex-grow">
          {project.description}
        </p>

        {project.highlight && (
          <p className="text-sm font-medium text-primary mb-4">
            {project.highlight}
          </p>
        )}

        <div className="mb-6">
          <ProjectTechList technologies={project.technologies}/>
        </div>

        <ProjectLinks project={project}/>
      </div>
    </article>
  );
}
