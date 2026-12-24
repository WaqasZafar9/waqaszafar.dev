import PageShell from "@/components/PageShell";
import ContactUs from "@/sections/ContactUs";

export const metadata = {
  title: "Contact",
  description:
    "Contact Waqas Zafar for freelance work, collaborations or full-time opportunities, or book a 30-minute call.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <h1 className="sr-only">Contact Waqas Zafar</h1>
      <ContactUs />
    </PageShell>
  );
}
