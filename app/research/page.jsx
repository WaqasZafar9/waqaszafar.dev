import PageShell from "@/components/PageShell";
import Research from "@/sections/Research";

export const metadata = {
  title: "Contributions & Research",
  description:
    "Open source contributions, integration research (OAuth 2.0 flows, scopes, rate limits for eight e-commerce platforms) and writing by Waqas Zafar.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <PageShell>
      <h1 className="sr-only">Contributions and research by Waqas Zafar</h1>
      <Research />
    </PageShell>
  );
}
