interface ProjectTechListProps {
  technologies: string[];
}

export default function ProjectTechList({ technologies }: ProjectTechListProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {technologies.map((tech) => (
        <li
          key={tech}
          className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}
