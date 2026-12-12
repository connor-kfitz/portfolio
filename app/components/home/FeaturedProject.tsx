import Link from 'next/link';
import Image from 'next/image';

import ProjectLinks from '../shared/ProjectLinks';
import ScrollReveal from '../shared/ScrollReveal';
import ProjectTechList from '../shared/ProjectTechList';

interface FeaturedProjectProps {
  project: Project;
  reversed?: boolean;
}

export default function FeaturedProject({ project, reversed = false }: FeaturedProjectProps) {

  const coverImage = project.images[0];
  const detailsHref = `/projects/${project.id}`;

  return (
    <ScrollReveal className="group grid lg:grid-cols-2 items-start gap-8 lg:gap-16">

      {/* Screenshot */}
      {coverImage && (
        <Link
          href={detailsHref}
          tabIndex={-1}
          aria-hidden="true"
          className={`reveal-media relative block aspect-[16/10] rounded-2xl overflow-hidden border border-border bg-muted shadow-[var(--shadow-card)] group-hover:shadow-[var(--shadow-card-hover)] ${reversed ? 'lg:order-2 [--reveal-x:48px]' : ''}`}
        >
          <Image
            src={coverImage.src}
            alt=""
            fill
            sizes="(min-width: 1152px) 520px, (min-width: 1024px) 45vw, 100vw"
            className="object-cover object-top"
          />
        </Link>
      )}

      {/* Details */}
      <div className="reveal-text max-w-xl">
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-balance lg:-mt-1.5">
          <Link href={detailsHref} className="hover:text-primary transition-colors">
            {project.name}
          </Link>
        </h3>
        <p className="text-lg text-muted-foreground mb-5 text-pretty">
          {project.description}
        </p>

        {project.highlight && (
          <p className="text-base font-semibold text-primary mb-6">
            {project.highlight}
          </p>
        )}

        <div className="mb-8">
          <ProjectTechList technologies={project.technologies}/>
        </div>

        <ProjectLinks project={project}/>
      </div>
    </ScrollReveal>
  );
}
