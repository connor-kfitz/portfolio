import Link from "next/link";
import Image from "next/image";

import { ArrowRight } from "lucide-react";

interface NextProjectProps {
  project?: Project;
}

export default function NextProject({ project }: NextProjectProps) {

  const cover = project?.images[0];

  return (
    <nav aria-label="Keep exploring" className="border-t border-border pt-12 md:pt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-16">

      {/* Next Project */}
      {project && (
        <Link href={`/projects/${project.id}`} className="group grid gap-6 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] sm:items-center">
          {cover && (
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-border bg-muted shadow-[var(--shadow-card)] transition-shadow duration-300 group-hover:shadow-[var(--shadow-card-hover)]">
              <Image src={cover.src} alt="" fill sizes="(min-width: 640px) 256px, 100vw" className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"/>
            </div>
          )}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
              <span className="text-muted-foreground font-semibold">Next: </span>
              <span>{project.name}</span>
            </h2>
            {project.highlight && (
              <p className="mt-2 text-base font-semibold text-primary text-pretty">{project.highlight}</p>
            )}
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
              Read the case study
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true"/>
            </span>
          </div>
        </Link>
      )}

      {/* Contact */}
      <div className="lg:border-l lg:border-border lg:pl-16">
        <h2 className="text-lg font-semibold text-foreground">Let&apos;s Work Together</h2>
        <p className="mt-2 text-muted-foreground text-pretty">For inquiries or collaborations, feel free to send a message. I usually reply within a day or two.</p>
        <Link
          href="/#contact"
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-4 text-sm font-medium transition-colors"
        >
          Send a message
          <ArrowRight className="w-4 h-4" aria-hidden="true"/>
        </Link>
      </div>
    </nav>
  );
}
