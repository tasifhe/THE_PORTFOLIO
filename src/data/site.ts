// Canonical site origin. Override with NEXT_PUBLIC_SITE_URL (e.g. in Vercel env vars).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tasifhe.grandfleet.studio").replace(/\/$/, "");

export const SITE_NAME = "Tasif Hossain Emon";
export const SITE_TITLE = "Tasif Hossain Emon | Lead Game Designer & Level Designer";
export const SITE_DESCRIPTION =
  "Portfolio of Tasif Hossain Emon: lead game designer, level designer and co-founder of GRANDFLEET. Shipped mobile titles, procedural worlds, and gameplay systems built in Unity.";

// First full-time games work (GRANDFLEET / MindFisher, 2020). Used to keep "years of experience" from going stale.
export const CAREER_START_YEAR = 2020;
export const yearsOfExperience = () => new Date().getFullYear() - CAREER_START_YEAR;
