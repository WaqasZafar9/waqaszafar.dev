import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";

export default function PageShell({ children }) {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <main className="pt-24">{children}</main>
      <Footer />
    </div>
  );
}
