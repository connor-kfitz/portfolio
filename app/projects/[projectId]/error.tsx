"use client";

import Link from "next/link";

import { RotateCw } from "lucide-react";

interface ProjectErrorProps {
  reset: () => void;
}

export default function ProjectError({ reset }: ProjectErrorProps) {
  return (
    <main id="top" className="min-h-screen bg-background flex items-center">
      <div className="max-w-6xl w-full mx-auto px-6 py-32">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-4">This project didn&apos;t load</h1>
        <p className="max-w-xl text-lg text-muted-foreground text-pretty mb-8">
          Something went wrong while loading the case study. Try again, or browse the other projects in the meantime.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-4 text-sm font-medium transition-colors"
          >
            <RotateCw className="w-4 h-4" aria-hidden="true"/>
            Try Again
          </button>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-md h-11 px-4 text-sm font-medium border border-border text-foreground hover:bg-muted transition-colors"
          >
            See All Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
