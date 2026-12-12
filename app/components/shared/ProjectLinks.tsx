import Link from 'next/link';
import Image from 'next/image';

import { ExternalLink, StickyNote } from 'lucide-react';

interface ProjectLinksProps {
  project: Project;
}

export default function ProjectLinks({ project }: ProjectLinksProps) {
  return (
    <div className="relative z-10 flex items-center flex-wrap gap-x-5 gap-y-3">
      <Link
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 py-1.5 -my-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
      >
        <ExternalLink className="w-4 h-4"/>
        Visit Site
        <span className="sr-only">{` of ${project.name} (opens in a new tab)`}</span>
      </Link>
      <Link
        href={`/projects/${project.id}`}
        className="inline-flex items-center gap-2 py-1.5 -my-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <StickyNote className="w-4 h-4"/>
        Details
        <span className="sr-only">{` about ${project.name}`}</span>
      </Link>
      <Link
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 py-1.5 -my-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <Image src="/images/home/github.svg" alt="" width={20} height={20} className="dark:invert"/>
        Source Code
        <span className="sr-only">{` for ${project.name} (opens in a new tab)`}</span>
      </Link>
    </div>
  );
}
