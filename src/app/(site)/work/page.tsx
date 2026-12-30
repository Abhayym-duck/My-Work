import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getAllProjects } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/sections/ProjectCard";

export const metadata: Metadata = buildMetadata({
  title: "Work — Selected Case Studies",
  description:
    "A collection of product and UI/UX design case studies covering research, process, and outcomes.",
  path: "/work",
});

export default function WorkPage() {
  const projects = getAllProjects();
  const banners = [
    { src: "/images/projects/automation-suite/thumbnail.png", alt: "Growve CRM courier partner dashboard displayed on a desktop monitor" },
    { src: "/images/projects/Atlantic thumbnail.png", alt: "Atlantic Basket e-commerce website displayed on a desktop monitor" },
    { src: "/images/projects/redfox-courier/redfox thumbnail.png", alt: "RedFox Courier shipping website displayed on a desktop monitor" },
    { src: "/images/projects/banners/growve-design-system.png", alt: "Growve Design System guidelines" },
  ];

  return (
    <Section spacing="default" as="div" className="pt-16">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <div key={project.slug} className="h-full">
            <ProjectCard project={project} banner={banners[index]} />
          </div>
        ))}
      </div>
    </Section>
  );
}
