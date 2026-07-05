export type CourseSlug =
  | "chatgpt"
  | "claude"
  | "midjourney"
  | "gemini"
  | "ai-video"
  | "grok"
  | "perplexity"
  | "openweight"
  | "replit"
  | "lovable"
  | "cursor"
  | "foundations"
  | "operator";

export interface CourseMeta {
  slug: CourseSlug;
  /** Folder name under /content */
  dir: string;
  /** Display name */
  name: string;
  /** Short label (used in compact UI) */
  shortName: string;
  /** Course identity color (hex) */
  color: string;
  /** One-sentence blurb used on cards */
  blurb: string;
  /** Longer description used on the courses index */
  description: string;
  /** Thematic module names keyed by numeric module number */
  moduleNames: Record<number, string>;
}

export const COURSES: CourseMeta[] = [
  {
    slug: "chatgpt",
    dir: "chatgpt",
    name: "ChatGPT Mastery",
    shortName: "ChatGPT",
    color: "#3FAE82",
    blurb:
      "From your first real conversation to running AI agents — content, business systems, career strategy, and daily life.",
    description:
      "The complete ChatGPT system — starting with the way you ask, then applying it to content, work, business, decisions, and the most advanced features and agents available today.",
    moduleNames: {
      1: "The Prompting System",
      2: "Content Creation",
      3: "Work, Business & Life",
      4: "The Thinking Partner",
      5: "Advanced ChatGPT & AI Agents",
      6: "Power Features & Mastery",
    },
  },
  {
    slug: "claude",
    dir: "claude",
    name: "Claude Mastery",
    shortName: "Claude",
    color: "#D9A441",
    blurb:
      "Everyday writing, deep research, and multi-step projects — how to think alongside Claude instead of just asking it questions.",
    description:
      "How to think alongside Claude — conversational depth, persistent projects and memory, artifacts, long-document research, Claude Code and agents, and everyday use for work and life.",
    moduleNames: {
      1: "How Claude Thinks",
      2: "Projects & Memory",
      3: "Artifacts",
      4: "Documents & Research",
      5: "Claude Code, Agents & Power Tools",
      6: "Claude for Work & Life",
      7: "Advanced Mastery",
    },
  },
  {
    slug: "midjourney",
    dir: "midjourney",
    name: "Midjourney Mastery",
    shortName: "Midjourney",
    color: "#8B7BD8",
    blurb:
      "From your first generated image to a complete visual workflow — style, consistency, and production-ready output.",
    description:
      "A complete visual workflow — from your first image and the language of prompts to parameters, character consistency, video, and production-ready creative work.",
    moduleNames: {
      1: "Getting Started",
      2: "The Language of Images",
      3: "Parameters & Control",
      4: "Consistency",
      5: "Video",
      6: "Workflow & Production",
      7: "Advanced Tools & Techniques",
    },
  },
  {
    slug: "gemini",
    dir: "gemini",
    name: "Gemini Mastery",
    shortName: "Gemini",
    color: "#5B9BD5",
    blurb:
      "One conversation, everywhere — Docs, Sheets, Search, image and video generation, and your own tools.",
    description:
      "Gemini everywhere it lives — prompting and multimodal work, the full Google Workspace, image and video generation, building your own tools, grounded live information, and real projects.",
    moduleNames: {
      1: "Meet Gemini",
      2: "Prompting & Multimodal",
      3: "Gemini in Google Workspace",
      4: "Images & Video",
      5: "Building With Gemini",
      6: "Grounding & Live Information",
      7: "Real Projects",
    },
  },
  {
    slug: "ai-video",
    dir: "ai-video",
    name: "AI Video Mastery",
    shortName: "AI Video",
    color: "#D45B5B",
    blurb:
      "From a single generated clip to a repeatable video production workflow — prompting, control, and publishing.",
    description:
      "The complete AI video workflow — generation tools, prompting for motion and cinematography, consistency and control, and taking output all the way to published work.",
    // Derived from the actual lesson titles in each module (content/ai-video).
    moduleNames: {
      1: "Foundations & Your First Clip",
      2: "The Control System",
      3: "Failure Modes & Debugging",
      4: "The Tools In Depth",
      5: "Production Workflow",
      6: "Real-World Projects",
    },
  },
  {
    slug: "grok",
    dir: "grok",
    name: "Grok Mastery",
    shortName: "Grok",
    color: "#5A5A6E",
    blurb:
      "Real-time X data, an unfiltered point of view, and frontier reasoning — when Grok is the right tool and how to drive it.",
    description:
      "Grok end to end — real-time social intelligence on X, direct answers without hedging, DeepSearch, and where Grok beats (and loses to) the other frontier tools.",
    // Derived from the actual lesson titles in each module (content/grok).
    moduleNames: {
      1: "Grok Fundamentals",
      2: "Real-Time X Intelligence",
      3: "Deep Reasoning in Practice",
      4: "Images, Video & Voice",
      5: "Mastery & Your Complete System",
    },
  },
  {
    slug: "perplexity",
    dir: "perplexity",
    name: "Perplexity Mastery",
    shortName: "Perplexity",
    color: "#1CA3B5",
    blurb:
      "Search that answers with sources — research workflows, Deep Research, and building a verified knowledge practice.",
    description:
      "Perplexity as your research engine — sourced answers, focus modes, Deep Research, Spaces, and workflows for study, work, and decisions you can actually trust.",
    // Derived from the actual lesson titles in each module (content/perplexity).
    moduleNames: {
      1: "Search Done Right",
      2: "The Power Features",
      3: "Real Research Projects",
      4: "Verification & Source Literacy",
      5: "Your Research System",
    },
  },
  {
    slug: "openweight",
    dir: "openweight",
    name: "Open-Weight AI Models Mastery",
    shortName: "Open-Weight",
    color: "#D97742",
    blurb:
      "Run AI on your own machine — local models, privacy, fine-tuning, and independence from any single provider.",
    description:
      "The open-weight world — what open models are, running them locally, choosing between them, fine-tuning, and building a private AI stack you fully control.",
    // Derived from the actual lesson titles in each module (content/openweight).
    moduleNames: {
      1: "The Open-Weight Landscape",
      2: "GLM-5.2 In Depth",
      3: "The Major Model Families",
      4: "Running & Building",
      5: "Your Open-Weight Practice",
    },
  },
  {
    slug: "replit",
    dir: "replit",
    name: "Replit Mastery",
    shortName: "Replit",
    color: "#E8632B",
    blurb:
      "Describe an app, watch an agent build and deploy it — cloud-native building without a local setup.",
    description:
      "Replit Agent from first app to production — autonomous building, databases, auth, deployment, and turning ideas into shipped software from the browser.",
    // Derived from the actual lesson titles in each module (content/replit).
    moduleNames: {
      1: "Agent Fundamentals",
      2: "Building Smart",
      3: "Production Apps",
      4: "Advanced Features",
      5: "Mastery & Your Complete System",
    },
  },
  {
    slug: "lovable",
    dir: "lovable",
    name: "Lovable Mastery",
    shortName: "Lovable",
    color: "#D4529E",
    blurb:
      "From prompt to polished product — building real web apps with Lovable's AI builder, no code required.",
    description:
      "Lovable end to end — describing products the way the builder understands, iterating on real apps, connecting data and auth, and shipping polished software.",
    // Derived from the actual lesson titles in each module (content/lovable).
    moduleNames: {
      1: "Builder Fundamentals",
      2: "The Working Method",
      3: "Production Essentials",
      4: "Integrations & Scale",
      5: "Mastery & Your Complete System",
    },
  },
  {
    slug: "cursor",
    dir: "cursor",
    name: "Cursor Mastery",
    shortName: "Cursor",
    color: "#4B6FE8",
    blurb:
      "The AI-first code editor — agent mode, codebase-aware chat, and a professional AI development workflow.",
    description:
      "Cursor as a serious development environment — Tab and chat, agent mode, rules and context control, and the workflow habits that make AI coding reliable.",
    // Author-verified module names (course written July 2026) — use as-is.
    moduleNames: {
      1: "Getting Started",
      2: "Working With Agent Mode",
      3: "Professional Workflows",
      4: "Large-Scale Systems and Team Practices",
      5: "Mastery and Comparative Positioning",
    },
  },
  {
    slug: "foundations",
    dir: "foundations",
    name: "AI University Foundations",
    shortName: "Foundations",
    color: "#B34A5E",
    blurb:
      "The Capability Ladder — nine levels of tool-independent AI skill, from first specification to universal builder.",
    description:
      "The foundation underneath every tool — specification, reading output, debugging, system building, and constraint thinking, climbed level by level until the skill is yours regardless of which AI you use.",
    moduleNames: {},
  },
  {
    slug: "operator",
    dir: "operator",
    name: "Applied AI Operator",
    shortName: "Operator",
    color: "#566073",
    blurb:
      "Build working AI systems for real business problems — verified outputs, phase by phase, client-ready.",
    description:
      "The operator track — hands-on AI systems for real business work: verification mechanics, solo systems, business workflow systems, client systems, and productization.",
    moduleNames: {},
  },
];

export function getCourse(slug: string): CourseMeta | undefined {
  return COURSES.find((c) => c.slug === slug);
}
