# MastermindAI — Replit Mastery
## Module 1 — Lesson 3
### "Your First Real App — From Prompt to Deployed"

---

## 🎯 Goal

By the end of this lesson you'll have built and deployed a real working web application in Replit — start to finish. The core idea: the complete workflow (prompt → Agent builds → you review → refine → deploy) must be experienced before it can be understood. This lesson makes the architecture from Lesson 1 and the interface from Lesson 2 concrete through doing.

---

## 📖 Lesson Text

**The most important thing to understand about building in Replit is that the workflow is a loop, not a line. You don't write a perfect prompt, Agent produces a perfect app, and you click deploy. The real workflow is: prompt → Agent builds → you review the output → identify what's wrong or missing → give Agent specific instructions → Agent adjusts → repeat until the app does what you want. The faster you internalize this loop, the more effective your Replit sessions become.**

---

**Choosing your first app**

For a first build, the right app has these characteristics:
- Single clear purpose (one thing it does well)
- Visual output (you can see immediately whether it's working)
- No external API dependencies (no keys to manage in the first session)
- Achievable in one Agent session

Good first-app candidates:
- A personal expense tracker
- A habit tracker with a simple checklist
- A timer or countdown app
- A simple quiz or flashcard tool
- A contact form that collects submissions

The lesson will walk through a habit tracker as the example. You can substitute any simple single-purpose app.

---

**Phase 1: Specifying before prompting**

Before typing anything to Agent, spend 2-3 minutes specifying what you want. This is the most valuable time investment in any Replit build.

Answer these three questions in writing:

**1. What does the app do?**
Not "I want a habit tracker." Be specific: "A web app where I can add daily habits I want to track, check them off each day, and see a simple weekly progress view showing which habits I completed each day."

**2. What does the user experience look like?**
Walk through the flow from the user's perspective: "The user lands on a clean page with their habit list. Each habit has a checkbox for today. There's an 'Add habit' button at the top. A weekly view shows a simple table — habits as rows, days as columns — with a checkmark where the habit was completed."

**3. What does success look like?**
"I can add a habit, mark it complete today, and see it reflected in the weekly view. The data persists if I refresh the page."

These three answers become your opening Agent prompt.

---

**Phase 2: The opening prompt**

Your opening prompt should contain the answers to the three specification questions. This is not a request — it's a brief.

**Weak opening prompt:**
*"Build me a habit tracker app."*

**Strong opening prompt:**
*"Build a web habit tracker app with the following specifications:*

*Core functionality: Users can add daily habits to a list. Each habit has a checkbox to mark it complete for today. A weekly view shows which habits were completed each day of the current week.*

*User experience: Clean, simple interface. Habit list on the main page with today's checkboxes. 'Add habit' button at the top. Weekly progress table below the habit list — habits as rows, Monday through Sunday as columns, checkmark emoji where the habit was completed that day.*

*Technical requirements: Data should persist on refresh (use localStorage for now). No login required — single-user app. Mobile-friendly layout.*

*Start with Design Mode to show me the visual layout before writing code."*

Notice the last line: requesting Design Mode first. This confirms the visual layout before Agent spends credits on code.

---

**Phase 3: Reviewing Design Mode output**

Agent will enter Design Mode and show you a visual mockup. Review it against your specification:

- Is the layout close to what you described?
- Are the main elements present (habit list, checkboxes, weekly table)?
- Is anything missing that was in your specification?

Provide specific feedback before approving: "Looks good but the weekly table should be below the habit list, not above it." or "This is close — can you make the habit checkboxes larger for easier tapping on mobile?"

Once you're satisfied, approve the design. Now Agent writes the code.

---

**Phase 4: Watching Agent build**

After approving the design, Agent will write the code. What to watch:

**Checkpoint markers:** you'll see checkpoints appear in the Agent chat as Agent completes phases. Each checkpoint is a safe rollback point.

**The output preview:** refresh it periodically to see the app taking shape. Don't interrupt Agent mid-build for minor issues — note them and address them in the next iteration.

**Agent's comments:** Agent often explains what it's doing. Read these to understand the approach it took.

When Agent signals it's done (usually "I've built the habit tracker app" or similar), review the result in the output preview.

---

**Phase 5: The review loop**

Open the preview and test the app against your specification:

- Can you add a habit?
- Can you check it off?
- Does the weekly view update?
- Does data persist on refresh?

For each issue, write a specific targeted instruction:

*"The 'Add habit' button isn't working — clicking it doesn't add a new habit to the list. Fix this."*

NOT: *"Something is broken."*

The specificity of your bug reports determines how efficiently Agent fixes them. Specific → one iteration. Vague → multiple iterations, more credits.

Use Lite mode for small fixes. Use Power mode for anything that requires reasoning about the whole app.

---

**Phase 6: Deploying**

Once the app works as specified, deploy it to get a live URL.

**For a simple static app:**
1. Click the Deploy button (usually in the top-right of the editor or workspace panel)
2. Choose deployment type: **Static** for frontend-only apps, **Autoscale** for apps with a backend
3. Follow the prompts — Replit handles the rest
4. You get a public URL at `your-repl-name.repl.co` (or your custom domain if configured)

**For this habit tracker:** it's a frontend app using localStorage, so Static deployment is appropriate.

The deploy process takes 1-3 minutes. Once complete, test the deployed URL — sometimes behavior differs between the development preview and the deployed version, particularly around routing.

---

**What you learned from doing**

After completing this first build, you've experienced:

- The specification-first approach and why it matters
- How Design Mode reduces revision cycles
- What Agent's checkpoint system looks like in practice
- The review loop (build → review → fix → review)
- The difference between specific and vague bug reports
- Deployment from within the same platform

These are the core Replit workflow skills. Modules 2, 3, and 4 go deeper on each of them.

---

**The mindset:**

The first build is always the most instructive, but not because it produces perfect output. It's instructive because it shows you where your specifications were vague, what Agent handles well, what surprises you about the workflow, and what questions you have. Those observations are the input to getting better. After your first build, you know exactly what to improve in your second.

---

## 🎙️ Audio Script

*"The Replit workflow is a loop, not a line. You don't write a perfect prompt and get a perfect app. The real workflow: prompt, Agent builds, you review, identify what's wrong or missing, give specific instructions, Agent adjusts, repeat. The faster you internalize this loop, the more effective your sessions.*

*Phase 1: specify before prompting. Two to three minutes answering three questions in writing. What does the app do — specifically, not vaguely. What does the user experience look like — walk through the user's journey. And what does success look like — how do you know it's done. These answers become your opening prompt.*

*Phase 2: the opening prompt. Not 'build me a habit tracker' — a full brief. Core functionality, user experience, technical requirements. End with 'start with Design Mode to show me the visual layout before writing code.'*

*Phase 3: review Design Mode output. Is the layout close to your specification? Provide specific feedback before approving. Once satisfied, Agent writes the code.*

*Phase 4: watch Agent build. Checkpoint markers appear as Agent completes phases. Don't interrupt mid-build for minor issues — note them, address in the next iteration.*

*Phase 5: the review loop. Test every requirement in your specification. Write specific bug reports — 'the add button doesn't add a new habit' not 'something is broken.' Specificity determines efficiency.*

*Phase 6: deploy. Static for frontend-only, Autoscale for apps with a backend. One to three minutes, you get a public URL.*

*The first build is the most instructive — not because it produces perfect output, but because it shows you where your specifications were vague and what questions you have. Those observations are the input to getting better."*

---

## 🖥️ Visual Guide

**Screen 1:** The Replit workflow loop — prompt → build → review → fix → review → deploy — shown as a cycle, not a line.

**Screen 2:** Three specification questions — what does it do, what's the UX, what's success — with weak vs strong example for each.

**Screen 3:** Weak vs strong opening prompt — the habit tracker example, annotated.

**Screen 4:** Design Mode review checklist — what to look for before approving.

**Screen 5:** The review loop — testing against specification, writing specific vs vague bug reports.

**Screen 6:** Deployment types — Static vs Autoscale vs Reserved VM — when to use each.

**Screen 7:** *"After your first build, you know exactly what to improve in your second."*

---

## 💪 Exercise — Build Your First App

**This exercise is the lesson.**

**Part 1 — Specify:** Choose your first app (the habit tracker or something of similar scope). Answer all three specification questions in writing before opening Replit.

**Part 2 — Prompt:** Write your opening prompt incorporating all three specification answers. Include the Design Mode request at the end.

**Part 3 — Review and Approve Design:** Review the Design Mode output against your specification. Provide specific feedback. Approve when close enough.

**Part 4 — Build and Review Loop:** Let Agent build. Test every requirement in your specification. Write specific bug reports for anything that doesn't work. Iterate until the core functionality is working.

**Part 5 — Deploy and Reflect:** Deploy the app and get a live URL. Then answer: what did Agent handle better than expected? What required more iterations than expected? What specification question did you answer too vaguely? Those three answers are your second-build improvements.

---

## ✅ Quiz

**Question 1:** What is the most important pre-build step that directly determines build efficiency?

- A) Choosing the right Agent mode before starting — mode selection determines output quality
- B) Writing the three-question specification before prompting — answering what the app does, what the UX looks like, and what success looks like prevents vague prompts that lead to expensive Agent revision loops; the specification investment takes 2-3 minutes and saves multiple Agent sessions ✅
- C) Starting with a template — using Replit's templates eliminates the need for a detailed specification
- D) Setting a spending limit before the session — credit management is the most important pre-build activity

**Question 2:** Why does the lesson recommend requesting Design Mode at the end of the opening prompt?

- A) Design Mode is required before Agent can write code — it's a mandatory first step in Replit's workflow
- B) Visual layout confirmation before code generation eliminates the most expensive source of iteration — "that's not what I meant" revisions after code is written cost more credits than adjusting a visual mockup before code generation; design confirmation is free iteration, code iteration is paid iteration ✅
- C) Design Mode produces higher quality code — visual prototyping improves the underlying code generation
- D) Design Mode is the cheapest mode — requesting it first minimizes initial session costs

**Question 3:** What is the critical difference between an effective and ineffective bug report to Agent?

- A) Effective bug reports are shorter — brevity forces Agent to reason about what the problem is
- B) Effective bug reports are specific about what's broken and how — "the Add button doesn't add a new habit to the list" tells Agent exactly which element, exactly what it should do, and that it's not doing it; vague reports like "something is broken" require Agent to investigate, producing multiple diagnostic checkpoints before fixing, which consumes more credits ✅
- C) Effective bug reports include code snippets — Agent performs better when you show it the problematic code
- D) Effective bug reports use technical terminology — domain-specific language produces better Agent debugging

**Question 4:** When should you use Static deployment vs Autoscale?

- A) Static is for newer apps, Autoscale is for apps that have been running for 30+ days
- B) Static is for frontend-only apps with no backend server component — apps that run entirely in the user's browser; Autoscale is for apps with a backend (server-side code, database queries, API endpoints) that needs to respond to requests; deploying a frontend-only app as Autoscale wastes compute and increases cost ✅
- C) Static deployment is free while Autoscale requires a paid plan — the difference is cost, not technical capability
- D) Autoscale is always preferable — it handles both frontend and backend and Static's limitations make it unsuitable for most apps

**Question 5:** Why should you not interrupt Agent mid-build for minor issues?

- A) Interrupting Agent causes the session to restart, losing all progress
- B) Agent builds toward a coherent state — interrupting for minor issues causes it to address those issues in isolation, potentially introducing inconsistencies; minor issues noted and addressed in the next iteration are resolved more cleanly than issues raised mid-build; the preview provides continuous visibility, so you can observe progress without intervening ✅
- C) Mid-build interruptions cost double the credits — Replit charges a penalty for session interruptions
- D) Agent cannot process instructions while building — the interface is locked during Agent's build phase

**Question 6:** What three observations after the first build are "input to getting better"?

- A) Total credit cost, build time, and number of Agent sessions used — quantitative metrics drive improvement
- B) What Agent handled better than expected, what required more iterations than expected, and what specification question was answered too vaguely — these post-build reflections identify the specific improvements that would make the second build faster and cheaper; the first build is valuable for calibrating your specification quality and Agent expectation ✅
- C) Number of checkpoints created, lines of code generated, and deployment success rate — technical metrics indicate build quality
- D) User feedback, load time, and mobile compatibility — product quality metrics determine whether the build was successful

**Question 7:** What is the core mindset this lesson teaches about the Replit build workflow?

- A) Perfecting the opening prompt eliminates the need for a review loop — a sufficiently detailed first prompt produces production-ready output
- B) The workflow is a loop, not a line — the cycle of prompt → build → review → specify improvements → iterate is the expected pattern, not a failure mode; the faster you internalize this loop and focus on specific iteration rather than trying to get everything right in the first prompt, the more efficient your builds become ✅
- C) Agent handles specification — vague prompts are fine because Agent asks clarifying questions
- D) Deployment should happen only after many iterations — early deployment introduces risk

---

## 🔑 Key Takeaways

- The Replit workflow is a loop: prompt → Agent builds → review → specific improvements → iterate → deploy
- Three specification questions before every prompt: what does the app do (specifically), what's the UX (walk the user journey), what's success (how do you know it's done)
- Opening prompt = specification brief: core functionality + UX + technical requirements + "start with Design Mode"
- Design Mode first: visual confirmation eliminates the most expensive revision source before any code is written
- Watch Agent build: checkpoint markers appear, don't interrupt for minor issues, note and address in next iteration
- Effective bug reports: specific (what's broken + how + where) not vague ("something doesn't work")
- Mode for bug fixes: Lite for small targeted fixes; Power for bugs requiring reasoning about the whole app
- Deployment types: Static (frontend-only), Autoscale (backend), Reserved VM (always-on)
- First build insight: what Agent handled well, what required more iteration, what specification was too vague — these three observations drive improvement

---

## ➡️ Next Lesson

**Lesson 4 — Prompting Agent Effectively — Specification as the Core Skill**

*"First build complete. Lesson 4 goes deep on the primary Replit skill: writing specifications and prompts that produce accurate, efficient Agent output. The difference between a $5 build and a $50 build for the same app is almost entirely prompt quality — and this lesson teaches the specific patterns that close that gap."*
