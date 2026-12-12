type ProjectImage = {
  src: string;
  caption: string;
}

type ProjectChallenge = {
  title: string;
  paragraphs: string[];
}

type ProjectMetric = {
  value: string;
  label: string;
}

type ProjectMeta = {
  label: string;
  value: string;
}

type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  meta?: ProjectMeta[];
  overview: string[];
  keyFeatures: string[];
  challenges?: ProjectChallenge[];
  metrics?: ProjectMetric[];
  outcomes?: string[];
  liveUrl: string;
  repoUrl: string;
  images: ProjectImage[];
  featured?: boolean;
  highlight?: string;
}

type ModalErrorState = {
  open: boolean;
  title: string;
  message: string;
}
