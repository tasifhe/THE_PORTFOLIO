// Canonical site origin. Override with NEXT_PUBLIC_SITE_URL (e.g. in Vercel env vars).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tasifhe.grandfleet.studio").replace(/\/$/, "");

export const SITE_NAME = "Tasif Hossain Emon";
export const SITE_TITLE = "Tasif Hossain Emon | Lead Game Designer & Level Designer";
export const SITE_DESCRIPTION =
  "Portfolio of Tasif Hossain Emon: lead game designer, level designer and co-founder of GRANDFLEET. Shipped mobile titles, procedural worlds, and gameplay systems built in Unity.";

export const CONTACT_EMAIL = "tasif.grandfleet@gmail.com";
export const PHONE_DISPLAY = "+880 1979648494";
export const PHONE_HREF = "tel:+8801979648494";
export const LOCATION = "Dhaka, Bangladesh";

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/tasif-hossain-emon-70b372202/",
  github: "https://github.com/tasifHE",
  grandfleet: "https://grandfleet.studio",
} as const;

// First full-time games work (GRANDFLEET / MindFisher, 2020). Used to keep "years of experience" from going stale.
export const CAREER_START_YEAR = 2020;
export const yearsOfExperience = () => new Date().getFullYear() - CAREER_START_YEAR;
