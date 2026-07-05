# MastermindAI — Lovable Mastery
## Module 1 — Lesson 2
### "The Interface, Visual Edits, and How to Navigate Lovable"

---

## 🎯 Goal

By the end of this lesson you'll know where every important control lives in Lovable's interface, understand what Visual Edits mode does and when to use it instead of chat, and have the navigation habits that make Lovable efficient from your first real build. The core idea: Lovable's interface has two distinct modification surfaces — chat for substantive changes, Visual Edits for direct manipulation — and knowing which to reach for prevents wasted credits.

---

## 📖 Lesson Text

**Lovable's interface looks deceptively simple: a chat panel and a preview. But as you build, several supporting surfaces matter — Visual Edits for direct UI manipulation, the Supabase backend panel, GitHub sync settings, and the underlying code view for when you (or a developer you hand off to) need it. Knowing where these live before you need them is the difference between a smooth session and a frustrating hunt mid-build.**

---

**The three-zone interface**

**Zone 1 — The chat panel (typically left side)**
Every substantive instruction to Lovable happens here. This is where you describe what you want, where Lovable asks clarifying questions, and where you see Lovable's running narration of what it's building. This is your primary interface for anything that changes app behavior or adds functionality.

**Zone 2 — The live preview (center or right, the dominant visual space)**
Your running application, updated as Lovable builds. This is your primary feedback loop and — for most users — your primary verification surface. Since most Lovable users don't read code, "does this look and work right in the preview" replaces "does this code look correct."

**Zone 3 — The code and project panel (accessible but secondary)**
Where the actual generated files live, accessible via a toggle or tab (often labeled "Code" or similar). Most building happens without opening this. You'll use it for: confirming what Lovable actually built when the preview is ambiguous, locating specific files if you're preparing a handoff to a developer, and (rarely) making a manual edit Lovable's chat or Visual Edits can't easily express.

---

**Visual Edits: direct manipulation without a prompt**

Visual Edits is Lovable's mode for making direct UI changes by clicking and adjusting elements in the preview itself, rather than describing the change in chat.

**How it works:**
Enter Visual Edits mode (usually a toggle near the preview). Click an element — a button, a text block, a color, a spacing value. A contextual panel appears letting you adjust that specific element's properties directly: text content, color, size, spacing, alignment.

**When to use Visual Edits instead of chat:**
- Small, precise visual adjustments: "this text should be slightly larger," "this button should be blue, not purple"
- Direct content editing: changing copy, swapping a placeholder image, adjusting a label
- Spacing and alignment fine-tuning that's hard to describe precisely in words but trivial to adjust by clicking

**When to use chat instead:**
- Anything that changes behavior, not just appearance
- New features or components that don't exist yet
- Changes that affect multiple elements according to a rule ("make all the card borders consistent")
- Anything involving the backend, data, or logic

**Why this distinction matters for credits:** Visual Edits changes are typically lighter-weight than full chat-driven regenerations because they target a specific, already-rendered element rather than asking Lovable to reason about and regenerate code. Reaching for Visual Edits on simple visual tweaks instead of writing a chat prompt is one of the most consistent credit-saving habits in Lovable.

---

**The Draw-to-Build feature**

A distinctive Lovable capability: sketch UI elements directly on the canvas, and AI converts them to production code. Rather than describing a layout in words, you can rough out boxes, sections, and rough positioning, and Lovable interprets the sketch into a real component structure.

**When Draw-to-Build is genuinely useful:**
- You have a specific layout in mind that's easier to draw than describe — a particular arrangement of cards, a specific dashboard structure
- You're translating a hand-drawn wireframe or a rough mockup into a starting point
- You want to quickly explore a few layout variations without writing out a full description for each

**The honest limit:** Draw-to-Build produces a starting structure, not a finished design. Treat it as a fast way to communicate layout intent, then refine with chat or Visual Edits — not as a substitute for describing what the layout should actually do.

---

**Project and backend settings**

**Supabase panel:** once your project has a database (which happens automatically the first time you ask for a feature requiring data), a Supabase-related settings area becomes accessible — typically showing your tables, authentication settings, and usage. You don't need to configure Supabase directly for most features (Lovable handles it through chat), but this is where you go to inspect what's actually been created, or to use Supabase's own dashboard for anything beyond what Lovable's chat interface exposes.

**GitHub sync settings:** where you connect a GitHub repository for two-way code sync. Once connected, changes in Lovable push to GitHub and (depending on configuration) changes pushed to GitHub can sync back. This is the mechanism behind the export and handoff workflows covered in later modules.

**Custom domain settings:** where you configure a domain beyond the default Lovable subdomain, available starting at the Starter tier in current pricing.

**Credit usage dashboard:** where you monitor your subscription credit consumption — essential reading before Lesson 9's cost management content, and worth checking now so you know where it lives.

---

**Project history and version control**

Lovable maintains a history of changes as you build, accessible through a history or version panel. Unlike Replit's checkpoint system (covered in that course's Lesson 6), Lovable's version history serves a similar safety-net function: if a change goes wrong, you can review and revert to an earlier state.

**Practical habit:** before a significant chat-driven change you're uncertain about, note the current state mentally (or check the version history) so you know you have a clean rollback point if the result isn't what you wanted.

---

**Navigating between projects**

Most plans support multiple projects (the Free tier may limit this — check current plan details). The project dashboard, typically accessible from a home or projects icon, is where you switch between different apps you're building, useful if you're prototyping multiple ideas or maintaining several client projects.

---

**The mindset:**

Lovable's interface is designed to keep you in two places: the chat panel for substantive change, and the preview (with Visual Edits) for direct manipulation. Everything else — Supabase settings, GitHub sync, custom domains, credit usage — is supporting infrastructure you'll visit occasionally, not constantly. The workflow pattern that produces the best results: describe substantive changes in chat, make small visual tweaks with Visual Edits instead of chat, verify everything through the live preview, and check the supporting panels only when you have a specific reason to. Build that habit now and the interface will feel natural within your first real session.

---

## 🎙️ Audio Script

*"Lovable's interface looks deceptively simple — a chat panel and a preview. But several supporting surfaces matter as you build.*

*Three zones. The chat panel: every substantive instruction happens here, where Lovable asks clarifying questions and narrates what it's building. The live preview: your running application, your primary feedback loop, and for most users your primary verification surface — does this look and work right, rather than does this code look correct. And the code and project panel: accessible but secondary, for confirming what was actually built or preparing a developer handoff.*

*Visual Edits: direct manipulation without a prompt. Enter Visual Edits mode, click an element, adjust its properties directly — text, color, size, spacing. Use it for small precise visual adjustments and direct content editing. Use chat instead for anything that changes behavior, new features, or backend logic. Visual Edits changes are typically lighter-weight than full chat-driven regenerations because they target a specific already-rendered element. Reaching for Visual Edits on simple tweaks instead of writing a chat prompt is one of the most consistent credit-saving habits in Lovable.*

*Draw-to-Build: sketch UI elements on the canvas, AI converts them to production code. Genuinely useful for layouts that are easier to draw than describe, or translating a rough wireframe. The honest limit: it produces a starting structure, not a finished design — treat it as fast layout communication, then refine with chat or Visual Edits.*

*Supporting panels: the Supabase panel for inspecting what's actually been created in your backend. GitHub sync settings — the mechanism behind export and handoff workflows. Custom domain settings, available from the Starter tier. And the credit usage dashboard — worth knowing where it lives before Lesson 9's cost management content.*

*Project history serves a similar safety-net function to Replit's checkpoints — review and revert if a change goes wrong.*

*Describe substantive changes in chat. Make small visual tweaks with Visual Edits instead of chat. Verify through the live preview. Check supporting panels only when you have a specific reason to."*

---

## 🖥️ Visual Guide

**Screen 1:** Three-zone interface map — chat panel, live preview, code/project panel — with the primary workflow flow annotated.

**Screen 2:** Visual Edits vs chat decision — when to use each, with the credit-efficiency note.

**Screen 3:** Draw-to-Build workflow — sketch → AI interpretation → starting structure → refine with chat/Visual Edits.

**Screen 4:** Supporting panels map — Supabase, GitHub sync, custom domains, credit usage.

**Screen 5:** Version history as a rollback safety net.

**Screen 6:** Project dashboard for multi-project navigation.

**Screen 7:** *"Chat for substantive change."* Pause. *"Visual Edits for direct manipulation."* Pause. *"Everything else is supporting infrastructure."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Interface Tour:** Open a Lovable project (new or from Lesson 1). Locate all three zones plus the four supporting panels (Supabase, GitHub, custom domain, credit usage). Don't proceed until you can find each in under 15 seconds.

**Part 2 — Visual Edits Practice:** Make a small visual change (text size, button color, spacing) using Visual Edits mode. Then make an equivalent small change via chat instead. Compare: did one feel faster or more precise than the other?

**Part 3 — Draw-to-Build First Look:** If your project has a feature with a layout you have a specific vision for, try sketching it with Draw-to-Build before describing it in chat. Does the resulting starting structure match your intent?

**Part 4 — Credit Dashboard Check:** Find your credit usage dashboard. Note your current plan's allowance and how much you've used so far. This number will matter starting in Lesson 9.

**Part 5 — The Decision Moment:** Based on this lesson, write your personal rule for when you'll reach for Visual Edits versus chat. Be specific — "any change to text, color, or spacing on an existing element goes through Visual Edits first" is a usable rule; "I'll figure it out as I go" is not.

---

## ✅ Quiz

**Question 1:** What is the primary verification surface for most Lovable users, and why does this differ from a traditional code review process?

- A) The code panel is the primary verification surface — Lovable trains all users to read generated TypeScript before approving changes
- B) The live preview is the primary verification surface — since most Lovable users don't read the generated code, "does this look and work right in the preview" replaces "does this code look correct"; this reflects Lovable's chat-first philosophy from Lesson 1, where the code is present but not meant to be the primary interface ✅
- C) The GitHub sync log is the primary verification surface — every change must be confirmed in a connected repository before it's considered valid
- D) The Supabase dashboard is the primary verification surface — backend table structure determines whether a change is correct

**Question 2:** Why does the lesson recommend using Visual Edits instead of chat for small visual adjustments?

- A) Visual Edits is the only mode where changes are guaranteed to be pixel-perfect
- B) Visual Edits changes are typically lighter-weight than full chat-driven regenerations because they target a specific, already-rendered element rather than asking Lovable to reason about and regenerate code from a text description — this makes reaching for Visual Edits on simple tweaks one of the most consistent credit-saving habits available ✅
- C) Chat-based changes cannot affect visual properties at all — only Visual Edits can change colors, spacing, or text size
- D) Visual Edits is required before any chat-based change can be applied to the same element

**Question 3:** What is the honest limitation of Draw-to-Build, according to this lesson?

- A) Draw-to-Build only works for mobile app layouts, not web applications
- B) Draw-to-Build produces a starting structure, not a finished design — it should be treated as a fast way to communicate layout intent and then refined with chat or Visual Edits, not as a substitute for describing what the layout should actually do; sketching communicates arrangement, not behavior or content detail ✅
- C) Draw-to-Build requires a paid plan and is unavailable on the Free tier under any circumstances
- D) Draw-to-Build cannot be used more than once per project due to a technical limitation

**Question 4:** When should you use chat rather than Visual Edits, according to the decision framework in this lesson?

- A) Chat should be used exclusively — Visual Edits is a legacy feature being phased out
- B) Chat should be used for anything that changes behavior rather than just appearance: new features or components that don't exist yet, changes affecting multiple elements according to a rule, and anything involving the backend, data, or logic; Visual Edits is reserved for direct, element-specific visual and content adjustments ✅
- C) Chat should only be used when Visual Edits mode is unavailable due to a technical error
- D) Chat is reserved exclusively for the initial app creation; all subsequent changes must use Visual Edits

**Question 5:** What does the Supabase panel allow you to do that matters even though Lovable handles most database setup automatically through chat?

- A) The Supabase panel is required to manually write the SQL that chat-based requests cannot generate
- B) The Supabase panel lets you inspect what's actually been created (tables, authentication settings, usage) and access Supabase's own dashboard for anything beyond what Lovable's chat interface exposes — this matters because chat automates creation, but verification and advanced configuration sometimes require looking at the underlying backend directly ✅
- C) The Supabase panel is where you choose between Supabase, Firebase, and MongoDB as your backend provider
- D) The Supabase panel only becomes relevant once a project has more than 10,000 database records

**Question 6:** Why does the lesson describe GitHub sync settings as "the mechanism behind the export and handoff workflows covered in later modules"?

- A) GitHub sync is required for Lovable's preview feature to function at all
- B) Once connected, changes in Lovable push to GitHub and (depending on configuration) changes can sync back — this two-way connection is what makes it possible to hand a Lovable-built project off to a developer working in a traditional code environment, which is the foundation for workflow patterns like prototyping in Lovable and finishing in a code-first tool ✅
- C) GitHub sync determines which AI model Lovable uses for that specific project
- D) GitHub sync is only relevant for projects on the Business tier and above

**Question 7:** What is the core mindset this lesson teaches about navigating Lovable's interface?

- A) Master all panels equally — professional Lovable use requires constant switching between Supabase, GitHub, and custom domain settings
- B) The interface is designed to keep you primarily in two places — chat for substantive change, and the preview (with Visual Edits) for direct manipulation; supporting panels (Supabase, GitHub, custom domains, credit usage) are infrastructure to visit occasionally and for specific reasons, not as part of the regular building rhythm ✅
- C) The code panel should be your primary interface — reading generated TypeScript is essential for verifying every change
- D) Visual Edits should be avoided in favor of chat for all changes, since chat provides a more complete audit trail

---

## 🔑 Key Takeaways

- Three zones: chat panel (substantive instructions, primary interface), live preview (primary feedback and verification surface), code/project panel (secondary, accessed when needed)
- Visual Edits: direct click-and-adjust manipulation for visual/content changes — lighter-weight and more credit-efficient than equivalent chat prompts
- Chat is for behavior changes, new features, multi-element rule-based changes, and anything backend/data/logic related
- Draw-to-Build: sketch layouts, AI converts to starting structure — useful for communicating arrangement, not a substitute for describing behavior or content
- Supabase panel: inspect what's been automatically created, access advanced configuration beyond chat's exposure
- GitHub sync: two-way code connection, foundation for export and handoff workflows covered later
- Custom domain settings (Starter tier+) and credit usage dashboard are supporting infrastructure worth knowing the location of early
- Version history provides a rollback safety net similar in function to Replit's checkpoints
- Personal rule to build: reach for Visual Edits on simple visual/content tweaks before reaching for chat

---

## ➡️ Next Lesson

**Lesson 3 — Your First Real App: From Conversation to Deployed**

*"Interface learned. Lesson 3 takes you through the complete conversational build-to-deploy workflow with a real application — from your first description through clarifying questions, building, preview review, and a live URL. The lesson that makes the chat-first philosophy concrete by doing it, start to finish."*
