import { SITE_URL } from "@/shared/site";
import PROJECTS_DATA from "@/sections/projectsData";

export default function sitemap() {
  const now = new Date();
  const page = (path, priority, changeFrequency = "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/projects", 0.9, "weekly"),
    ...PROJECTS_DATA.map((p) => page(`/projects/${p.id}`, 0.7)),
    page("/research", 0.7),
    page("/reading", 0.6),
    page("/contact", 0.6),
  ];
}
