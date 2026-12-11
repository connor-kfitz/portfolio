interface ProjectTechListProps {
  technologies: string[];
}

export default function ProjectTechList({ technologies }: ProjectTechListProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <li
          key={tech}
          className="inline-flex items-center h-7 px-3 rounded-full bg-card border border-border text-xs font-medium text-card-foreground shadow-chip"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}
