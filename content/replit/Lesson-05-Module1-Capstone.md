# MastermindAI — Replit Mastery
## Module 1 — Lesson 5
### "Module 1 Capstone — Your Replit Foundation System"

---

## 🎯 Goal

By the end of this lesson your Replit foundation is operational — access configured, mode decision rules documented, specification templates ready, your course project defined. The core idea: the four lessons of Module 1 gave you the mental models. This capstone encodes them as infrastructure so they run automatically, not when you remember to apply them.

---

## 📖 Lesson Text

**Module 1 covered what Replit is, how the interface works, the complete build-to-deploy workflow, and how to write specifications that produce efficient Agent output. These four things form a system when they're documented and accessible. When they exist only as remembered knowledge, they apply inconsistently. This capstone builds the system.**

---

**What Module 1 built**

**Lesson 1** gave you the five-layer Replit architecture: Cloud IDE → Agent → Hosting → Database → Integrations. You understand why Replit behaves as it does — Agent builds end-to-end across all layers, not just at the file level.

**Lesson 2** gave you the four-zone interface map and the four Agent modes (Lite, Economy, Power, Turbo) with their cost-capability trade-offs. You know where everything lives and which mode to use for which task.

**Lesson 3** gave you the build-to-deploy workflow: specify → Design Mode → review → build → review loop → deploy. You've done it once with a real app.

**Lesson 4** gave you the specification hierarchy (Project → Feature → Correction) and the five specification patterns (constraint, not-change, location, success conditions, what-vs-how).

---

**The foundation system: five components**

**Component 1 — Configured access and plan decision**

Document your access decision:

```
MY REPLIT PLAN

Current plan: [Starter / Core / Pro]
Monthly credits included: [$25 / $100 / custom]
Spending limit set: [yes/no — always yes]
Alert threshold: [$X will trigger review of Agent usage]

Plan upgrade trigger:
I'll upgrade to [Core/Pro] when: [specific condition — e.g., building more than 2 projects per month, or when a specific project needs always-on deployment]
```

If you're on the free Starter plan, set a spending limit now (workspace settings → billing → spending limits) before any Agent usage.

**Component 2 — Mode decision rules**

Your personal mode decision guide:

```
MY AGENT MODE RULES

LITE MODE for:
- Color, font, text, layout tweaks
- Label and copy changes  
- Small single-file targeted edits
- Any change I can describe in one sentence

ECONOMY MODE for:
- Adding a new section to an existing component
- Moderate styling changes across a file
- Simple boilerplate additions

POWER MODE for:
- New complete features
- Multi-file changes
- Non-obvious bugs requiring codebase reasoning
- Anything that requires Agent to understand the whole app

TURBO MODE only when:
- Power mode produced specifically inadequate output
- I can name exactly what Power mode missed

DEFAULT: Power mode for new work, Lite for small corrections
```

**Component 3 — Specification templates**

Keep these templates accessible (in a notes file, a Repl dedicated to documentation, or wherever you'll find them before a build):

**Project specification template:**
```
PROJECT: [Name]
PURPOSE: [What it does in one sentence]
PRIMARY USER: [Who uses it]
CORE FEATURES: [3-5 bullet points]
UI STYLE: [Minimal/bold/professional/playful — with reference if possible]
TECH STACK: [Leave to Agent / React + Node / Python Flask / etc.]
CONVENTIONS: [Any specific patterns to follow]
OUT OF SCOPE: [What this project is NOT]
```

**Feature specification template:**
```
FEATURE: [Name]
PURPOSE: [What it does]
INPUTS: [What the user provides]
OUTPUTS: [What the user sees/gets]
VALIDATION: [Rules that apply]
EDGE CASES: [What happens when things go wrong]
SUCCESS CONDITIONS:
This feature is complete when:
- [Condition 1]
- [Condition 2]
- [Condition 3]
DON'T CHANGE: [What this feature must not affect]
```

**Correction template:**
```
ISSUE: [Specific description of what's wrong]
EXPECTED: [What should happen]
ACTUAL: [What is happening]
LOCATION: [Specific file, component, or visual element]
FIX: [What needs to change — behavior, not implementation]
DON'T TOUCH: [Adjacent code that must not change]
```

**Component 4 — Your course project**

Define the app you'll build throughout this course — the project that will be your running example as each module introduces new techniques.

```
MY COURSE PROJECT

App name: [Name]
What it does: [One paragraph]
Primary user: [Who]
Core features (5-7):
1.
2.
3.
4.
5.

Why I'm building this: [Personal or professional motivation]
Module 1 MVP scope: [The simplest version that demonstrates the core value]
```

The Module 1 MVP scope is important: scope your first build to be achievable in one or two Agent sessions. Modules 2-5 will add complexity.

**Component 5 — Spending awareness setup**

Before any build:
- [ ] Spending limit configured in billing settings
- [ ] Alert threshold set (email notification when approaching limit)
- [ ] Dashboard bookmarked: replit.com/account/billing

After each significant build session:
- [ ] Check credits used vs expected
- [ ] Note which tasks consumed the most credits
- [ ] Identify which tasks could have been done in a cheaper mode

This takes 2 minutes and prevents the most common Replit frustration: unexpected charges.

---

**The first build of your course project**

Use the specification templates to define your course project's Module 1 MVP:

1. Fill in the project specification template
2. Identify the single most important feature for the MVP
3. Fill in the feature specification template for that feature
4. Open Replit and paste the project specification as your opening context
5. Ask Agent to build the MVP feature, requesting Design Mode first

At the end of the session, you have: a deployed MVP, your first checkpoint history, and the data from one real build to calibrate your specifications for Module 2.

---

**The Module 1 system test**

After completing the first course project build, evaluate:

- Did the specification templates produce better output than your Lesson 3 build (which had no template)?
- Which mode did you use most? Did you escalate any Lite → Power → Turbo correctly?
- Did the checkpoint system save you from any mistakes?
- What did you add to the "don't change" constraints that you wish you'd included upfront?

These four evaluations are the data that calibrates your Module 2 approach.

---

**The mindset:**

A foundation system is not documentation for its own sake. It's the set of decisions made once and encoded so they run automatically. The mode decision rules mean you never have to think "which mode should I use?" again — you consult the rule. The specification templates mean you never start a build without complete specification context. The spending awareness setup means credit overages are caught before they compound. These systems free your cognitive attention for the work itself rather than the meta-decisions around the work.

---

## 🎙️ Audio Script

*"Module 1 gave you four mental models. This capstone encodes them as infrastructure. When mental models exist only as remembered knowledge, they apply inconsistently. When they're documented and accessible, they run automatically.*

*Five foundation components. Configured access and plan decision: document your current plan, credits, spending limit, and upgrade trigger. Mode decision rules: write down what goes in Lite, Economy, Power, and Turbo — make the default explicit. Specification templates: project, feature, and correction templates kept accessible before every build. Your course project: define the app you'll build throughout all five modules, with a Module 1 MVP scope. And spending awareness setup: limit and alert configured, dashboard bookmarked, post-session credit check habit.*

*The first build of your course project using the templates. Project specification as the opening context. Design Mode first. One core feature as the MVP. At session end: a deployed MVP, your first checkpoint history, and real data to calibrate Module 2.*

*Four evaluation questions after the build. Did the templates produce better output than Lesson 3? Which mode did you use most, and did escalation work correctly? Did checkpoints save you from anything? What not-change constraints do you wish you'd included upfront?*

*A foundation system frees your cognitive attention for the work itself. Mode decisions, specification structure, spending awareness — these run automatically. What remains is the work."*

---

## 🖥️ Visual Guide

**Screen 1:** Five foundation components — Access, Mode Rules, Templates, Course Project, Spending Awareness — as a system checklist.

**Screen 2:** Mode decision rules formatted as a quick-reference card.

**Screen 3:** Three specification templates — project, feature, correction — in fill-in format.

**Screen 4:** Course project definition template — what to fill in before Module 2.

**Screen 5:** Spending awareness setup — spending limit, alert threshold, dashboard bookmark, post-session check.

**Screen 6:** The four Module 1 system evaluation questions.

**Screen 7:** *"Decisions made once, encoded so they run automatically."* Pause. *"That's what frees attention for the work."*

---

## 💪 Exercise — Build the Foundation

**This exercise is the lesson.**

**Part 1 — Configure access:** Set a spending limit in billing settings now, before any Agent usage. Document your plan tier and included credits.

**Part 2 — Write your mode rules:** Complete the mode decision rules template for your specific use cases. Make the escalation condition for Turbo mode specific — what exactly would Power mode's output need to look like for you to escalate?

**Part 3 — Save your templates:** Copy the three specification templates to a location you'll access before builds — a notes app, a dedicated Replit documentation project, or wherever you keep reference materials.

**Part 4 — Define your course project:** Complete the course project template. Write the Module 1 MVP scope — the simplest version that demonstrates the app's core value in one or two Agent sessions.

**Part 5 — The Decision Moment:** Build the Module 1 MVP of your course project using your project specification template as the opening context. After the build: check your credits, evaluate the four system test questions, and write one sentence about what you'll change in Module 2. That sentence is the most valuable output of Module 1.

---

## ✅ Quiz

**Question 1:** What is the practical difference between having mode decision rules "in your head" vs documented in a reference card?

- A) Documented rules are more accurate — written rules contain more nuance than remembered rules
- B) Documented rules run consistently; remembered rules apply only when you actively think about them — under build pressure, you default to habits; having mode decision rules in an accessible document means the decision is made by consulting the rule rather than by impulse or habit; this is particularly important for the "use Lite for small changes" discipline that prevents credit waste ✅
- C) Documented rules are required by Replit's terms of service for professional use
- D) Documented rules enable team coordination — written rules can be shared across team members

**Question 2:** Why is the "Module 1 MVP scope" specifically important in the course project definition?

- A) The MVP scope determines which Agent mode can be used — complex apps require Turbo mode
- B) Starting with a deliberately scoped MVP means the first build is achievable in one or two Agent sessions, producing a deployed result and real usage data to calibrate Module 2; trying to build the full app in Module 1 produces an incomplete build and no deployable result to build on ✅
- C) The MVP scope sets a credit budget — Replit charges differently for MVP and full builds
- D) An MVP scope unlocks Design Mode — design mode requires a clear MVP definition before activation

**Question 3:** What does the spending awareness setup prevent, and why should it be configured before any Agent usage?

- A) It prevents Agent from using Power mode by default — the spending limit routes all Agent usage to Lite
- B) It prevents unexpected charges from compound credit overages — credits deplete before you notice, triggering pay-as-you-go billing that can compound quickly; configuring alerts and spending limits before usage means you're notified before overages accumulate rather than discovering them on the monthly bill ✅
- C) The setup prevents Agent from making changes without approval — spending limits activate a checkpoint-approval workflow
- D) It prevents subscription auto-renewal — spending limits must be set to control monthly subscription costs

**Question 4:** In the correction specification template, what is the "DON'T TOUCH" field for?

- A) It lists files that Agent doesn't have permission to access — a security control
- B) It specifies adjacent code that must not be changed — Agent has a tendency to refactor surrounding code when making targeted fixes; explicitly listing what must not change prevents Agent from "improving" code that was working correctly while fixing the reported issue; this is the most commonly missed element in correction prompts ✅
- C) It marks deprecated code that should be removed rather than modified
- D) It identifies code that requires human review rather than Agent modification

**Question 5:** What four questions does the Module 1 system test ask, and what do the answers produce?

- A) Whether to upgrade plans, which features to build in Module 2, whether to switch to a competitor tool, and what your daily credit budget should be
- B) Did templates produce better output than Lesson 3 (template value), which mode was used most and whether escalation worked (mode calibration), did checkpoints save any mistakes (checkpoint value), and what not-change constraints should have been included (specification gap) — the answers calibrate your approach for Module 2 based on real build data rather than theory ✅
- C) How long the build took, how many checkpoints were created, whether the deployment succeeded, and how many users tested the MVP
- D) The technical stack quality, the UX design quality, the code quality, and the deployment performance

**Question 6:** What makes the "feature specification template" more valuable than writing a feature description from scratch each time?

- A) Templates are processed faster by Agent — structured input reduces Agent's response time
- B) The template ensures all six specification elements (purpose, inputs, outputs, validation, edge cases, success conditions) are covered; writing from scratch often omits edge cases and success conditions, which are the elements most likely to produce ambiguous Agent output; consistent template use builds specification quality as a habit rather than relying on remembering to include every element ✅
- C) Templates enable template-sharing — Replit has a community template library for feature specifications
- D) Templates reduce credit consumption — structured prompts cost fewer credits than prose prompts

**Question 7:** What is the core mindset this capstone teaches?

- A) The capstone is primarily a review — its value is consolidating Module 1 knowledge before building
- B) Foundation systems convert mental models into infrastructure that runs automatically — mode decision rules, specification templates, spending awareness, and a defined project mean you're making decisions once rather than repeatedly under pressure; the cognitive attention freed by not having to decide "which mode" or "did I specify this correctly" goes toward the work itself; that's the compounding return on Module 1's investment ✅
- C) The capstone is optional — experienced builders don't need documentation systems
- D) The foundation system is static — once built, it should not be changed

---

## 🔑 Key Takeaways

- Module 1 built: five-layer architecture (L1), four-zone interface + mode rules (L2), build-to-deploy workflow (L3), specification hierarchy and patterns (L4)
- Five foundation components: configured access + plan decision, mode decision rules, specification templates (project/feature/correction), course project definition, spending awareness setup
- Mode rules written down: Lite (targeted single-file edits), Economy (moderate additions), Power (complex features), Turbo (only when Power specifically failed)
- Specification templates ensure all elements are covered: Purpose, Inputs, Outputs, Validation, Edge Cases, Success Conditions, Don't Change
- Course project: define once, build throughout the course; Module 1 MVP scope achievable in 1-2 sessions
- Spending awareness: spending limit + alert threshold before any Agent use; 2-minute post-session credit check
- Module 1 system test: four evaluation questions that calibrate Module 2 approach with real data
- Foundation systems free cognitive attention for the work by automating recurring decisions

---

## ➡️ Module 2 Preview

**Module 2 — Building With Agent**

*"Foundation complete. Module 2 goes deeper on everything that happens inside Agent sessions: Design Mode as a workflow discipline, debugging complex issues without excessive credits, iteration strategies that converge rather than spiral, database setup and schema design, and the cost management techniques that keep production builds economically viable."*
