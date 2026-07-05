# MastermindAI — Replit Mastery
## Module 1 — Lesson 2
### "The Interface, Agent Modes, and How to Navigate Replit"

---

## 🎯 Goal

By the end of this lesson you'll know where every important control lives in Replit's interface, understand what each Agent mode does and when to use it, and have the navigation habits that make Replit efficient rather than confusing. The core idea: Replit's interface is built around Agent — everything else is organized around that center. Once you understand the layout in relation to Agent, navigation becomes intuitive.

---

## 📖 Lesson Text

**Replit's interface looks simple at first and reveals complexity as you build. The simplicity is intentional — the Agent chat is meant to be the primary interface for most users. But the surrounding controls (file tree, shell, deployment settings, database tools, version history) all matter once you start building real applications. Knowing where they are before you need them prevents the frustration of hunting mid-build.**

---

**The four-zone interface**

Replit's interface divides into four functional zones:

**Zone 1 — The workspace panel (left side)**
The file tree lives here: all files in your Repl, organized by directory. This is also where you find:
- The shell (direct command-line access to your Repl's environment)
- Secrets management (where you store API keys and environment variables — never in code)
- Version history and checkpoints (your rollback safety net)
- Database tools (when your Repl has a connected database)

Most users open this panel infrequently — the Agent handles most file operations. But you need it for: reading files Agent created, accessing secrets, rolling back to checkpoints, and running shell commands directly.

**Zone 2 — The code editor (center)**
The main editing area. You can write code directly here — Replit is still a fully functional IDE. But for Agent-first workflows, you'll read more than you write. This is where you verify Agent's output, spot mistakes, and occasionally make small manual edits.

**Zone 3 — The Agent chat (right side)**
This is the primary interface. Every instruction to Agent happens here. The chat shows:
- Your instructions to Agent
- Agent's responses and progress updates
- Checkpoint markers (where Agent saved state after completing work)
- Errors and Agent's responses to them

Understanding how to read the Agent chat — what the progress indicators mean, when Agent is stuck vs working — is a core skill for Module 2.

**Zone 4 — The output/preview panel (bottom or separate tab)**
Where your running application appears. When Agent builds a web app, you see it here. This is your primary feedback loop: does the app look and behave as you intended? The preview refreshes automatically as Agent makes changes.

---

**Agent modes: choosing the right power level**

Replit Agent offers four modes, each representing a different trade-off between speed, cost, and capability:

**Lite mode**
Fastest, cheapest. Uses a smaller, lighter AI model. Best for: targeted single-file edits, small bug fixes, quick questions, adding a button, changing a color, updating copy. Not suited for complex reasoning, multi-file changes, or architectural decisions.

*When to use:* you've already built the feature and want small refinements. You know exactly what change you want and it's minimal. Every iteration in Lite costs significantly less than Power or Turbo.

**Economy mode**
A step up from Lite. Good balance of speed and capability for moderate tasks. Suitable for: adding new sections to existing features, moderate debugging, generating boilerplate code.

*When to use:* the task is beyond a simple edit but doesn't require deep reasoning about your codebase's architecture.

**Power mode**
The standard full-capability mode. Uses a capable frontier model. Handles: complex feature additions, multi-file refactoring, debugging non-obvious issues, building new complete features within an existing app.

*When to use:* building new features, fixing bugs that require understanding multiple parts of the codebase, anything that requires Agent to reason carefully about your existing code.

**Turbo mode**
Maximum capability. Uses the most powerful available model. Suited for: complex architectural decisions, novel integrations, problems that Power mode failed to resolve, the highest-complexity tasks.

*When to use:* Power mode produced inadequate output on a specific task. Not the default for every request — the cost premium is significant.

**The mode selection principle:** start with the cheapest mode that's capable for the task. If Lite produces correct output, use Lite. If Power is needed, use Power. Defaulting to Turbo for everything is the fastest way to exhaust your monthly credits.

---

**Design Mode: visual-first building**

Design Mode (added November 2025) is one of Replit's most important workflow improvements. It lets you prototype the visual structure and layout of your app before Agent writes any code.

**How it works:**
1. Enter Design Mode from the Agent panel
2. Describe or sketch the visual layout: "A dashboard with a sidebar navigation, header with user avatar, main content area with three cards showing key metrics"
3. Replit generates a visual mockup you can review and adjust
4. Once the visual layout is approved, Agent generates code to match it

**Why this matters:** Agent sessions that start with a clear visual prototype and defined schema require fewer revision rounds. Research from Replit's own data shows that builds starting with Design Mode cost approximately 60% less in Agent credits than builds starting from open-ended text prompts — because the visual confirmation step eliminates the expensive back-and-forth of "that's not quite what I meant" iterations.

Design Mode is the single most cost-effective workflow change most new Replit users can make. Module 2 covers it in depth.

---

**Checkpoints: your rollback safety net**

Checkpoints are automatically created by Agent whenever it completes a significant change. They appear in the Agent chat as markers with a brief description of what changed. Think of them as automatic save points.

**Why checkpoints matter:**
- Agent makes changes you didn't intend → roll back to the last checkpoint
- Agent breaks something that was working → roll back to before the breakage
- You want to experiment with a direction → note the current checkpoint, let Agent try it, roll back if it fails

The checkpoint system is what makes Agent experimentation relatively safe. You can try aggressive changes knowing you can recover. Without understanding checkpoints, many users feel anxious about Agent making changes — they're afraid of losing working code. With checkpoints, the worst case is "roll back 10 minutes."

**How to access:** workspace panel → Version History. Click any checkpoint to preview what the code looked like at that point. Click Restore to revert.

---

**Secrets: the right way to handle API keys**

Any application that connects to external services needs API keys, database credentials, or environment variables. Never put these in your code — that's a security risk. Replit has a built-in Secrets manager specifically for this.

**Access:** workspace panel → Secrets (padlock icon)
**Usage:** add a key-value pair (e.g., `OPENAI_API_KEY` = `your-key-here`). Your code accesses it via `process.env.OPENAI_API_KEY` (Node.js) or `os.environ["OPENAI_API_KEY"]` (Python).

When you ask Agent to integrate with an external API, tell it to use Secrets: "Use the OPENAI_API_KEY from Secrets for authentication." Agent will reference the secret correctly rather than hardcoding a value.

---

**Shell access: when you need direct control**

The shell (workspace panel → Shell) gives you direct command-line access to your Repl's environment. Most Replit users never need it — Agent handles installation, configuration, and execution. But it's valuable for:

- Installing packages Agent missed
- Running specific commands to diagnose problems
- Checking environment variables
- Running database migrations manually

The shell is the escape hatch for when Agent's high-level control isn't precise enough.

---

**The mindset:**

The Replit interface is designed to keep you in the Agent chat as much as possible — all other panels are supporting infrastructure. The workflow pattern that produces the best results: spend most of your time in the Agent chat giving instructions, use the preview to verify outputs, use the workspace panel for secrets and checkpoints, use the editor for quick manual corrections. Everything else is secondary. Build that habit now and the interface will feel natural within a few sessions.

---

## 🎙️ Audio Script

*"Replit's interface is built around Agent. Everything else is organized around that center. Four zones. Workspace panel on the left: file tree, shell, secrets, checkpoints, database tools. Code editor in the center: where you read and occasionally edit what Agent produced. Agent chat on the right: your primary interface, every instruction goes here, progress updates and checkpoint markers appear here. And the output preview: where your running app appears, your primary feedback loop.*

*Four Agent modes, each a different trade-off. Lite: fastest, cheapest, single-file edits, small fixes, targeted changes. Economy: moderate tasks, new sections, boilerplate. Power: full capability, complex features, multi-file changes, non-obvious bugs. Turbo: maximum capability, use when Power mode specifically failed. Mode selection principle: start with the cheapest mode capable for the task. Defaulting to Turbo for everything exhausts credits fast.*

*Design Mode: added November 2025, one of the most important workflow improvements. Prototype the visual layout before Agent writes code. Builds starting from Design Mode cost approximately 60% less in Agent credits than open-ended text prompts — the visual confirmation eliminates expensive 'that's not what I meant' back-and-forth.*

*Checkpoints: automatic save points created whenever Agent completes significant work. Agent breaks something? Roll back to the last checkpoint. Want to experiment? Let Agent try, roll back if it fails. Checkpoints are what make Agent experimentation safe. Find them in Version History in the workspace panel.*

*Secrets: never put API keys in code. Workspace panel, padlock icon. Tell Agent to use secrets by name — 'use the OPENAI_API_KEY from Secrets.' Agent will reference it correctly.*

*The workflow pattern: Agent chat for instructions, preview for verification, workspace panel for secrets and checkpoints, editor for quick corrections. Keep most of your time in the Agent chat."*

---

## 🖥️ Visual Guide

**Screen 1:** Four-zone interface map — workspace panel, code editor, Agent chat, output preview — with the primary workflow flow annotated.

**Screen 2:** Four Agent modes — Lite, Economy, Power, Turbo — with cost, capability, and when to use each.

**Screen 3:** Design Mode workflow — visual prototype → approval → code generation — with the cost comparison vs open-ended prompting.

**Screen 4:** Checkpoints — what they capture, how to access in Version History, the rollback workflow.

**Screen 5:** Secrets manager — where to find it, how to add keys, how to tell Agent to use them.

**Screen 6:** Shell access — what it's for, when to use it, when Agent handles it instead.

**Screen 7:** *"Agent chat is the primary interface."* Pause. *"Everything else is supporting infrastructure."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Interface Tour:** Open a new Repl and locate all four zones. Find: the file tree, the shell, the Secrets manager, the Version History, and the output preview. Don't proceed until you can find each in under 10 seconds.

**Part 2 — Mode Comparison:** Ask Agent to add a small change (change a button label) in Lite mode. Then ask it to add a complete new feature in Power mode. Compare the responses — how does the mode change what Agent does and how it does it?

**Part 3 — Design Mode First Look:** For any app idea, try entering Design Mode and describing the visual layout before asking Agent to build. How does the visual prototype change your ability to give precise instructions?

**Part 4 — Checkpoint Test:** After Agent makes several changes, find the checkpoints in Version History. Can you identify which checkpoint represents which change? Roll back to an earlier checkpoint and then restore to the latest.

**Part 5 — The Decision Moment:** Based on this lesson, which Agent mode will you use for most routine changes in your builds? When specifically would you escalate to Turbo? Name the threshold — that's your personal mode selection rule.

---

## ✅ Quiz

**Question 1:** What is the primary interface zone in Replit's layout, and what does this tell you about how the platform is designed?

- A) The code editor is the primary interface — Replit is fundamentally a coding tool where Agent is an optional assistant
- B) The Agent chat is the primary interface — the platform is designed for Agent-first workflows where instructions to Agent replace most code writing; all other zones (workspace panel, editor, preview) are supporting infrastructure organized around the Agent interaction ✅
- C) The output preview is the primary interface — feedback from the running app drives iteration
- D) The workspace panel is the primary interface — file management and project organization are the core workflow activities

**Question 2:** Why is Lite mode often the correct choice for small targeted changes even when Power mode is available?

- A) Lite mode produces better output for small changes — the smaller model is more precise for targeted edits
- B) Lite mode costs significantly less per checkpoint for simple tasks — the mode selection principle is to use the cheapest mode capable for the task; a change-a-button-color request doesn't need a frontier model and using Power or Turbo for it wastes credits that could be better applied to complex tasks ✅
- C) Lite mode is faster because it skips the checkpoint system — smaller models don't create checkpoints
- D) Lite mode is the only mode available on the free Starter plan — mode availability is determined by subscription tier

**Question 3:** What makes Design Mode significantly more cost-efficient than starting from open-ended text prompts?

- A) Design Mode uses a cheaper AI model than the Agent modes — it's processed at a lower cost tier
- B) The visual confirmation step eliminates expensive back-and-forth iterations — "that's not what I meant" revisions are a major source of credit consumption; a visual prototype that's approved before code generation means the Agent builds toward a confirmed target rather than iterating toward a vague goal; Replit data suggests approximately 60% lower credit cost for builds starting with Design Mode ✅
- C) Design Mode generates code faster — reduced processing time lowers the cost per checkpoint
- D) Design Mode bypasses checkpoints — fewer checkpoint charges reduce the total cost per build

**Question 4:** What is the practical function of the checkpoint system for Agent experimentation?

- A) Checkpoints prevent Agent from making changes until you approve each one — they create an approval workflow
- B) Checkpoints are automatic save points after significant Agent changes — they enable safe experimentation because any failed attempt can be rolled back to the last checkpoint; the worst case is losing 10 minutes of Agent work, not losing the working state of the application ✅
- C) Checkpoints are manual saves you create before risky changes — you activate them through a specific command
- D) Checkpoints mark billing events — each checkpoint corresponds to a credit charge

**Question 5:** What is the correct way to handle API keys in Replit, and why?

- A) API keys should be included in comments in the code so Agent can find them — comments are not executed and don't create security risks
- B) API keys belong in the Secrets manager (workspace panel → padlock icon) — not in code; hardcoding keys in code creates security risks and exposes credentials if the Repl is shared or public; Agent should be instructed to reference secrets by name (e.g., "use OPENAI_API_KEY from Secrets") ✅
- C) API keys should be stored in a separate .env file in the file tree — this is the industry standard approach Replit uses
- D) API keys don't need special handling in Replit — the platform automatically encrypts any value that looks like an API key

**Question 6:** When should you escalate from Power mode to Turbo mode?

- A) For all production builds — Turbo mode is the appropriate tier for any app that will have real users
- B) When Power mode specifically failed to produce adequate output on a task — Turbo should be an escalation from Power when Power's output was demonstrably insufficient, not the default for important requests; Turbo's cost premium is significant and defaulting to it wastes credits without proportional quality improvement on tasks Power handles adequately ✅
- C) For any task involving external API integrations — third-party services require Turbo's enhanced reasoning
- D) Whenever the codebase exceeds 1,000 lines — larger codebases require Turbo's larger context window

**Question 7:** What is the core mindset this lesson teaches about Replit's interface?

- A) Master all four zones equally — professional Replit use requires constant switching between all panels
- B) The Agent chat is the center; build the habit of spending most time there — giving precise instructions, using the preview for verification, using the workspace panel for secrets and checkpoints, using the editor for quick manual corrections; everything else is supporting infrastructure and should be accessed when needed, not as a primary workflow ✅
- C) The code editor is still important — the best Replit users combine Agent output with manual coding
- D) The output preview should be open at all times — continuous visual feedback is what enables effective Agent direction

---

## 🔑 Key Takeaways

- Four interface zones: workspace panel (left — files, shell, secrets, checkpoints), code editor (center — verify and occasionally edit), Agent chat (right — primary interface), output preview (bottom/tab — feedback loop)
- Four Agent modes: Lite (cheap, fast, targeted edits), Economy (moderate tasks), Power (complex features, multi-file), Turbo (escalation when Power fails) — use cheapest capable mode
- Mode selection principle: default to cheapest capable; escalate on demonstrated inadequacy
- Design Mode: prototype visual layout before code generation; ~60% cheaper than open-ended prompts by eliminating back-and-forth revisions
- Checkpoints: automatic save points after significant Agent work; access via Version History in workspace panel; enable safe experimentation
- Secrets: API keys belong in Secrets manager (padlock icon), not in code; tell Agent to reference by name
- Shell: direct command-line access for when Agent's high-level control isn't precise enough
- Workflow pattern: Agent chat → preview → workspace panel → editor (in order of frequency)

---

## ➡️ Next Lesson

**Lesson 3 — Your First Real App: From Prompt to Deployed**

*"Interface learned. Lesson 3 takes you through the complete build-to-deploy workflow with a real application — from your first Agent prompt through to a live URL. The lesson that makes the architecture concrete by doing it, start to finish."*
