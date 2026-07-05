import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { COURSES } from "@/lib/courses";
import { getTotalLessons } from "@/lib/lessons";

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = "https://mastermindai.com";

// Counts are COMPUTED from the course catalog — never hardcode a lesson or
// course number in copy; it goes stale the moment content is updated.
const TOTAL_LESSONS = getTotalLessons();
const TOTAL_COURSES = COURSES.length;
const SITE_BLURB = `${TOTAL_LESSONS} lessons. One way of thinking. A hands-on AI university across ${TOTAL_COURSES} complete courses — ChatGPT, Claude, Gemini, Midjourney, and beyond.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `MastermindAI — An AI University. ${TOTAL_COURSES} Courses, ${TOTAL_LESSONS} Lessons`,
    template: "%s · MastermindAI",
  },
  description: `A hands-on AI university. ${TOTAL_LESSONS} lessons across ${TOTAL_COURSES} complete courses — every lesson a real task, a real prompt, and a real result. No theory. No filler.`,
  keywords: [
    "AI course",
    "ChatGPT course",
    "Claude course",
    "Midjourney course",
    "Gemini course",
    "prompt engineering",
    "learn AI",
  ],
  openGraph: {
    type: "website",
    siteName: "MastermindAI",
    title: "MastermindAI — Learn to use AI like a professional",
    description: SITE_BLURB,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "MastermindAI",
    description: SITE_BLURB,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased">
        <NavBar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
