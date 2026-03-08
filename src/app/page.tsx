import ScrollyCanvas from "@/components/ScrollyCanvas";
import AboutMe from "@/components/AboutMe";
import Skills from "@/components/Skills";
import WorkExperience from "@/components/WorkExperience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen text-white">
      <ScrollyCanvas />

      {/* Content below the 500vh scrolling canvas */}
      <div className="relative z-10 bg-[#121212]">
        <AboutMe />
        <Skills />
        <WorkExperience />
        <Projects />
        <Contact />
      </div>
    </main>
  );
}
