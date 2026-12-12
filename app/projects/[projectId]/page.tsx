import Header from "../../components/project-info-page/Header";
import Images from "../../components/project-info-page/Images";
import Overview from "../../components/project-info-page/Overview";
import Features from "../../components/project-info-page/Features";
import Challenges from "../../components/project-info-page/Challenges";
import Outcomes from "../../components/project-info-page/Outcomes";
import NextProject from "../../components/project-info-page/NextProject";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNextProject, getProject, getProjects } from "@/app/lib/projects";

type ProjectInfoPageProps = {
  params: Promise<{ projectId: string }>
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ projectId: project.id }));
}

export async function generateMetadata({ params }: ProjectInfoPageProps): Promise<Metadata> {
  const { projectId } = await params;
  const project = await getProject(projectId);
  if (!project) return { title: "Project Not Found · Connor Fitzsimmons" };

  const title = `${project.name} · Connor Fitzsimmons`;
  const cover = project.images[0];

  return {
    title,
    description: project.description,
    openGraph: {
      title,
      description: project.description,
      images: cover ? [{ url: cover.src, alt: cover.caption }] : undefined
    }
  }
}

export default async function ProjectInfoPage({ params }: ProjectInfoPageProps) {

  const { projectId } = await params;
  const project = await getProject(projectId);

  if (!project) notFound();

  const nextProject = await getNextProject(project.id);

  return (
    <main id="top" className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12 pt-28 md:pt-32">
        <Header project={project}/>
        <Images images={project.images} projectName={project.name}/>
        <Overview overview={project.overview}/>
        <Outcomes metrics={project.metrics} outcomes={project.outcomes}/>
        <Challenges challenges={project.challenges}/>
        <Features features={project.keyFeatures}/>
        <NextProject project={nextProject}/>
      </div>
    </main>
  );
}
