import Link from "next/link";
import Image from "next/image";

interface SourceLinkProps {
  href?: string;
  projectName: string;
}

export default function SourceLink({ href, projectName }: SourceLinkProps) {

  if (!href) return null;

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md h-11 px-4 text-sm font-medium border border-border text-foreground bg-transparent hover:bg-muted transition-colors"
    >
      <Image src="/images/home/github.svg" alt="" width={20} height={20} className="dark:invert"/>
      Source Code
      <span className="sr-only">{` for ${projectName} (opens in a new tab)`}</span>
    </Link>
  );
}
