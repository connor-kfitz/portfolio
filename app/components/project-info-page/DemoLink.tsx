import Link from "next/link";

import { ExternalLink } from "lucide-react";

interface DemoLinkProps {
  href?: string;
  projectName: string;
}

export default function DemoLink({ href, projectName }: DemoLinkProps) {

  if (!href) return null;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-4 text-sm font-medium transition-colors"
    >
      <ExternalLink className="w-4 h-4" aria-hidden="true"/>
      Visit Site
      <span className="sr-only">{` of ${projectName} (opens in a new tab)`}</span>
    </Link>
  );
}
