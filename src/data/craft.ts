export type CraftPillar = {
  index: string;
  title: string;
  thesis: string;
  disciplines: string[];
  proof: { label: string; href: string }[];
};

export const craftPillars: CraftPillar[] = [
  {
    index: "01",
    title: "Systems & Progression",
    thesis:
      "Designing core and meta loops that feed each other—balancing risk, economy sinks, and pacing so players always have a meaningful next goal.",
    disciplines: [
      "Core & Meta Loops",
      "Economy Balancing",
      "Progression Curves",
      "Live-Ops & Monetization",
    ],
    proof: [
      { label: "Drive-Train", href: "/work/drive-train" },
      { label: "Protocol Zero", href: "/work/protocol-zero" },
    ],
  },
  {
    index: "02",
    title: "Level Design & Flow",
    thesis:
      "Shaping spaces and puzzle boards around player psychology—clean sightlines, deliberate friction, and escalating twists without unfair spikes.",
    disciplines: [
      "Spatial Sightlines",
      "Onboarding & Pacing",
      "Puzzle & Encounter Design",
      "Playtest Iteration",
    ],
    proof: [
      { label: "Parcel Jam", href: "/work/parcel-jam" },
      { label: "Drawnscape", href: "/work/drawnscape" },
      { label: "Project Crack Platoon", href: "/work/pcp" },
    ],
  },
  {
    index: "03",
    title: "Prototyping & Game Feel",
    thesis:
      "Testing mechanics hands-on in-engine rather than on paper—from procedural world rulesets to tight input buffers and tactile feedback.",
    disciplines: [
      "In-Engine Prototyping",
      "Procedural Generation",
      "Input & Combat Feel",
      "Shader & VFX Feedback",
    ],
    proof: [
      { label: "Procedural Worlds", href: "/work/pgw" },
      { label: "Project RAWWAR", href: "/work/rawwar" },
      { label: "3P Controller", href: "/work/tpc" },
    ],
  },
  {
    index: "04",
    title: "Direction & Shipping",
    thesis:
      "Owning game vision and living GDDs, mentoring designers, aligning art and engineering, and shipping mobile titles to live audiences.",
    disciplines: [
      "Game Vision & GDDs",
      "Design Team Mentoring",
      "Cross-Discipline Production",
      "Mobile Launch & Release",
    ],
    proof: [
      { label: "GRANDFLEET", href: "/#experience" },
      { label: "Tap Arrow Flow", href: "/work/tap-arrow-flow" },
    ],
  },
];

export const toolbox = [
  "Unity 6 (C#)",
  "Unreal Engine 5",
  "Compute & Shader Graph",
  "VFX Graph",
  "Figma",
  "Unity LevelPlay / IAP",
  "Git",
];
