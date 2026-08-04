import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Tools from "@/components/Tools";
import ProjectsSection from "@/components/ProjectsSection";
import BlogSection from "@/components/BlogSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        {/* Dark band — one continuous gradient behind both sections */}
        <div className="dark-band">
          <Process />
          <Tools />
        </div>
        <ProjectsSection />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
