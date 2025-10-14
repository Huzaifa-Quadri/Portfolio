"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const AboutSection = dynamic(() => import("./components/homepage/about"), {
  ssr: false,
});
const Blog = dynamic(() => import("./components/homepage/blog"), {
  ssr: false,
});
const ContactSection = dynamic(() => import("./components/homepage/contact"), {
  ssr: false,
});
const Education = dynamic(() => import("./components/homepage/education"), {
  ssr: false,
});
const Experience = dynamic(() => import("./components/homepage/experience"), {
  ssr: false,
});
const HeroSection = dynamic(
  () => import("./components/homepage/hero-section"),
  { ssr: false }
);
const Projects = dynamic(() => import("./components/homepage/projects"), {
  ssr: false,
});
const Skills = dynamic(() => import("./components/homepage/skills"), {
  ssr: false,
});

export default function Home() {
  return (
    <div suppressHydrationWarning>
      <Suspense fallback={<div>Loading...</div>}>
        <HeroSection />
        <AboutSection />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Blog />
        <ContactSection />
      </Suspense>
    </div>
  );
}
