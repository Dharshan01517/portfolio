import { HERO_LOCATION, HERO_NAME, HERO_ROLE } from "./hero-constants";
import { CONTACT_EMAIL, MY_SOCIALS } from "./social-constants";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/$/, "");
export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
export const SITE_NAME = `${HERO_NAME} | ${HERO_ROLE}`;
export const SITE_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;
export const SITE_DESCRIPTION = `${HERO_NAME} is a B.E. Computer Science and Engineering (AI & ML) student at Ramco Institute of Technology, Rajapalayam, graduating in 2029.`;
export const SITE_TAGLINE = "Computer Science and Engineering student exploring software development, AI and Machine Learning.";
export const OG_IMAGE = "/og.jpg";
export const OG_IMAGE_ALT = `${HERO_NAME}, ${HERO_ROLE} portfolio`;
export const OG_LOCALE = "en_IN";
export const OG_IMAGES = [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_IMAGE_ALT }];
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";
export const SITE_KEYWORDS = [HERO_NAME, "Software Developer", "CSE AI ML Student", "Ramco Institute of Technology", "Rajapalayam", "Python", "Java", "Machine Learning"];
export const HOME_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;
export const HOME_DESCRIPTION = SITE_DESCRIPTION;
export const ADMIN_TITLE = "Contact submissions";
export const ADMIN_DESCRIPTION = "Private dashboard for contact form submissions.";
export const ADMIN_LOGIN_TITLE = "Sign in";
export const ADMIN_LOGIN_DESCRIPTION = "Sign in to the private contact submissions dashboard.";
export const SITE_SECTIONS = [
  { name: "Home", hash: "#home", description: `${HERO_NAME}, ${HERO_ROLE}.` },
  { name: "About", hash: "#about", description: `Background and skills of ${HERO_NAME}.` },
  { name: "Skills", hash: "#services", description: "Programming, data and AI/ML skills." },
  { name: "Work", hash: "#work", description: "Academic projects by ${HERO_NAME}." },
  { name: "Education", hash: "#experience", description: "Education at Ramco Institute of Technology." },
  { name: "Contact", hash: "#contact", description: `Contact ${HERO_NAME}.` },
] as const;
export const SOCIAL_PROFILES = MY_SOCIALS.map((social) => social.href);
export const CONTACT_POINT_EMAIL = CONTACT_EMAIL;
