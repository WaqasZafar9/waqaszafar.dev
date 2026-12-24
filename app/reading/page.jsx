import PageShell from "@/components/PageShell";
import Reading from "@/sections/Reading";

export const metadata = {
  title: "Reading & Writing",
  description:
    "Articles by Waqas Zafar on frontend, backend and full-stack engineering, published on Medium.",
  alternates: { canonical: "/reading" },
};

export default function ReadingPage() {
  return (
    <PageShell>
      <h1 className="sr-only">Articles by Waqas Zafar</h1>
      <Reading />
    </PageShell>
  );
}
