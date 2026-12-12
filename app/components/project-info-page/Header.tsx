import DemoLink from "./DemoLink";
import SourceLink from "./SourceLink";
import ProjectTechList from "../shared/ProjectTechList";

import { parseTextToJSX } from "../../lib/parseTextToJSX";

interface HeaderProps {
  project: Project;
}

export default function Header({ project }: HeaderProps) {
  return (
    <header className="mb-12 md:mb-14">
      {/* Title & Description */}
      <h1 className="case-rise text-4xl md:text-5xl font-bold text-foreground text-balance mb-5">{project.name}</h1>
      <p style={{ "--delay": "70ms" } as React.CSSProperties} className="case-rise max-w-3xl text-lg md:text-xl text-muted-foreground text-pretty">{project.description}</p>

      {project.highlight && (
        <p style={{ "--delay": "140ms" } as React.CSSProperties} className="case-rise mt-4 text-base md:text-lg font-semibold text-primary text-pretty">{project.highlight}</p>
      )}

      {/* Meta */}
      {project.meta && project.meta.length > 0 && (
        <dl style={{ "--delay": "200ms" } as React.CSSProperties} className="case-rise mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {project.meta.map((item) => (
            <div key={item.label} className="flex gap-2">
              <dt className="text-muted-foreground">{item.label}</dt>
              <dd className="font-medium text-foreground text-pretty">{parseTextToJSX(item.value)}</dd>
            </div>
          ))}
        </dl>
      )}

      <div style={{ "--delay": "250ms" } as React.CSSProperties} className="case-rise mt-6">
        <ProjectTechList technologies={project.technologies}/>
      </div>

      {/* Links */}
      <div style={{ "--delay": "300ms" } as React.CSSProperties} className="case-rise mt-8 flex items-center flex-wrap gap-3">
        <DemoLink href={project.liveUrl} projectName={project.name}/>
        <SourceLink href={project.repoUrl} projectName={project.name}/>
      </div>
    </header>
  );
}
