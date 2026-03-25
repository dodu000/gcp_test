import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col bg-[var(--page-bg)] text-slate-900">
      <Hero />
      <main className="flex flex-1 flex-col">
        <About />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
