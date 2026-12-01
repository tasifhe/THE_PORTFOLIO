import React from "react";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { FeaturedTitles } from "../components/FeaturedTitles";
import { DesignCraft } from "../components/DesignCraft";
import { WorkGrid } from "../components/WorkGrid";
import { Experience } from "../components/Experience";
import { Contact } from "../components/Contact";

export default function Home() {
  return (
    <main id="main" className="main home-main">
      <Hero />
      <About />
      <FeaturedTitles />
      <DesignCraft />
      <WorkGrid />
      <Experience />
      <Contact />
    </main>
  );
}
