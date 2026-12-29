import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { projectsPage } from "@/data/portfolio";

export const metadata: Metadata = {
  title: projectsPage.title,
  description: projectsPage.metaDescription,
};

export default function ProjectsPage() {
  return <ProjectExplorer />;
}
