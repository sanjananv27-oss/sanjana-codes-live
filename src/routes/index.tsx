import { createFileRoute } from "@tanstack/react-router";
import { BackToTop, FloatingHireButton, SiteNav } from "@/components/portfolio/site-nav";
import {
  About,
  Achievements,
  Certifications,
  Contact,
  Education,
  GithubSection,
  Hero,
  Projects,
  ResumeSection,
  Skills,
  SiteFooter,
} from "@/components/portfolio/sections";

const title = "Sanjana NV — Computer Science Student & Aspiring Software Developer";
const description =
  "Sanjana NV's portfolio featuring software projects, programming skills, education, certifications, and contact details.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <GithubSection />
        <ResumeSection />
        <Contact />
      </main>
      <SiteFooter />
      <BackToTop />
      <FloatingHireButton />
    </div>
  );
}
