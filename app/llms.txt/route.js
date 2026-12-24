import PROJECTS_DATA from "@/sections/projectsData";
import { SITE_URL } from "@/shared/site";
import { FAQ_ITEMS } from "@/shared/siteData";

export const dynamic = "force-static";

export function GET() {
  const projects = PROJECTS_DATA.map(
    (p) => `- [${p.title}](${SITE_URL}/projects/${p.id}): ${p.description}`
  ).join("\n");

  const faq = FAQ_ITEMS.map((f) => `**${f.q}** ${f.a}`).join("\n\n");

  const body = `# Waqas Zafar

> Software engineer in Lahore, Pakistan. Associate Software Engineer at Lab 23 Technology, building web and mobile products with React, Next.js, Node.js and React Native. Open to freelance work, collaborations and full-time roles.

## Pages
- [Home](${SITE_URL}/): overview, experience, skills, education and certificates
- [Projects](${SITE_URL}/projects): case studies for every project
- [Research](${SITE_URL}/research): open source contributions, integration research and writing
- [Reading](${SITE_URL}/reading): articles on Medium
- [Contact](${SITE_URL}/contact): email, phone and a 30-minute call booking

## Projects
${projects}

## Profiles
- GitHub: https://github.com/WaqasZafar9
- LinkedIn: https://www.linkedin.com/in/m-waqas-zafar
- Medium: https://waqaszafar01.medium.com
- ORCID: https://orcid.org/0009-0000-5849-7038

## Quick answers
${faq}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
