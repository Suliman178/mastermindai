# MastermindAI — Replit Mastery
## Module 1 — Lesson 4
### "Prompting Agent Effectively — Specification as the Core Skill"

---

## 🎯 Goal

By the end of this lesson you'll have a repeatable prompting framework for Replit Agent that produces accurate, efficient output — closing the gap between your first-build experience and professional-level Agent direction. The core idea: the difference between a $5 build and a $50 build for the same app is almost entirely specification quality. This lesson teaches the specific patterns that produce first-pass accuracy rather than expensive revision loops.

---

## 📖 Lesson Text

**If you've completed Lesson 3, you've experienced the most common prompting frustrations: Agent builds something that's close but not quite right, you give vague feedback, Agent changes the wrong thing, you spend more credits correcting the correction. This lesson is about preventing that loop rather than managing it. The lever is the quality of what you give Agent before it starts working.**

---

**Why Agent prompting differs from ChatGPT or Claude prompting**

You may already know how to prompt AI tools effectively. Replit Agent prompting has some shared principles but several important differences:

**Agent executes, not just responds.** When you prompt Claude, Claude produces text you read and act on. When you prompt Replit Agent, Agent takes actions — writes files, installs packages, runs code, modifies your database. Vague prompts that produce mediocre text cost nothing to re-prompt. Vague prompts that produce wrong code cost credits to fix.

**Agent has context — and it's cumulative.** Unlike a fresh Claude conversation, Agent knows your codebase. Its context window includes your existing files, your previous instructions, and your current app state. This is a feature: you can say "add a search function" without explaining what you're searching. It's also a risk: if the codebase has bad patterns, Agent will replicate them.

**Each correction costs money.** Every Agent interaction — including corrections, clarifications, and re-dos — is billed. This makes the economics of prompting different from text-based AI. In Claude, you can afford 10 vague exchanges to get to clarity. In Replit Agent, those 10 exchanges can cost as much as the initial build.

---

**The specification hierarchy**

Think of Agent instructions in three levels:

**Level 1 — Project specification (once per project)**
The big picture: what the app is, who it's for, how it should look and feel, what technologies to use, what conventions to follow. Written once at project start, referenced throughout.

*"This is a web app for tracking freelance project time. Tech stack: React frontend, Express backend, PostgreSQL database. UI style: minimal and professional, inspired by linear.app — dark sidebar, clean typography, no decorative elements. Users are freelancers who value efficiency over visual complexity."*

**Level 2 — Feature specification (once per feature)**
The detailed definition of a specific feature before Agent builds it: what it does, what inputs it accepts, what outputs it produces, what validation it applies, what edge cases it handles.

*"Build a time entry form with: (1) a project selector dropdown (populated from existing projects), (2) a description text field, (3) start time and end time fields with 15-minute increment selectors, (4) a 'Log Time' button that saves the entry. Validation: project must be selected, description required, end time must be after start time, entry cannot be in the future. On success, add the entry to the time log below and clear the form."*

**Level 3 — Correction instructions (per iteration)**
The precise description of what's wrong and what should change. Not "fix this" — the specific discrepancy between what you got and what you specified.

*"The time entry form clears on submission but the new entry doesn't appear in the time log below. Check the state update after form submission — the log should immediately reflect the new entry without a page refresh."*

Most users write all their instructions at Level 3 — corrections — because they jump to prompting before specifying. The leverage is in writing Level 1 and Level 2 specifications before Agent builds anything, so that Level 3 corrections are rare rather than constant.

---

**The five specification patterns**

**Pattern 1 — Include the constraint, not just the goal**

Weak: "Make the button look better."
Strong: "Change the button to use the primary brand color (#4F46E5), increase the font size to 16px, and add 12px horizontal padding. Don't change the button's position or the text."

The constraints ("don't change position or text") are as important as the goal. Without them, Agent makes the button look better — but might move it or change the label in the process.

**Pattern 2 — Specify what NOT to change**

When you want a targeted change, tell Agent what not to touch. Agent has a tendency to refactor adjacent code while fixing a specific issue — especially at higher effort modes. "Fix X without changing Y or Z" is often the most important sentence in a correction prompt.

**Pattern 3 — Reference the specific location**

"The login form" is ambiguous if your app has multiple forms. "The login form in the auth.jsx component, the one with the email and password fields" is unambiguous. File names, function names, and specific visual descriptions are all valid ways to reference a specific location in your codebase.

**Pattern 4 — Define success explicitly**

At the end of any significant feature specification, add: "This is complete when: [specific list of conditions that must be true]." This gives Agent a self-check mechanism and prevents premature completion declarations.

*"This is complete when: (1) I can add a time entry and see it immediately in the log below without refreshing, (2) submitting with missing required fields shows an inline error, (3) a duplicate entry for the same project and time range shows a warning."*

**Pattern 5 — Separate the what from the how**

Tell Agent what the feature should do and how it should behave (from the user's perspective). Don't tell Agent how to implement it technically unless you have a specific reason to. Specifying implementation details when you don't need to constrains Agent unnecessarily and often produces worse results than letting it choose the right technical approach.

Good: "Entries should persist across page refreshes."
Unnecessary: "Use localStorage to persist entries." (Unless you specifically need localStorage for a reason, let Agent choose the right persistence mechanism for your architecture.)

---

**The Plan Mode workflow for complex features**

For complex features where you're uncertain how Agent will approach implementation, use Plan Mode before building.

Plan Mode (in Agent chat, often accessible via a toggle or specific prompt) asks Agent to explain its plan before executing. Agent describes: what files it will create or modify, what the implementation approach is, what dependencies it will add.

Review the plan before saying "proceed." If the plan involves changing something you don't want changed, or uses a technology you don't want to use, correct the plan before Agent spends credits executing it.

*"Before building this feature, outline your implementation plan. Don't write any code yet — just describe what files you'll create or modify, what the approach will be, and any dependencies you'll need."*

Plan Mode's credit cost is low (typically text-only responses). The correction to a plan costs much less than the correction to implemented code.

---

**Knowing when to start fresh vs iterate**

One of the most important judgment calls in Replit is knowing when you've accumulated enough technical debt in a Repl that starting fresh is cheaper than continuing to fix.

Signs it's time to start fresh:
- Agent keeps introducing new bugs while fixing old ones (circular debugging)
- The codebase has grown beyond Agent's ability to reason about it coherently
- You've pivoted the app's purpose significantly since starting
- Agent is making changes to files that shouldn't be touched

When starting fresh: write a new, more specific project specification incorporating everything you learned from the previous build. Your second version will be significantly better than your first because you now know exactly what you want.

---

**The mindset:**

Specification is the highest-leverage activity in Replit. An hour spent writing a precise project and feature specification produces more value than 10 hours of iterating on vague prompts. The economics are direct: every Agent checkpoint that addresses something you should have specified upfront is a credit you could have saved. The practitioners who get the most from Replit are the ones who treat prompt-writing as the primary skill and Agent sessions as the execution of well-written specifications.

---

## 🎙️ Audio Script

*"The difference between a $5 build and a $50 build for the same app is almost entirely specification quality. Every vague prompt leads to expensive correction loops. Every precise prompt leads to first-pass accuracy.*

*Agent prompting differs from Claude or ChatGPT in three ways. Agent executes — vague prompts that produce mediocre text are free to re-prompt; vague prompts that produce wrong code cost credits to fix. Agent has cumulative context — it knows your codebase, which is powerful but means bad patterns get replicated. And each correction costs money — ten clarifying exchanges in Claude are trivial; ten exchanges in Agent can cost as much as the initial build.*

*Three specification levels. Project specification: once per project — what the app is, who it's for, the tech stack, the UI style conventions. Feature specification: once per feature — exactly what it does, inputs, outputs, validation, edge cases, success conditions. Correction instructions: per iteration — specific discrepancy between what you got and what you specified. Most users jump straight to Level 3 corrections. The leverage is in Levels 1 and 2.*

*Five specification patterns. Include the constraint — not just the goal. Specify what NOT to change — Agent refactors adjacent code; 'fix X without changing Y' is often your most important sentence. Reference the specific location — file names and function names over vague descriptions. Define success explicitly — 'this is complete when' gives Agent a self-check. And separate the what from the how — describe behavior from the user's perspective, let Agent choose the technical approach.*

*Plan Mode for complex features: ask Agent to outline its implementation plan before executing. Reviewing a plan costs almost nothing. Correcting implemented code costs credits.*

*Specification is the highest-leverage activity in Replit. An hour writing a precise specification produces more value than 10 hours iterating on vague prompts."*

---

## 🖥️ Visual Guide

**Screen 1:** The cost comparison — well-specified build (fewer iterations, lower credit cost) vs vague prompt build (many iterations, higher credit cost) — same app, different outcomes.

**Screen 2:** Three specification levels — Project (once), Feature (per feature), Correction (per iteration) — with examples.

**Screen 3:** Five specification patterns — constraint, what-not-to-change, specific location, success conditions, what-vs-how.

**Screen 4:** Weak vs strong version of each pattern — same feature, two phrasings.

**Screen 5:** Plan Mode workflow — when to use it, what to look for in the plan, how to correct before executing.

**Screen 6:** Signs it's time to start fresh — circular debugging, scope drift, Agent confusion.

**Screen 7:** *"Specification is the highest-leverage activity in Replit."* Pause. *"Treat it like the primary skill."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Project Specification:** Write a project specification for an app you want to build — not as a prompt yet, just as a description. Include: what it is, who it's for, what the UI style should be, what technology stack you want (or leave to Agent if you don't have a preference).

**Part 2 — Feature Specification:** Pick one feature from your planned app. Write a Level 2 feature specification with: what the feature does, inputs, outputs, validation, and the "this is complete when" success conditions.

**Part 3 — Plan Mode Practice:** Take your feature specification and prompt Agent with it but add "before writing any code, outline your implementation plan." Review the plan. Is there anything in the plan you'd want to change before Agent executes?

**Part 4 — Correction Pattern Practice:** Think of the most common bug or iteration pattern from your Lesson 3 build. Rewrite the correction prompt using all five patterns: constraint, what-not-to-change, specific location, success condition, what-vs-how.

**Part 5 — The Decision Moment:** After this lesson, how will your prompting approach change from Lesson 3? Name the single pattern that would have saved the most credits in your first build. That's the pattern to build as your first habit.

---

## ✅ Quiz

**Question 1:** Why does the economics of vague prompting differ so significantly between Claude and Replit Agent?

- A) Replit uses more expensive AI models — the same vague prompt costs more because of the underlying model
- B) Agent takes actions rather than producing text — vague prompts that lead to wrong code create correction costs that compound; each corrective Agent interaction is billed at checkpoint rates; in Claude a vague prompt costs only time, in Agent it costs credits to fix the wrong code Agent built based on that vague prompt ✅
- C) Replit charges per character in the prompt — longer, more specific prompts cost more
- D) Claude is smarter than Replit Agent — Claude produces better output from vague prompts because of superior model capabilities

**Question 2:** What is the primary advantage of writing Level 1 (project) and Level 2 (feature) specifications before Agent builds?

- A) Project and feature specifications unlock advanced Agent modes — higher specification quality unlocks Turbo mode automatically
- B) They prevent expensive Level 3 corrections — when Agent builds to a precise specification it produces accurate first-pass output; corrections (Level 3) are expensive relative to upfront specification (Level 1-2); the leverage ratio is significant: one hour of specification writing can eliminate multiple Agent sessions of correction ✅
- C) They enable parallel builds — project specifications allow multiple Agent sessions to run simultaneously
- D) They improve Agent's model selection — well-specified projects receive routing to more capable AI models

**Question 3:** What does "specify what NOT to change" accomplish that specifying the desired change alone doesn't?

- A) It prevents Agent from running in an infinite loop — without not-change constraints, Agent cycles through options indefinitely
- B) Agent has a tendency to refactor adjacent code while making targeted changes — specifying what to leave untouched prevents Agent from "improving" code that was working correctly; the most common source of introduced bugs is Agent touching files or functions it wasn't asked to modify; not-change constraints prevent this ✅
- C) It reduces the credit cost of the change — Agent charges less when it has fewer files to consider
- D) It triggers a safety check — specifying what not to change activates a verification step before Agent executes

**Question 4:** Why should you generally specify what a feature should DO rather than HOW to implement it technically?

- A) Agent cannot process technical specifications — it only understands user-facing behavior descriptions
- B) Specifying implementation constrains Agent unnecessarily when you don't have a specific technical reason — Agent may know a better implementation approach for your stack and architecture; specifying behavior lets Agent choose the right technical solution rather than forcing a specific approach that may conflict with your existing codebase or introduce unnecessary dependencies ✅
- C) Technical specifications are more expensive — Agent charges more per checkpoint for technically-specified builds
- D) Behavior specifications are shorter and therefore cheaper — word count determines credit consumption

**Question 5:** What should you look for when reviewing Agent's Plan Mode output before approving?

- A) The estimated completion time and credit cost — Plan Mode provides resource estimates
- B) Files or components Agent plans to create or modify (catch unintended changes), the implementation approach (catch technical approaches you want to change), and dependencies it plans to add (catch unwanted packages); correcting the plan costs almost nothing; correcting implemented code costs significantly more ✅
- C) The quality of Agent's explanation — well-explained plans produce better code than poorly-explained ones
- D) Whether Agent's plan matches the most popular implementation approach for this feature type

**Question 6:** What are the signs that it's better to start a new Repl than to continue iterating?

- A) The project is more than 30 days old — Repls degrade after extended use and should be rebuilt
- B) Circular debugging (Agent introduces bugs while fixing others), the codebase has grown beyond Agent's coherent reasoning ability, significant scope pivot since project start, or Agent making changes to files it shouldn't be touching — these indicate that the accumulated complexity and technical debt makes iteration more expensive and less reliable than starting fresh with a better specification ✅
- C) The project exceeds 1,000 lines of code — large codebases exceed Agent's context window
- D) More than 10 checkpoints have been created — frequent checkpointing indicates poor prompt quality that justifies a restart

**Question 7:** What is the core mindset this lesson teaches about prompting Replit Agent?

- A) Prompting is an art that improves only through extensive practice — no frameworks can substitute for experience
- B) Specification is the highest-leverage activity — precise project and feature specifications (Levels 1-2) eliminate the expensive correction loops (Level 3) that consume credits without progress; the five patterns (constraint, not-change, specific location, success conditions, what-vs-how) are the repeatable techniques that produce first-pass accuracy rather than iterative approximation ✅
- C) Agent is smart enough that prompt quality matters less than mode selection — use Turbo for important features
- D) The correction loop is normal and efficient — multiple iterations are how Replit is designed to be used

---

## 🔑 Key Takeaways

- Agent prompting differs from text AI: Agent executes (wrong code costs credits to fix), has cumulative codebase context, and charges per correction
- Three specification levels: Project (once per project — what, who, stack, style), Feature (per feature — inputs, outputs, validation, success conditions), Correction (per iteration — specific discrepancy)
- Leverage is in Levels 1 and 2; most users jump to Level 3 correction loops
- Five specification patterns: constraint not just goal, specify what NOT to change, reference specific locations, define "complete when" conditions, separate what from how
- Plan Mode: ask for implementation plan before code; plan correction is cheap, code correction is expensive
- Signs to start fresh: circular debugging, coherence breakdown, scope pivot, Agent touching wrong files
- Specification is the highest-leverage Replit skill — write precise specifications to eliminate expensive correction loops

---

## ➡️ Next Lesson

**Lesson 5 — Module 1 Capstone: Your Replit Foundation System**

*"Four lessons of foundational knowledge. Lesson 5 is the Module 1 capstone — building your Replit foundation: access configured, mode decision rules written, specification templates documented, your first project defined. The infrastructure that makes Modules 2-5 build on something solid."*
