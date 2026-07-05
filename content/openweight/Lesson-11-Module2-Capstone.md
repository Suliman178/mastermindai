# MastermindAI — Open-Weight AI Models Mastery
## Module 2 — Lesson 11
### "Module 2 Capstone — Your GLM-5.2 System"

---

## 🎯 Goal

By the end of this lesson your GLM-5.2 system is operational — access path configured, cost strategy documented, prompting patterns calibrated to your use case, workflow steps written down. The core idea: knowledge without operational infrastructure produces occasional good results. A documented system produces consistent ones.

---

## 📖 Lesson Text

**Five lessons of GLM-5.2 knowledge. This capstone converts that knowledge into a running system. The distinction matters: a developer who knows GLM-5.2's architecture but hasn't configured access, written their cost rules, or documented their workflow gets inconsistent results. A developer with a documented system gets consistent ones — because the system runs even when they're not thinking about it.**

---

**What "a system" means for GLM-5.2 usage**

A GLM-5.2 system has four operational components:

**Component 1 — Configured access**
Your chosen access path is set up and working. Not "I know how to set it up" — actually configured, API key in place, a test request confirmed working. The access path you chose in L07 is live.

**Component 2 — Written cost rules**
Your thinking mode thresholds are documented. Not in your head — written down where you'll see them before each session. "Default for X, High for Y, Max only for Z." Your context budget rule. Your routing rule for sub-tasks that belong at cheaper tiers.

**Component 3 — Calibrated task description template**
A starting template for your most common task type, with the five components from L08 pre-populated with your typical values. Not a rigid script — a starting point that reduces the cognitive overhead of writing a full task description every time.

**Component 4 — Documented workflow**
Your six-phase workflow (from L10) adapted to your actual task types. Phase 2 (orientation) looks different for someone working in a monorepo vs a microservices architecture. Phase 4 (review) looks different for frontend work vs backend API work. Adapted to your context, not generic.

---

**Building Component 1: configured access**

If your access path isn't configured yet, do it now. The steps depend on your chosen path:

**Z.ai API direct:**
1. Create account at z.ai
2. Navigate to API settings, generate API key
3. Add to your environment: `export ZAISAPI_KEY="your-key"` or your project's `.env`
4. Test: send a simple "Hello" prompt via curl or your preferred HTTP client
5. Confirm the response and note the model identifier string for GLM-5.2

**Cursor custom model:**
1. Open Cursor → Settings → Models
2. Add custom model endpoint: Z.ai's API URL with the GLM-5.2 model identifier
3. Add your API key in the authentication field
4. Test: open a Chat panel, select the custom model, send a test message
5. Confirm it responds and note any Cursor-specific behavior differences

**Claude Code backend:**
1. Locate Claude Code's model configuration (check current documentation — this changes with updates)
2. Point the model endpoint at Z.ai's API
3. Add API key to Claude Code's environment configuration
4. Test with a simple agentic task: "List the files in the current directory"
5. Confirm the response and check token usage in your Z.ai dashboard

**Verification step:** run the same simple task through your configured path and confirm three things — the model responds, the response is from GLM-5.2 (check the model identifier in the response metadata), and the cost appears in your Z.ai dashboard. This catches configuration errors before they affect real work.

---

**Building Component 2: written cost rules**

Write these down — in a notes file, a README, a `.cursorrules` section, wherever you'll actually see them:

```
MY GLM-5.2 COST RULES

Thinking mode:
- Default: boilerplate, simple functions, documentation, format conversion
- High: debugging non-obvious bugs, architectural decisions, code review, 
        security-relevant changes, multi-file refactors
- Max: only when High mode produced inadequate output on a specific task; 
       review the High mode output before escalating

Context budget:
- Include: files being modified + immediate dependencies + one pattern reference
- Exclude: unrelated directories, generated files, lock files, test fixtures 
           unless specifically relevant
- Long sessions: summarize earlier exchanges after 5+ turns rather than 
                 including full history

Routing:
- Local small model (Ollama): boilerplate, documentation, simple Q&A, 
                              format conversion
- GLM-5.2: multi-file changes, complex debugging, long-context analysis, 
           architectural work
- Closed frontier [specify which]: [define your threshold — what tasks 
                                    justify the cost premium for you]
```

This document is the externalization of L09's discipline. Written rules run automatically; remembered rules don't.

---

**Building Component 3: calibrated task description template**

Identify your most common task type and build a starting template. Example for a backend developer:

```
TASK DESCRIPTION TEMPLATE — Backend API Change

TASK: [What specifically to implement/modify — function names, file paths, 
       concrete behavior]

REQUIREMENTS:
- [Specific requirement 1]
- [Specific requirement 2]
- [Add as needed]

CONSTRAINTS:
- Do not modify [authentication/authorization logic/database schema/
                 specific files]
- Follow the same pattern as [existing reference file]
- Preserve all existing [function signatures/API contracts/error formats]

FILES TO TOUCH:
- [File path 1]: [what changes]
- [File path 2]: [what changes]

SUCCESS CRITERION:
- Existing tests pass
- [Specific behavioral test]
- [Specific integration check]

CONTEXT NOTE: [Anything the model needs that isn't in the files — business 
               logic, constraints, known gotchas]
```

Fill in the fixed parts for your domain. Leave the variable parts as prompts. The template reduces the task description from something you construct from scratch to something you fill in — which means you'll do it consistently rather than when you have time.

---

**Building Component 4: documented workflow**

Take the six-phase workflow from L10 and adapt it to your actual context:

```
MY GLM-5.2 WORKFLOW

Phase 1 — Scope (before opening any AI tool):
[Your checklist for what "done" looks like for your task types]

Phase 2 — Orient (read before generating):
[The specific files you check for your codebase: middleware pattern in ___, 
 service structure in ___, route registration in ___]

Phase 3 — Construct:
- Access path: [your configured path]
- Context order: [your standard hierarchy for your codebase type]
- Thinking mode: [from your cost rules]

Phase 4 — Execute and review:
[Your specific review checklist for your domain — what to check that's 
 specific to your codebase's patterns and failure modes]

Phase 5 — Iterate:
[Reminder: targeted task descriptions, not vague re-requests]

Phase 6 — Account:
[Monthly: check Z.ai dashboard, compare to previous month, identify 
          highest-cost request types]
```

The adaptation matters. A workflow documented for "backend Node.js API changes" is more useful than a generic workflow because it tells you exactly which files to check in Phase 2, exactly what to look for in Phase 4, and exactly what your standard context hierarchy is.

---

**The system test**

Once all four components are built, run one complete real task through the full system — not a test task, an actual task from your current work. Evaluate:

- Did the configured access work without friction?
- Did you consult the cost rules before choosing a thinking mode?
- Did the task description template reduce the effort of Phase 3?
- Did the documented workflow guide Phase 2 and Phase 4 without needing to recall the steps from memory?

If any component didn't run automatically, refine it. The system isn't working yet if you have to think about whether to follow it. A working system runs without deliberate activation.

---

**The compounding return**

A GLM-5.2 system built once compounds in two ways:

**Cost compounding:** each week of disciplined mode and context usage is savings that accumulate. At $0.82/task savings over closed frontier, 30 tasks/month × 12 months = nearly $300/year for a solo developer. For a team of five at similar volume, $1,500/year. The system makes this automatic rather than dependent on remembering.

**Quality compounding:** each task description you write using the template trains your task description instincts. After 30 uses, the template is internalized and you write better first-pass task descriptions without consulting it. The system builds the skill it was designed to shortcut.

---

**The mindset:**

A system is how you make good decisions consistently rather than occasionally. Module 2 gave you the decisions to make: which access path, which thinking mode, how to structure context, how to write task descriptions, how to review output. A documented system makes those decisions automatically rather than requiring deliberate recall each time. That's the capstone: not more knowledge, but knowledge converted into reliable infrastructure.

---

## 🎙️ Audio Script

*"Five lessons of GLM-5.2 knowledge. This capstone converts that knowledge into a running system. A developer who knows the architecture but hasn't configured access, written their cost rules, or documented their workflow gets inconsistent results. A documented system gets consistent ones — because it runs even when you're not thinking about it.*

*Four components. Component one: configured access. Not 'I know how to set it up' — actually configured, API key in place, a test request confirmed working. Component two: written cost rules. Your thinking mode thresholds documented where you'll see them — default, High, Max thresholds, context budget rule, routing rule. Written rules run automatically. Remembered rules don't. Component three: calibrated task description template. A starting point for your most common task type with the five components pre-populated. Reduces task description from something you construct from scratch to something you fill in — which means you'll do it consistently. Component four: documented workflow. The six phases from Lesson 10 adapted to your actual codebase type — which files to check in Phase 2, what to look for in Phase 4, your standard context hierarchy.*

*The system test: run one complete real task through all four components. Did each component run without friction? If you had to think about whether to follow it — the system isn't working yet.*

*Two compounding returns. Cost: at $0.82 per task savings over closed frontier, thirty tasks per month for twelve months is nearly $300 per year for a solo developer. The system makes this automatic. Quality: each task description written using the template trains your instincts. After thirty uses, the template is internalized.*

*A system is how you make good decisions consistently rather than occasionally. This capstone converts the decisions you learned to make into reliable infrastructure."*

---

## 🖥️ Visual Guide

**Screen 1:** Four system components — Configured Access, Written Cost Rules, Task Description Template, Documented Workflow — shown as four interlocking pieces.

**Screen 2:** Component 2 — the cost rules document shown as a filled-in template, with annotations on why each rule is written rather than remembered.

**Screen 3:** Component 3 — the task description template with the five components labeled and the variable vs fixed fields distinguished.

**Screen 4:** Component 4 — the adapted workflow showing how Phase 2 and Phase 4 look different for different codebase types.

**Screen 5:** The system test checklist — four questions, each testing whether a component runs automatically.

**Screen 6:** The compounding return — cost savings timeline and quality improvement curve shown over 12 months.

**Screen 7:** *"Good decisions consistently."* Pause. *"Not occasionally."* Pause. *"That's what the system produces."*

---

## 💪 Exercise — Build the System

**This exercise is the lesson. Complete all four components before moving on.**

**Part 1 — Configure access:** Set up your chosen access path, run a test request, confirm it appears in your Z.ai dashboard. Don't proceed until this works.

**Part 2 — Write cost rules:** Document your thinking mode thresholds, context budget rule, and routing rules. Put them somewhere you'll see them before each session.

**Part 3 — Build your template:** Write a task description template for your most common task type. Fill in all five components with your standard values. Test it on a real task.

**Part 4 — Document your workflow:** Adapt the six-phase workflow to your actual codebase. Specify which files to check in Phase 2, what to look for in Phase 4.

**Part 5 — The Decision Moment:** Run a complete real task through the full system. After it's done: which component most reduced the cognitive overhead of the task? That's the component whose absence was costing you the most before this lesson.

---

## ✅ Quiz

**Question 1:** What is the distinction between having GLM-5.2 knowledge and having a GLM-5.2 system?

- A) Knowledge covers the theory; a system covers the practical implementation — systems are for advanced users who have already mastered the knowledge layer
- B) Knowledge produces occasional good results when deliberately applied; a documented system produces consistent results because it runs automatically rather than requiring deliberate recall at each decision point ✅
- C) Knowledge is individual; a system is team-level — systems only add value when multiple developers share the same configuration and workflow
- D) Knowledge is free; systems require paid tool integrations — the system components each require commercial software beyond the base GLM-5.2 API

**Question 2:** Why should cost rules be written down rather than kept in memory?

- A) Written rules are required by Z.ai's terms of service — documented usage policies must be maintained for enterprise accounts
- B) Written rules run automatically — a remembered rule requires deliberate recall at every decision point, which means it gets bypassed when you're focused on the task; a written rule visible before each session runs without deliberate activation ✅
- C) Written rules are more accurate — the act of writing forces precision that memory-based rules lack
- D) Written rules enable team sharing — the primary value is coordination across multiple developers, not individual consistency

**Question 3:** What is the purpose of the task description template in Component 3?

- A) To restrict what requests GLM-5.2 will accept — the template enforces the API's required input format
- B) To reduce task description from something constructed from scratch to something filled in — ensuring the five components appear consistently on every request rather than only when you have time to construct them fully ✅
- C) To automatically select the appropriate thinking mode — the template's structure signals to GLM-5.2 which mode to use without explicit specification
- D) To satisfy GLM-5.2's minimum input requirements — the model produces lower quality output when the prompt doesn't follow a structured format

**Question 4:** Why does the workflow documentation need to be adapted to your specific codebase type rather than used generically?

- A) Generic workflows violate GLM-5.2's usage guidelines — customization is required by the license terms
- B) The specific files to check in Phase 2 and the specific failure modes to review for in Phase 4 depend on your codebase's structure and patterns — a generic workflow requires recall; an adapted workflow runs automatically because it tells you exactly what to do in your context ✅
- C) Generic workflows are slower — adapted workflows reduce token count by eliminating irrelevant phase steps
- D) Adaptation is required for team use — generic workflows can only be used by solo developers

**Question 5:** What does the system test evaluate, and what does a failed test indicate?

- A) It evaluates whether GLM-5.2's output meets quality standards for your use case — a failed test means the model needs to be replaced with a different access path
- B) It evaluates whether each component runs without friction — if you have to think about whether to follow any component, the system isn't working yet and that component needs refinement until it runs automatically ✅
- C) It evaluates the cost efficiency of the session — a failed test means the session exceeded the monthly budget threshold
- D) It evaluates whether the task description template produces correct output — a failed test means the template needs to be rebuilt from scratch

**Question 6:** How does the task description template produce a quality compounding return over time?

- A) The template improves GLM-5.2's output quality directly — the model learns from template-formatted inputs and produces progressively better results
- B) Each task description written using the template trains your instincts — after 30 uses the template is internalized, meaning you write better first-pass task descriptions without consulting the template even on task types it wasn't designed for ✅
- C) The template accumulates your historical task descriptions — the growing library of past requests improves future retrieval and reduces writing time
- D) Templates enable fine-tuning — the structured format allows your task history to be used as fine-tuning data for a customized GLM-5.2 variant

**Question 7:** What is the core purpose of the Module 2 capstone?

- A) To assess whether learners have retained the Module 2 content — the capstone functions as a knowledge evaluation before Module 3
- B) To convert knowledge into operational infrastructure — the decisions learned across Module 2 (access path, thinking mode, context structure, workflow phases) become a documented system that runs automatically rather than requiring deliberate recall ✅
- C) To introduce advanced GLM-5.2 features not covered in the preceding lessons — the capstone reveals capabilities withheld until learners demonstrated foundational competency
- D) To establish team coordination protocols — the capstone focuses on multi-developer GLM-5.2 usage patterns that don't apply to individual developers

---

## 🔑 Key Takeaways

- A documented system produces consistent results; knowledge produces occasional ones — the distinction is whether good decisions run automatically or require deliberate activation
- Four components: Configured Access (working, tested, verified in dashboard), Written Cost Rules (thinking mode thresholds, context budget, routing — visible before each session), Task Description Template (five components pre-populated for your most common task type), Documented Workflow (six phases adapted to your specific codebase)
- Written rules beat remembered rules because they run without deliberate activation — the same principle as `.cursorrules` from the Cursor Mastery course
- The system test: run one complete real task through all four components — if any component required deliberate thought to follow, it needs refinement
- Cost compounding: automatic discipline on mode and context accumulates ~$0.82/task savings over closed frontier; at 30 tasks/month × 12 months = ~$300/year solo, more for teams
- Quality compounding: template usage trains task description instincts; after ~30 uses the template is internalized and you write better first-pass descriptions without consulting it
- The capstone goal: knowledge converted to infrastructure — decisions made once, encoded in the system, running automatically from now on

---

## ➡️ Next Lesson

**Lesson 12 — DeepSeek: The Model That Changed the Conversation**

*"Module 2 complete. Module 3 broadens the lens — the full open-weight landscape beyond GLM-5.2. Lesson 12 starts with DeepSeek: the Chinese AI lab whose R1 model in early 2025 shocked the AI industry by achieving frontier-level reasoning at a fraction of the training cost, and whose subsequent releases have kept it at the forefront of the open-weight landscape. What makes DeepSeek distinctive, when to use it instead of GLM-5.2, and the architecture decisions behind its efficiency."*
