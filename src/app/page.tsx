import React from "react";
import { Hero } from "../components/Hero";
import { FeaturedTitles } from "../components/FeaturedTitles";
import { About } from "../components/About";
import { Experience } from "../components/Experience";
import { Skills } from "../components/Skills";
import { WorkGrid } from "../components/WorkGrid";
import { Contact } from "../components/Contact";

export default function Home() {
  return (
    <main id="main" className="main home-main">
      <Hero />
      <About />
      <FeaturedTitles />
      <Experience />
      <Skills />
      <WorkGrid />
      <Contact />
    </main>
  );
}
