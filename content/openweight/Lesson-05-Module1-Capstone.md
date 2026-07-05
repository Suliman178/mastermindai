# MastermindAI — Open-Weight AI Models Mastery
## Module 1 — Lesson 5
### "Module 1 Capstone — Building Your Personal Model Selection Framework"

---

## 🎯 Goal

By the end of this lesson you'll have a written, personal model selection framework — a repeatable decision process that applies everything from Module 1 to any model selection choice you'll face. The core idea: a framework you've written down and applied once is worth more than four lessons of knowledge that stays abstract.

---

## 📖 Lesson Text

**Module 1 gave you four tools: what open-weight means (L1), the six decision dimensions (L2), how to orient in the landscape (L3), and how to read benchmark claims (L4). A framework integrates those tools into a single, repeatable process. This lesson builds that process and then makes you use it.**

---

**What a model selection framework is and isn't**

A model selection framework is not a formula that produces a single correct answer. AI model capabilities, pricing, and availability change faster than any formula can track.

A model selection framework is a structured set of questions that, when answered honestly for your specific situation, consistently point you toward the right tool. The questions stay stable; the answers update as the landscape evolves.

A well-built personal framework has three layers:

**Layer 1 — Your standing situation.** The things about your context that don't change week to week: your primary use cases, your data sensitivity requirements, your technical infrastructure, your budget structure. These are the inputs that make the framework personal.

**Layer 2 — The six-dimension evaluation.** Applied to any specific model under consideration. This is L2's decision matrix operationalized — not as a general framework but against your specific standing situation.

**Layer 3 — The verification step.** Benchmark reading checklist (L4) + personal task evaluation. This is what converts "this model looks right on paper" into "this model works for my actual tasks."

---

**Building Layer 1: your standing situation**

Answer these questions once. Review them when your situation meaningfully changes.

**Your primary use cases (be specific):**
*Not "coding" — "writing Python scripts for data analysis, reviewing pull requests in a Node.js codebase, generating documentation from code comments."*

Specificity matters because the landscape evaluation (L3) and benchmark reading (L4) only become useful when you know exactly what task domain you're evaluating for.

**Your data sensitivity profile:**
*Does your work involve data that requires on-premises processing? (Medical, legal, financial, proprietary source code, trade secrets?) Or is standard API usage acceptable?*

This is the binary that often makes Dimension 3 (data privacy) decisive before you even look at capability.

**Your technical infrastructure:**
*Do you have access to GPU infrastructure capable of self-hosting large models? A team with ML engineering capacity? Or are you primarily using managed API providers?*

This determines which access paths (Dimension 5 + 6) are actually available to you.

**Your volume and cost structure:**
*Are you using AI for occasional personal tasks, or building something that processes significant token volumes? Is this an individual subscription or an organizational budget?*

This determines whether the cost dimension (Dimension 2) is decisive or negligible.

**Your primary evaluation criterion:**
*Of the six dimensions, which one — if violated — would be a dealbreaker for your situation? Name it explicitly.*

---

**Building Layer 2: the six-dimension evaluation applied to your situation**

For any specific model under serious consideration, run through all six dimensions with your standing situation in mind:

| Dimension | Question to answer for this model |
|---|---|
| 1. Capability | Does it perform well on my specific task domain? (Use L4 benchmark literacy, not headlines) |
| 2. Cost | What does it cost at my actual usage volume? Is that acceptable? |
| 3. Privacy | Does my data sensitivity profile require on-premises? If yes — is this model self-hostable? |
| 4. Customization | Do I need fine-tuning capability? If yes — does the license allow it? |
| 5. Reliability | What's the uptime/support story for my access path? Is it sufficient for my use case? |
| 6. Ecosystem | Do I have the ML engineering capacity to assemble the tooling gap? If not — does this model's access path include what I need? |

A "no" on your dealbreaker dimension eliminates the model from consideration regardless of how well it scores on others. This is the efficiency gain of identifying your primary evaluation criterion upfront.

---

**Building Layer 3: the verification step**

For any model that passes Layer 2, verify before committing:

**Benchmark check (5 minutes):**
Run L4's six-question checklist on the most relevant benchmark claims for this model. Are the numbers from independent evaluators? Do they test something close to your task? Is the evaluation methodology disclosed?

**Personal task evaluation (30 minutes):**
Run 10 representative tasks from your actual workflow. Not synthetic tasks — real examples of what you actually need this model to do. Evaluate against your actual criteria, not the benchmark's criteria.

The combination: Layer 2 tells you a model *should* work for your situation. Layer 3 confirms it *does*.

---

**The framework applied: a worked example**

**Situation:** Solo developer, building a personal coding assistant for Python backend work, primarily working with existing codebases of 50K-200K tokens. No sensitive data requirements. No GPU infrastructure. Moderate monthly AI spend (~$50-100/month currently).

**Standing situation summary:**
- Primary use case: Python backend coding in medium-large codebases
- Data sensitivity: standard API acceptable
- Infrastructure: no self-hosting capability
- Volume/cost: moderate, cost matters but isn't decisive
- Primary criterion: capability for long-context coding tasks

**Layer 2 evaluation — GLM-5.2 via Z.ai API:**
1. Capability: reported competitive on coding benchmarks; 1M token context fits codebase scale ✓
2. Cost: $1.40/million input — well below current $50-100 budget ✓
3. Privacy: standard API acceptable ✓
4. Customization: not needed for this use case ✓
5. Reliability: Z.ai API — newer provider, check uptime history before committing
6. Ecosystem: using Cursor, which supports GLM-5.2 — ecosystem gap handled by tooling

**Layer 2 evaluation — Claude Opus 4.8:**
1. Capability: strong on coding, known quantity ✓
2. Cost: higher per-token pricing — still within budget but less margin ✓
3. Privacy: standard API acceptable ✓
4. Customization: not needed ✓
5. Reliability: Anthropic API — well-established, strong uptime ✓
6. Ecosystem: full managed ecosystem ✓

**Layer 3 verification:**
Run 10 real coding tasks through both models at 50K-100K token context length. Evaluate: code quality, instruction-following accuracy, context retention across the full codebase.

**Framework output:** both models pass Layer 2. Layer 3 personal evaluation determines the winner — this is where the framework correctly terminates in a test rather than a paper decision.

---

**Maintaining the framework**

Your personal model selection framework needs two types of updates:

**Situation updates:** when your use case, infrastructure, data sensitivity profile, or budget meaningfully changes, revisit Layer 1. The dimensions you evaluate against may shift.

**Landscape updates:** when a new model releases that reaches Layer 2 evaluation for your situation (per L3's five-step new-model sequence), run it through the full framework. You're not re-evaluating everything constantly — only models that pass the initial landscape filter.

The framework doesn't require constant maintenance. It requires one good build and periodic updates when either your situation or the relevant landscape changes.

---

**The mindset:**

A personal model selection framework is the difference between reacting to hype and making deliberate decisions. Every model release generates excitement, comparison tables, and confident recommendations. The framework lets you evaluate those releases against your specific situation rather than someone else's. The inputs are yours; the output is a decision that fits your actual context. That's what Module 1 built toward.

---

## 🎙️ Audio Script

*"Module 1 gave you four tools. This lesson builds the process that uses them.*

*A framework isn't a formula that produces a single correct answer — the landscape moves too fast for formulas. It's a structured set of questions that, answered honestly for your specific situation, consistently point you toward the right tool.*

*Three layers. Layer 1: your standing situation. Your primary use cases — not 'coding' but exactly what kind of coding. Your data sensitivity profile — does anything require on-premises processing? Your technical infrastructure — do you have GPU capacity to self-host? Your volume and cost structure. And your primary evaluation criterion — which dimension, if violated, is a dealbreaker? Answer these once. Update when your situation meaningfully changes.*

*Layer 2: the six-dimension evaluation applied to a specific model under consideration. Run each dimension against your standing situation. A no on your dealbreaker eliminates the model before you waste time on the others.*

*Layer 3: the verification step. L4's benchmark checklist — five minutes, six questions. Then personal task evaluation — 30 minutes, 10 real tasks. Layer 2 tells you a model should work for your situation. Layer 3 confirms it does.*

*Worked example: solo developer, Python backend, 50K to 200K token codebases, no sensitive data, no GPU infrastructure, moderate budget, primary criterion is long-context coding capability. GLM-5.2 passes all six Layer 2 dimensions for this situation. So does Claude Opus 4.8. Both models pass the paper evaluation. Layer 3 — personal task evaluation — is where the framework correctly terminates in a test rather than a decision.*

*Two maintenance triggers: update Layer 1 when your situation changes, run a model through the framework when a new release passes your landscape filter. No constant monitoring required.*

*Every model release generates hype. The framework lets you evaluate releases against your specific situation, not someone else's."*

---

## 🖥️ Visual Guide

**Screen 1:** Three-layer framework diagram — Standing Situation → Six-Dimension Evaluation → Verification — shown as a funnel that converts "model options" into "right tool for my context."

**Screen 2:** Layer 1 template — five questions with example answers — showing the specificity level required.

**Screen 3:** Layer 2 as a table — six dimensions, the question to answer for each, the dealbreaker elimination rule.

**Screen 4:** Layer 3 — benchmark checklist (5 min) + personal task evaluation (30 min) — shown as the final confirmation step.

**Screen 5:** The worked example — solo Python developer scenario — both models passing Layer 2, framework correctly pointing to Layer 3 personal evaluation.

**Screen 6:** Framework maintenance — two update triggers shown as conditions, not a continuous monitoring requirement.

**Screen 7:** *"Every release generates hype."* Pause. *"The framework evaluates it against your situation."* Pause. *"Not someone else's."*

---

## 💪 Exercise — The Capstone

**This exercise is the lesson.** Build your personal model selection framework now.

**Part 1 — Layer 1:** Answer all five standing situation questions for your actual current context. Be specific enough that someone reading your answers could make the same model evaluations you would.

**Part 2 — Identify your dealbreaker dimension:** Of the six dimensions, which one — if violated — eliminates a model for you regardless of everything else? Name it explicitly.

**Part 3 — Layer 2 evaluation:** Apply the six-dimension table to one specific model you're currently using or considering. Does it pass all six dimensions for your situation? Does it fail your dealbreaker?

**Part 4 — Layer 3 verification:** Run 10 real tasks from your workflow through the model. Evaluate against your criteria, not benchmark criteria. What does the evaluation tell you that Layer 2 didn't?

**Part 5 — The Decision Moment:** After completing all four parts, you have a model selection decision. Name it: which model, for which use case, and which dimension(s) drove the decision. That's the framework working.

---

## ✅ Quiz

**Question 1:** What is the key difference between a model selection formula and a model selection framework?

- A) A formula produces consistent answers; a framework produces subjective ones — frameworks are for situations where personal preference matters more than objective criteria
- B) A formula tries to produce a single correct answer from fixed inputs; a framework provides structured questions whose answers update as the landscape changes — the questions stay stable, the answers don't ✅
- C) Formulas are for technical users and frameworks are for non-technical ones — the distinction is about the complexity of the evaluation method
- D) A formula covers all models; a framework only applies to the models you've already used — familiarity is the prerequisite for framework-based evaluation

**Question 2:** What makes the "dealbreaker dimension" identification valuable at the start of a Layer 2 evaluation?

- A) It allows you to skip the other five dimensions entirely for all model evaluations — once you know your dealbreaker, you only need to check that one dimension
- B) A "no" on the dealbreaker eliminates the model from consideration before you spend time evaluating the other five dimensions — it creates an efficient early exit for unsuitable models ✅
- C) It tells the AI assistant which dimension to weight most heavily when generating model recommendations — the dealbreaker input is required for the framework tool to function
- D) Identifying it in advance prevents you from later rationalizing around a dealbreaker violation — it's primarily a psychological commitment device rather than an analytical tool

**Question 3:** Why does the worked example correctly terminate in a Layer 3 personal evaluation rather than a Layer 2 paper decision?

- A) Layer 3 is always required — no model should ever be selected based on Layer 2 alone, regardless of how clearly one option dominates
- B) Both models passed all six Layer 2 dimensions for the specific situation — when multiple models pass the paper evaluation, personal task testing is the appropriate final differentiator ✅
- C) Layer 2 evaluation is unreliable for coding use cases specifically — the six dimensions don't apply cleanly to technical tasks and must be supplemented by testing
- D) The worked example intentionally demonstrates a tie-breaking scenario — most real model selections produce a clear Layer 2 winner without requiring Layer 3

**Question 4:** What level of specificity does Layer 1 require for "primary use cases," and why?

- A) General domain (e.g., "coding") is sufficient — specificity beyond the domain level doesn't change the landscape evaluation or benchmark relevance enough to justify the additional detail
- B) Specific enough that the task domain, context scale, and output requirements are clear — "Python backend coding in 50K-200K token codebases" vs "coding" changes which benchmarks are relevant and which models' architectures are suited ✅
- C) Use case descriptions should match the exact language of benchmark categories — specificity is about alignment with how models are evaluated, not about your actual workflow
- D) Maximum specificity including exact file counts and token length distributions — the more detailed the Layer 1 description, the more accurate the Layer 2 evaluation

**Question 5:** What are the two triggers that should prompt a framework update?

- A) A new model releases (always update) and a competitor's recommendation changes (update when experts change views)
- B) Your standing situation meaningfully changes (update Layer 1) and a new model passes your landscape filter from L3's five-step sequence (run it through the full framework) ✅
- C) A benchmark leaderboard update occurs (always evaluate) and six months have passed since the last review (time-based maintenance)
- D) A model's price changes (update cost dimension) and the model's license changes (update customization and reliability dimensions)

**Question 6:** What does Layer 3 confirm that Layer 2 cannot?

- A) That the model's API is accessible from your geographic location — infrastructure availability can only be confirmed through direct testing
- B) That the model actually works for your specific tasks under your actual conditions — Layer 2 tells you a model should work on paper; Layer 3 confirms it does in practice ✅
- C) That the model's benchmark scores are accurate — personal testing validates or invalidates the published performance numbers
- D) That the model's pricing is sustainable for your budget long-term — actual usage patterns only emerge through real task evaluation

**Question 7:** What is the core value of having a personal model selection framework versus evaluating each new model release from scratch?

- A) Speed — a framework produces model selections faster than fresh evaluation, which is the primary efficiency gain
- B) Consistency — the framework ensures you always select the same model regardless of circumstance, which reduces confusion in team environments
- C) Deliberate evaluation against your specific situation rather than reaction to hype — the framework filters each release through your actual context instead of the general excitement a release generates ✅
- D) Cost savings — framework users consistently select cheaper models because the structured evaluation surfaces cost as a primary factor

---

## 🔑 Key Takeaways

- A model selection framework is structured questions whose answers update as the landscape changes — not a formula producing a fixed answer
- Three layers: Standing Situation (your context, stable), Six-Dimension Evaluation (applied to specific models), Verification (benchmark check + personal task evaluation)
- Layer 1 requires specificity — "Python backend coding in 50K-200K token codebases" changes which evaluations matter; "coding" doesn't
- Identify your dealbreaker dimension first — a "no" on it eliminates the model before evaluating the other five
- Layer 2 tells you a model should work; Layer 3 confirms it does — 10 real tasks in 30 minutes is more predictive than any published benchmark for your specific situation
- Two update triggers: situation changes (update Layer 1), new model passes landscape filter (run through full framework)
- The framework's value: deliberate decisions based on your actual context, not reactions to someone else's excitement about a release

---

## ➡️ Next Lesson

**Lesson 6 — What GLM-5.2 Actually Is: Architecture, Capabilities, and Thinking Modes**

*"Module 1 complete. Module 2 goes deep on this course's flagship model — GLM-5.2. Not as a spec sheet but as a working understanding: why the MoE architecture matters for how you use it, what the 1M-token context window actually enables, and how the dual thinking modes (High and Max) change the model's behavior in ways that affect every request you make."*
