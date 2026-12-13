export interface Project {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  technologies: string[];
  features: string[];
  improvements: string[];
  liveUrl: string;
  githubUrl: string;
}
