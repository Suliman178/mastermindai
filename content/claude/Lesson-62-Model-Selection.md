# MastermindAI — Claude Mastery
## Module 7 — Lesson 62
### "Choosing the Right Claude Model — Haiku, Sonnet, and Opus"

---

## 🎯 Goal

By the end of this lesson you'll have a deliberate within-Claude routing framework — knowing what each model tier is optimized for, when Opus earns its premium, and when Haiku's speed and economy outperform Sonnet's balance for your specific task. The core idea: most Claude users use whichever model loads by default. The users who choose deliberately get better results at lower cost for most of what they do.

---

## 📖 Lesson Text

**The Claude family in 2026 includes multiple distinct models at different capability and cost tiers. Using the most powerful model for every task is not optimal — it's like using a sledgehammer to hang a picture frame. Using the fastest model for everything sacrifices quality on tasks that genuinely need depth. The right model for the right task is the skill this lesson builds.**

---

**The model tiers (as of mid-2026)**

Anthropic releases models across three general tiers. Specific model versions update frequently — always check current availability — but the tier structure is stable:

**Claude Haiku (fast, efficient, economical)**
Claude's smallest, fastest, cheapest tier. Designed for high-volume tasks where speed and cost matter more than maximum reasoning depth. Haiku processes requests in seconds rather than the longer times of larger models, and at a fraction of the token cost.

Best for: simple classification, short document summarization, quick Q&A with well-defined answers, customer service routing, real-time applications where latency matters, high-volume processing where cost compounds.

Not ideal for: complex multi-step reasoning, nuanced judgment calls, tasks requiring extensive context integration, creative work where depth and originality matter.

**Claude Sonnet (balanced capability and speed)**
The middle tier and the default for most Claude.ai users. Sonnet balances strong capability across a wide range of tasks with reasonable speed and pricing. For the vast majority of professional tasks — writing, analysis, coding, research synthesis — Sonnet provides excellent results.

Best for: professional writing and editing, code generation and review, research summaries, most business analysis, creative work with typical complexity, longer documents.

The right default for most tasks: if you're unsure which model to use, Sonnet is usually the correct answer.

**Claude Opus (maximum capability, maximum cost)**
Anthropic's most capable model. Opus applies significantly more computational depth to reasoning tasks, producing meaningfully better output on problems that genuinely require it. The cost premium is real — Opus costs substantially more per token than Sonnet.

Best for: the hardest reasoning tasks, complex multi-step analysis where intermediate steps matter, tasks where Sonnet's output is demonstrably insufficient, high-stakes writing where quality justifies cost, long-horizon planning problems.

Not worth the premium for: tasks Sonnet handles well, simple queries, high-volume processing, tasks where the output quality difference isn't meaningful for your use case.

---

**The routing decision: a practical framework**

Three questions in sequence:

**Question 1: Is speed or latency the binding constraint?**
If you need a response in seconds for a real-time application, or you're processing thousands of requests and cost-per-request compounds — Haiku. The capability difference doesn't matter if the constraint is speed or volume economics.

**Question 2: Does this task genuinely require deep reasoning?**
"Deep reasoning" means: the task requires holding many constraints simultaneously, working through multi-step logic where intermediate steps matter, making nuanced judgment calls in ambiguous situations, or synthesizing across many conflicting sources.

If yes → Opus may be worth the premium. If no → Sonnet.

**Question 3: Has Sonnet demonstrably fallen short?**
The most reliable test for whether to upgrade to Opus: run the task on Sonnet first. If Sonnet's output is genuinely insufficient — not "could theoretically be better," but actually inadequate for your purpose — escalate to Opus for that specific task.

This sequential approach avoids paying for Opus on tasks Sonnet handles fine, which is the majority of tasks.

---

**The tasks where Opus earns its premium**

Based on the capability architecture, Opus consistently outperforms Sonnet on:

**Complex legal or contractual analysis**
Identifying subtle conflicts between contract clauses, assessing compliance across multiple regulatory frameworks simultaneously, analyzing case law application to novel situations. The reasoning depth difference becomes meaningful when nuance compounds across many interconnected elements.

**Multi-step strategic planning**
Business strategy that requires holding many variables simultaneously — competitive dynamics, resource constraints, market timing, organizational capability. Opus maintains coherence across longer reasoning chains.

**Hard coding and architecture problems**
Novel algorithmic challenges, debugging complex system interactions, designing architectures with many interacting constraints. Sonnet handles routine coding well; Opus earns its premium on the problems where routine approaches fail.

**High-stakes professional writing**
A legal brief, a board presentation, a research paper where the quality difference between "very good" and "exceptional" has real consequences. The investment in Opus is justified when the output will be seen by people for whom quality matters.

**Research synthesis across contradictory sources**
When you need to integrate conflicting expert views into a coherent analysis, track down the source of apparent contradictions, or build a nuanced position from genuinely mixed evidence — Opus's additional reasoning depth shows.

---

**The tasks where Haiku makes more sense than Sonnet**

Many users default to Sonnet for everything when Haiku would perform equivalently and cost a fraction:

**Document classification and tagging**
Is this email a support request, a sales inquiry, or a billing question? Haiku gets this right and returns the answer in milliseconds. Sonnet's additional capability adds nothing here.

**Template filling and structured extraction**
Extracting specific fields from documents, filling structured templates, generating formatted output from well-defined inputs. The task is mechanically well-defined; Haiku's accuracy is sufficient.

**First-draft generation when you'll heavily edit**
If you're going to substantially rewrite the output anyway, the quality difference between Haiku and Sonnet is largely irrelevant. Use Haiku for the rough material, your editing for the quality.

**High-volume automated processing**
Any workflow that processes many documents, emails, or data items where the cost compounds. At 10,000 documents, the cost difference between Haiku and Sonnet is significant; the quality difference on classification or extraction tasks is often minimal.

**Simple Q&A with factual answers**
"What's the capital of France?" "What does EBITDA stand for?" "Summarize this paragraph in one sentence." Haiku answers these correctly. Sonnet adds no value.

---

**Accessing different models in practice**

**On Claude.ai:** model selection is available in the conversation interface — a dropdown or model selector depending on your subscription tier. Claude Pro and Team subscribers typically have access to all tiers. Check your current subscription for what's available.

**Via API:** specify the model identifier in the `model` parameter of your API call. Model identifier strings for each tier are in Anthropic's current documentation — they update with new releases, so always check docs rather than relying on cached strings.

**In Claude Code:** model selection is configurable in Claude Code's settings. This is directly analogous to the model routing in the Open-Weight course — you can specify which Claude tier handles which task type.

---

**The extended thinking layer across models**

Extended thinking (covered in L05 and L30 of this course) is available on Opus and Sonnet but not on Haiku. When you enable extended thinking, you're getting explicit reasoning traces — Claude works through the problem step by step before producing the final answer.

Extended thinking on Opus is the highest-capability configuration Claude offers — useful for the hardest analytical problems where both maximum model capability and explicit reasoning depth are needed simultaneously.

Extended thinking on Sonnet covers most cases where you'd otherwise reach for Opus, at lower cost — often the better tradeoff before committing to full Opus pricing.

---

**The mindset:**

Model selection within the Claude family is a cost-quality optimization, not an all-or-nothing choice. Most tasks belong in Sonnet. A meaningful minority belong in Haiku for speed or cost. A small but important category earns Opus. Developing the instinct for which task belongs where — not by memorizing rules but by testing and observing where the quality difference actually materializes — is what makes within-Claude routing a practical skill rather than a theoretical one.

---

## 🎙️ Audio Script

*"The Claude family has tiers, and most users use whichever loads by default. The users who choose deliberately get better results at lower cost for most of what they do.*

*Three tiers. Haiku: fast, cheap, excellent for high-volume tasks where speed or cost are the binding constraint. Sonnet: the middle tier and right default for most professional tasks — writing, analysis, coding, research synthesis, longer documents. Opus: maximum capability, maximum cost, meaningfully better on problems that genuinely require it.*

*Three routing questions in sequence. Is speed or latency the binding constraint? If yes — Haiku. Does this task genuinely require deep reasoning — holding many constraints simultaneously, multi-step logic where intermediates matter, nuanced judgment in ambiguous situations? If yes — Opus may be worth it. If no — Sonnet. And has Sonnet demonstrably fallen short? The most reliable test: run the task on Sonnet first. If the output is actually inadequate, not theoretically improvable — escalate to Opus for that specific task.*

*Where Opus earns its premium: complex legal or contractual analysis where nuance compounds across many interconnected elements. Multi-step strategic planning holding many variables simultaneously. Hard coding problems where routine approaches fail. High-stakes writing where quality difference has real consequences. Research synthesis across contradictory sources.*

*Where Haiku makes more sense than Sonnet: document classification and tagging — Haiku gets this right in milliseconds. Template filling and structured extraction. First drafts you'll heavily edit anyway — quality difference is irrelevant if you're rewriting it. High-volume automated processing where cost compounds at scale. Simple factual Q&A.*

*Extended thinking adds a layer: available on Opus and Sonnet but not Haiku. Extended thinking on Sonnet covers most cases where you'd otherwise reach for Opus — often the better tradeoff before committing to full Opus pricing.*

*Most tasks belong in Sonnet. A meaningful minority belong in Haiku. A small but important category earns Opus. Develop the instinct by testing where the quality difference actually materializes — that's where the routing skill lives."*

---

## 🖥️ Visual Guide

**Screen 1:** Three tiers shown as a spectrum — Haiku (speed/cost), Sonnet (balance/default), Opus (maximum capability/premium) — with the primary use case for each.

**Screen 2:** Three routing questions as a decision tree — speed constraint → Haiku; deep reasoning needed → Opus; else → Sonnet; Sonnet insufficient? → Opus.

**Screen 3:** Where Opus earns its premium — five task categories with the specific reasoning depth characteristic that makes the difference.

**Screen 4:** Where Haiku beats Sonnet — five task categories where the cost difference matters and the quality difference doesn't.

**Screen 5:** Extended thinking across tiers — Haiku (unavailable), Sonnet (covers most deep reasoning needs), Opus + extended (maximum capability configuration).

**Screen 6:** Practical access — Claude.ai model selector, API model parameter, Claude Code configuration.

**Screen 7:** *"Most tasks: Sonnet."* Pause. *"Speed/volume: Haiku."* Pause. *"Genuinely hard: Opus."* Pause. *"Test before you assume."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Audit Your Last 10 Tasks:** Look at your recent Claude conversations. For each: what model did you use, and what model would have been appropriate based on this lesson? Were you over-paying for Opus on tasks Sonnet handles fine? Were you using Sonnet on tasks Haiku would have handled equally well?

**Part 2 — Sonnet First Test:** Take a task you'd normally reach for Opus on. Run it on Sonnet. Is the output actually insufficient? Or just "could theoretically be better"? Only if it's genuinely insufficient — escalate.

**Part 3 — Haiku Speed Test:** Identify three tasks you currently run on Sonnet that might qualify for Haiku (classification, extraction, simple Q&A). Run them on Haiku. Is the quality adequate? If yes — add these to your Haiku routing list.

**Part 4 — Extended Thinking on Sonnet:** If you've been using Opus for complex reasoning tasks, try Sonnet with extended thinking enabled on the same task. Compare the outputs. Is the quality difference meaningful enough to justify Opus pricing?

**Part 5 — The Decision Moment:** After this lesson, write your personal routing rule in one sentence: "I use Haiku when ____, Sonnet when ____, and Opus when ____." The clearer this sentence, the more deliberate your model selection will become.

---

## ✅ Quiz

**Question 1:** What is Claude Haiku specifically optimized for, and what is it not ideal for?

- A) Haiku is optimized for creative writing tasks and not ideal for factual tasks — the model has a stylistic specialization
- B) Haiku is optimized for speed, cost, and high-volume processing — it's not ideal for complex multi-step reasoning, nuanced judgment, or tasks requiring extensive context integration ✅
- C) Haiku is optimized for coding tasks specifically — it underperforms on natural language compared to Sonnet and Opus
- D) Haiku is optimized for safety — it applies more conservative content filtering than the other tiers

**Question 2:** What is the most reliable test for whether to escalate from Sonnet to Opus?

- A) Run the task on Opus first to establish the quality ceiling, then decide if Sonnet's gap from that ceiling is acceptable
- B) Run the task on Sonnet first — only escalate to Opus if the output is genuinely insufficient for your purpose, not merely "could theoretically be better" ✅
- C) Check the word count — tasks requiring responses over 1,000 words always benefit from Opus
- D) Check the topic — technical topics always require Opus while non-technical topics are fine on Sonnet

**Question 3:** Which task categories most reliably justify Opus over Sonnet?

- A) Any task involving writing — all written output benefits from Opus's additional depth
- B) Simple factual questions, classification tasks, and high-volume processing — these are where Opus's premium is most clearly earned
- C) Complex legal or contractual analysis, multi-step strategic planning, hard algorithmic coding problems, high-stakes professional writing, and research synthesis across contradictory sources ✅
- D) Tasks involving external tools or web search — Opus integrates tool use more reliably than Sonnet

**Question 4:** In what situation does using Haiku make more economic sense than Sonnet even if you could afford Sonnet?

- A) When the task is under 100 words — short tasks should always use the smallest model regardless of complexity
- B) High-volume automated processing where cost compounds at scale, classification and tagging, structured extraction, first drafts you'll heavily edit, and simple factual Q&A — tasks where quality difference between Haiku and Sonnet is minimal and cost difference is significant ✅
- C) Creative tasks — Haiku's smaller model produces more original creative output due to less training data constraint
- D) Tasks with deadlines — Haiku's speed advantage is only relevant when the deadline requires a response in under 30 seconds

**Question 5:** How does extended thinking on Sonnet relate to using Opus without extended thinking?

- A) Extended thinking on Sonnet is always inferior to Opus without extended thinking — model tier matters more than reasoning mode
- B) Extended thinking on Sonnet often covers most cases where you'd otherwise reach for Opus — it's frequently the better tradeoff before committing to full Opus pricing, since it adds explicit reasoning depth to a less expensive model ✅
- C) Extended thinking is only available on Opus — Sonnet's extended thinking is a marketing term for its standard response mode
- D) Extended thinking on Sonnet costs more than Opus without it — the reasoning overhead makes Sonnet more expensive than Opus in this configuration

**Question 6:** What is the correct access method for specifying the Claude model in an API integration?

- A) Set the model in a header parameter — API model selection uses HTTP headers rather than the request body
- B) Specify the model identifier string in the `model` parameter of the API request — check Anthropic's current documentation for the exact strings since they update with new releases ✅
- C) Model selection is not available via API — model tier is determined by the API key's subscription level automatically
- D) Use a separate endpoint for each model — different Claude tiers have different base URLs

**Question 7:** What is the core mindset this lesson teaches about within-Claude model selection?

- A) Always use the highest tier available — capability ceiling is the most important factor in output quality for all task types
- B) Model selection is a cost-quality optimization — most tasks belong in Sonnet, a meaningful minority in Haiku for speed/cost, a small but important category earns Opus; the instinct develops through testing where quality differences actually materialize ✅
- C) Model selection doesn't matter — Claude's output quality is effectively identical across tiers for professional tasks
- D) Default to Haiku and only upgrade when users complain — cost minimization should drive all model selection decisions

---

## 🔑 Key Takeaways

- Three tiers: Haiku (speed/cost/volume), Sonnet (balance/default for most professional tasks), Opus (maximum capability/premium for genuinely hard problems)
- Three routing questions: speed constraint? → Haiku; deep reasoning genuinely needed? → Opus maybe; Sonnet demonstrably insufficient? → Opus; else → Sonnet
- Opus earns its premium on: complex legal analysis, multi-step strategic planning, hard algorithmic coding, high-stakes professional writing, contradictory-source synthesis
- Haiku beats Sonnet on: classification/tagging, structured extraction, first drafts you'll heavily edit, high-volume processing, simple factual Q&A
- Extended thinking on Sonnet often covers deep-reasoning needs at lower cost than Opus — try it before committing to Opus pricing
- The practical routing instinct: test Sonnet first; escalate only when output is genuinely insufficient, not theoretically improvable
- Access: Claude.ai model selector, API `model` parameter (check current docs for identifier strings), Claude Code configuration

---

## ➡️ Next Lesson

**Lesson 63 — System Prompts and What They Mean for You**

*"You've been working inside Claude products built by Anthropic. But Claude also runs inside other companies' products — with system prompts that shape its behavior before you type a word. Lesson 63 explains what system prompts are, how they affect Claude's behavior in different contexts, and what this means for how you use Claude in both Anthropic's products and third-party applications."*
