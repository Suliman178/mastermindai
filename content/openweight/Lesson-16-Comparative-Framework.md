# MastermindAI — Open-Weight AI Models Mastery
## Module 3 — Lesson 16
### "Choosing Between Open-Weight Models — The Comparative Framework"

---

## 🎯 Goal

By the end of this lesson you'll have a practical decision process for choosing between the five major open-weight model families — not a static ranking to memorize but a framework that integrates your task type, the six dimensions from Module 1, and the lab profiles from Module 3 into a deliberate choice. The core idea: with five capable options, the risk isn't inability to choose — it's choosing by habit or hype instead of by reasoning.

---

## 📖 Lesson Text

**Module 3 gave you five lab profiles: GLM-5.2 (agentic coding), DeepSeek (reasoning), Qwen (size range), Kimi (document synthesis), Llama (ecosystem). Each is genuinely capable. Each has a primary use case orientation. The skill this lesson builds is using those profiles deliberately — matching task type to model orientation rather than defaulting to whichever model you read about most recently.**

---

**Why the choice gets made badly**

Three failure modes in open-weight model selection, all common:

**Failure 1 — Defaulting to the benchmark leader**
Someone reads that Model X is now leading on Benchmark Y and switches their entire workflow to Model X — without checking whether Benchmark Y is relevant to their actual tasks. Benchmark literacy from L04 applies here: a leading benchmark score on a task type you don't do is not a reason to switch.

**Failure 2 — Using one model for everything**
A developer finds that GLM-5.2 handles their coding tasks well and routes all tasks — including document synthesis, simple boilerplate, and complex reasoning — to GLM-5.2. This overextends one model into use cases where other models have genuine advantages and adds unnecessary cost.

**Failure 3 — Switching based on hype**
A new model release generates buzz. The developer switches before running personal task evaluation (L04's principle). The new model may be genuinely better for some task types and genuinely worse for others — without evaluation, the switch is a bet, not a decision.

---

**The comparative decision framework**

Three steps, applied in sequence:

**Step 1 — Identify the task's primary dimension**

Every task has a primary characteristic that should drive model selection. Ask: what does this task fundamentally require?

| Primary requirement | Starting point |
|---|---|
| Execute multi-step changes across a large codebase | GLM-5.2 |
| Reason through a complex problem visibly and verifiably | DeepSeek R1 |
| Run locally on constrained hardware | Qwen (appropriate size) |
| Synthesize patterns across large non-code documents | Kimi K2 |
| Use a fine-tuned domain specialist or need max ecosystem | Llama variant |
| Bilingual Chinese-English work | Qwen |
| Visual/image input alongside text | Qwen-VL |
| General-purpose at frontier quality | GLM-5.2, DeepSeek V4 Pro, or Qwen 235B |

The table gives you a starting point — not a final answer. The starting point gets filtered through Steps 2 and 3.

**Step 2 — Apply your six-dimension constraints**

From your standing situation (Layer 1 of your Module 1 framework):

- **Data privacy:** if on-premises is required, only self-hostable models apply. All five families can be self-hosted, but hardware requirements differ.
- **Cost:** if budget is a constraint, smaller Qwen or local Llama may be decisive regardless of capability considerations.
- **Ecosystem:** if you're in a constrained deployment environment or need fine-tuned variants, Llama's ecosystem advantage applies.
- **Reliability:** if uptime for production use is critical, managed API providers with strong uptime (Z.ai for GLM-5.2, DeepSeek's API, Moonshot's API) need evaluation.

A hard constraint in any dimension can override the Step 1 starting point. If local deployment is required, Qwen or Llama's smaller models become the relevant comparison set — not GLM-5.2's API.

**Step 3 — Personal task evaluation**

For any choice that matters: run both the Step 1 starting point and the strongest alternative on your actual tasks. 10 examples, 30 minutes, your evaluation criteria.

This is the same principle from L04 restated for the within-open-weight decision: the model that produces better output on your actual tasks is the right model for your tasks, regardless of what any framework suggests. The framework narrows the candidates; the evaluation decides between them.

---

**The full comparison matrix**

| Capability dimension | GLM-5.2 | DeepSeek R1 | DeepSeek V4 Pro | Qwen (frontier) | Kimi K2 | Llama 4 |
|---|---|---|---|---|---|---|
| Agentic coding | ★★★ | ★★ | ★★ | ★★ | ★ | ★★ |
| Complex reasoning | ★★ | ★★★ | ★★ | ★★ | ★★ | ★★ |
| Long-context (code) | ★★★ | ★★ | ★★ | ★★ | ★★ | ★ |
| Long-context (documents) | ★★ | ★★ | ★★ | ★★ | ★★★ | ★ |
| Size range / local deploy | ★ | ★ | ★ | ★★★ | ★ | ★★ |
| Multilingual / Chinese | ★★ | ★★ | ★★ | ★★★ | ★★ | ★ |
| Multimodal (vision) | ★ | ★ | ★ | ★★★ | ★ | ★★ |
| Ecosystem / fine-tuning | ★★ | ★★ | ★★ | ★★ | ★ | ★★★ |
| Reasoning transparency | ★ | ★★★ | ★ | ★ | ★ | ★ |

*★★★ = primary strength / ★★ = competitive / ★ = not a primary focus*

Read horizontally to understand a model's profile. Read vertically to find which model leads on a specific dimension.

---

**The "close enough" principle**

One of the practical insights that gets lost in framework discussions: for many tasks, multiple models are "close enough" that the right choice is the one already in your workflow.

If you've already configured GLM-5.2 and it handles your tasks at acceptable quality — don't switch to DeepSeek R1 unless you have a specific reasoning task that GLM-5.2 demonstrably handles worse. The friction of adding another model to your workflow has a real cost. Switching is worth it when the quality difference is meaningful for your actual tasks; it's not worth it for incremental differences on tasks you don't frequently do.

The comparative framework is for genuine routing decisions — when you know a task type falls outside your current model's strengths — not for optimizing every request.

---

**Building your personal routing table**

The output of applying this framework to your actual situation is a routing table: a mapping of your specific task types to specific models. The routing table is personal — it reflects your standing situation (your data sensitivity, your infrastructure, your budget) as well as the landscape profiles.

An example routing table for a developer doing mixed coding and research work:

| Task type | Model | Reason |
|---|---|---|
| Multi-file agentic coding | GLM-5.2 | Agentic training, 1M context |
| Complex algorithm debugging | DeepSeek R1 | Visible reasoning chain |
| Simple boilerplate, docs | Local Qwen 8B | Zero cost, sufficient quality |
| Research paper synthesis | Kimi K2 | Document synthesis orientation |
| Domain-specific tasks | Llama fine-tuned variant | Ecosystem of specialized variants |
| Visual input tasks | Qwen-VL | Only viable open-weight option |

This table is what the Module 3 content was building toward: not knowing all five models, but knowing which model to reach for and why — for every task type in your workflow.

---

**Updating the table over time**

The routing table isn't static. Two triggers for updating:

**New model release:** apply L03's five-step evaluation. Does it outperform your current routing choice on any task type? Run the personal evaluation. Update the routing table if the evidence supports it.

**New task type:** when a new task type enters your workflow that doesn't fit cleanly into any existing routing rule, apply the three-step framework from this lesson. Add the new row to the table.

The table grows more complete over time. That's the compounding return on Module 3's investment.

---

**The mindset:**

Choosing between capable options is a different skill than choosing between capable and incapable options. When all five models can do the task adequately, the decision needs to be made on the right criteria — task orientation match, dimension constraints, and personal evaluation — not on recency, hype, or habit. The comparative framework is what makes five capable options into deliberate choices rather than a selection paralysis or an arbitrary default.

---

## 🎙️ Audio Script

*"Five lab profiles. Five capable models. The risk isn't inability to choose — it's choosing by habit or hype instead of by reasoning.*

*Three failure modes. Defaulting to the benchmark leader without checking whether that benchmark is relevant to your tasks. Using one model for everything rather than routing to the model with the genuine advantage for each task type. Switching based on buzz before running personal evaluation.*

*Three-step framework. Step one: identify the task's primary dimension. Multi-step changes across a large codebase — GLM-5.2. Complex reasoning with visible chain-of-thought — DeepSeek R1. Local constrained hardware — Qwen. Document synthesis across large non-code content — Kimi K2. Fine-tuned domain specialist or maximum ecosystem — Llama. This gives you a starting point, not a final answer.*

*Step two: apply your six-dimension constraints from your Module 1 standing situation. A hard constraint overrides the starting point — if local deployment is required, smaller Qwen or Llama becomes the relevant comparison set regardless of GLM-5.2's capability advantages.*

*Step three: personal task evaluation. Run the starting point and the strongest alternative on your actual tasks. Ten examples, thirty minutes. The model that produces better output on your actual tasks is the right model for those tasks. The framework narrows candidates; evaluation decides.*

*The close-enough principle: for many tasks, multiple models are close enough that the right choice is the one already in your workflow. Switching has a real cost. Switch when the quality difference is meaningful for tasks you frequently do — not for incremental differences on tasks you rarely encounter.*

*The output of applying this framework to your situation is a personal routing table: which model for which task type, and why. That table is what Module 3 was building toward. Not knowing all five models — knowing which to reach for for every task type in your workflow."*

---

## 🖥️ Visual Guide

**Screen 1:** Three failure modes — benchmark defaulting, one-model-for-everything, hype-switching — shown as the problems the framework solves.

**Screen 2:** Three-step framework — Task Dimension → Six-Dimension Constraints → Personal Evaluation — as a decision funnel.

**Screen 3:** Step 1 table — primary requirement mapped to starting model — shown as the first filter.

**Screen 4:** The full comparison matrix — all five models across eight capability dimensions — read horizontally for profile, vertically for dimension leader.

**Screen 5:** The close-enough principle — when to switch vs when to stay — as a cost-benefit decision.

**Screen 6:** Personal routing table example — six task types mapped to six models with reasons.

**Screen 7:** *"Five capable options."* Pause. *"The comparative framework converts them into deliberate choices."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Identify Failure Mode:** Which of the three failure modes (benchmark defaulting, one-model-for-everything, hype-switching) are you most susceptible to? Name it honestly.

**Part 2 — Apply Step 1:** List your five most common AI task types. For each, identify the primary dimension and the starting model from the Step 1 table.

**Part 3 — Apply Step 2:** For each starting model from Part 2, check it against your six-dimension constraints. Does any hard constraint override the starting point? If yes — what's the alternative?

**Part 4 — Build Your Routing Table:** Combine Parts 2 and 3 into a routing table for your actual workflow. Does every row have a model and a reason?

**Part 5 — The Decision Moment:** After completing the routing table, identify the one task type where the framework's suggested model differs most from what you've been using. Is the suggested model actually better for that task? Run the personal evaluation and find out.

---

## ✅ Quiz

**Question 1:** What is the primary risk when choosing between five capable open-weight model options?

- A) Inability to choose — when all options are capable, decision paralysis leads to no model being selected
- B) Choosing by habit, hype, or benchmark recency rather than by task orientation match and personal evaluation — the risk is a bad decision process, not an inability to decide ✅
- C) Selecting a model that violates licensing requirements — with five options it's easy to accidentally choose a model whose license doesn't permit your use case
- D) Over-specialization — choosing a model too specialized for one task type leaves other task types poorly served

**Question 2:** What does Step 1 of the comparative framework produce, and why is it a starting point rather than a final answer?

- A) A ranked list of all five models — Step 1 produces the complete ordering, which Steps 2 and 3 refine based on additional criteria
- B) A starting model based on the task's primary dimension — it narrows the candidates to the model most oriented for the task type, but dimension constraints (Step 2) may override it and personal evaluation (Step 3) confirms whether the starting point actually performs better on your specific tasks ✅
- C) A benchmark score comparison — Step 1 retrieves the most recent independent evaluation scores for all five models on the relevant benchmark
- D) A cost estimate — Step 1 calculates the per-task cost for each model, making cost the first filter before capability considerations

**Question 3:** When does a hard six-dimension constraint from Step 2 override the Step 1 starting model?

- A) Never — capability orientation always takes precedence over operational constraints; the constraint should be relaxed if necessary to use the optimal model
- B) When the constraint makes the starting model impractical regardless of its capability advantage — required local deployment overrides GLM-5.2's agentic coding advantage if GLM-5.2's hardware requirements can't be met; required data sovereignty overrides any managed API model ✅
- C) Only when cost is the binding constraint — other dimensions are preferences rather than hard constraints that override capability selection
- D) Always — the six-dimension framework from Module 1 always takes precedence over the task orientation starting point in Step 1

**Question 4:** What is the "close-enough principle" and when does it apply?

- A) When two models score within 5% of each other on a benchmark, the cheaper one should be selected — close benchmark scores make cost the tiebreaker
- B) When multiple models handle a task at acceptable quality, the right choice is often the model already in your workflow — switching has a real cost in setup and integration, and switching is only worth it when the quality difference is meaningful for tasks you frequently do ✅
- C) When you're unsure which model is better, flip a coin — close capability means the decision doesn't matter and random selection is as good as deliberate evaluation
- D) When a task is simple enough that any model handles it adequately, skip the comparative framework — the framework only applies to genuinely difficult tasks

**Question 5:** According to the comparison matrix, which model leads on reasoning transparency?

- A) GLM-5.2 — its thinking modes make the reasoning process visible before each output
- B) DeepSeek R1 — its explicit chain-of-thought, developed through RL with verifiable rewards, provides the most visible reasoning process among the five model families ✅
- C) Kimi K2 — long-context reasoning requires transparency to be useful for document synthesis
- D) Llama 4 — Meta's instruction-tuned variants are specifically trained to explain their reasoning

**Question 6:** What is the output of successfully applying the three-step comparative framework to your workflow?

- A) A single model selection for all tasks — the framework converges on one best model for your entire workflow
- B) A personal routing table — a mapping of your specific task types to specific models with reasons, reflecting both the landscape profiles and your six-dimension standing situation ✅
- C) A benchmark comparison document — a record of model performance on the benchmarks most relevant to your tasks
- D) A cost projection — a monthly budget estimate for your model usage based on routing decisions

**Question 7:** What is the core mindset this lesson teaches about choosing between capable options?

- A) More options always create better outcomes — five capable models produce better results than two because you can always find the perfect match
- B) Choosing between capable options requires a different skill than choosing between capable and incapable ones — task orientation match, dimension constraints, and personal evaluation replace simplistic capability ranking as the decision criteria; the framework converts five capable options into deliberate choices rather than arbitrary defaults ✅
- C) Stick with one model — the overhead of managing multiple models always exceeds the quality benefit of routing different task types to specialized models
- D) Always choose the newest model — recency is the most reliable proxy for capability improvement in the fast-moving open-weight landscape

---

## 🔑 Key Takeaways

- Three failure modes: benchmark defaulting (wrong criterion), one-model-for-everything (misses specialization advantages), hype-switching (no personal evaluation)
- Three-step framework: Task Dimension (starting point) → Six-Dimension Constraints (override check) → Personal Evaluation (final confirmation)
- Step 1 starting points: GLM-5.2 for agentic coding, DeepSeek R1 for visible reasoning, Qwen for local/size range, Kimi K2 for document synthesis, Llama for ecosystem/fine-tuning
- Hard constraints from Step 2 override Step 1: local deployment requirement, data sovereignty, budget, ecosystem necessity
- Close-enough principle: switching has a real cost; only switch when quality difference is meaningful for tasks you frequently do
- Output: a personal routing table — task types mapped to models with explicit reasons, grounded in your standing situation
- The routing table compounds: add rows as new task types enter your workflow, update when new models pass your landscape filter

---

## ➡️ Next Lesson

**Lesson 17 — Module 3 Capstone: Your Open-Weight Model Portfolio**

*"Comparative framework built. Lesson 17 is the Module 3 capstone — assembling your personal model portfolio: the specific models configured, the routing table documented, and the update process established. The output is operational infrastructure for using the open-weight landscape deliberately rather than reactively."*
