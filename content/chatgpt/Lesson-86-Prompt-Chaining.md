# MastermindAI — ChatGPT Advanced
## Module 6 — Lesson 86
### "Prompt Chaining — Multi-Step Workflows Where Each Output Feeds the Next"

---

## 🎯 Goal

By the end of this lesson you'll know how to design and execute prompt chains — deliberate sequences of prompts where each output becomes the input for the next, producing complex results that no single prompt could achieve. The core idea: prompt chaining is not about asking more questions — it's about breaking a complex job into focused stages, getting each stage right, and building toward the final output through a controlled sequence.

---

## 📖 Lesson Text

**Lesson 05 taught chain-of-thought: asking ChatGPT to reason step-by-step within a single prompt. This lesson teaches something different — prompt chaining: designing a sequence of separate prompts where the output of each one becomes the raw material for the next. Chain-of-thought improves one answer; prompt chaining produces results that are fundamentally impossible from any single prompt, no matter how well written.**

The analogy: chain-of-thought is asking a chef to think carefully before cooking. Prompt chaining is having separate specialists — a butcher, a sous chef, a pastry chef — each do their part in sequence, each handing off to the next.

---

**Why single prompts fail on complex jobs**

Complex tasks fail in single prompts for three reasons:

**1 — Too many constraints compete.** A prompt asking ChatGPT to simultaneously brainstorm ideas, evaluate them, develop the best one, and format it for a specific audience produces mediocre results at each stage because the model is splitting attention across all four.

**2 — Early decisions lock in prematurely.** If you ask for a finished article in one prompt, ChatGPT commits to an angle in the first paragraph and builds everything around it — even if a different angle would have been better. A chain lets you evaluate the angle before committing to the article.

**3 — You can't course-correct in the middle.** A single prompt produces one output. If the angle is wrong, the structure is off, or the tone misses — you've received a finished thing that needs to be substantially redone. A chain surfaces problems at each stage where they're cheap to fix.

---

**The four-stage chain structure**

Most complex content or analytical jobs follow a natural four-stage structure. This structure is the template for most prompt chains:

**Stage 1 — Diverge:** generate options, angles, approaches, or raw material.
**Stage 2 — Evaluate and select:** filter, rank, and choose from what Stage 1 produced.
**Stage 3 — Develop:** take the selected option and build it out fully.
**Stage 4 — Refine:** improve, polish, and adapt the developed output for its final purpose.

This structure works because it keeps each stage focused on one type of thinking: generation, evaluation, development, refinement. Mixing these — trying to generate and evaluate simultaneously, or develop and refine in one pass — produces worse results at every stage.

---

**Three prompt chain examples in practice**

**Chain 1: Research-to-Article**

*Prompt 1 (Diverge):* "Generate 8 potential angles for an article about [topic] aimed at [audience]. For each angle, write one sentence describing what makes it distinct. No development — angles only."

*Prompt 2 (Evaluate):* "From these 8 angles, which 2 are most original and would create genuine value for [audience]? Explain specifically why each is strong — what does it offer that the others don't?"

*Prompt 3 (Develop):* "Using angle [selected], create a detailed article outline: working title, introduction hook, 4-5 main sections with their key points, conclusion. This is structure only — no prose yet."

*Prompt 4 (Refine/Draft):* "Using this outline, write the introduction and first section in full. Tone: [specify]. Reading level: [specify]."

Each prompt is focused. The article that emerges is structurally sound because the structure was evaluated before the prose was committed.

---

**Chain 2: Strategic Analysis**

*Prompt 1 (Diverge):* "List every significant factor that could affect [decision/situation]. Include factors I might be underweighting. No analysis — factors only."

*Prompt 2 (Evaluate):* "From this list, identify the 3-4 factors that would have the largest practical impact on the outcome. For each, explain why it dominates the others."

*Prompt 3 (Develop):* "For each of the top factors, what are the realistic scenarios? What would 'good,' 'expected,' and 'bad' versions of each look like?"

*Prompt 4 (Synthesize):* "Given these scenarios, what is the decision I should make, what is my strongest argument for it, and what is the most important risk I should actively manage?"

The strategic analysis has depth because the factors were generated broadly before being narrowed and analyzed. A single prompt asking for strategic analysis typically produces the three obvious factors and skips the rest.

---

**Chain 3: Hiring Process (end-to-end)**

*Prompt 1:* "Create a job scorecard for a [role] at a [type of company]. Include: 3-5 mission-critical outcomes the person must achieve in 12 months, 5-7 competencies required to achieve them, and 3 red flags that would rule someone out."

*Prompt 2:* "Using this scorecard, write 8 interview questions — at least 2 for each competency area — that would reveal whether a candidate genuinely has these competencies. Include what a strong answer looks like for each."

*Prompt 3:* "Create a structured scoring rubric for evaluating answers: what does a 1/5, 3/5, and 5/5 answer look like for each of the 8 questions?"

*Prompt 4:* "Write the job posting for this role. Lead with the mission-critical outcomes, not a list of responsibilities."

Three professional deliverables (scorecard, interview guide with rubric, job posting) built from one coherent framework — each stage informing the next.

---

**The handoff: making each output useful as input**

The quality of a prompt chain depends on how well each output is fed into the next prompt. Two techniques:

**Explicit reference:** paste the previous output directly into the next prompt and reference it clearly: "Using the angle selected in step 2: [paste angle]..."

**Summary handoff:** for very long previous outputs, summarize the key decision made before continuing: "We've decided the article angle is [X] because [Y]. Now develop the outline."

The handoff is where most chains degrade — the next prompt assumes the model remembers the previous output, but a poorly phrased reference produces a response that doesn't build on what came before. Be explicit.

---

**When to chain and when not to**

Prompt chaining adds value when:
- The final output requires multiple distinct types of thinking (generation, evaluation, development)
- Early decisions constrain later ones and benefit from explicit evaluation
- You want to course-correct between stages rather than after a complete output
- The output is long or complex enough that a single prompt would spread attention too thin

Prompt chaining is overkill when:
- The task is a single-step job: "translate this," "summarize this," "format this as a table"
- You need speed more than quality
- The output is short enough that re-prompting is faster than designing a chain

The test: does this job have natural stages where evaluating and selecting between stages would improve the final output? If yes, chain it.

---

**The mindset:**

Prompt chaining is pipeline thinking applied to AI work. In any well-designed pipeline, each stage has a specific job, takes defined inputs, and produces defined outputs. The pipeline is better than any single stage trying to do everything because each stage can be optimized for its specific function. That's what a prompt chain is — and designing it is a planning skill, not a prompting skill. The work happens before you open ChatGPT: deciding what the stages are, what each one produces, and what the evaluation criterion is at each selection point.

---

## 🎙️ Audio Script

*"Lesson 05 taught chain-of-thought: asking ChatGPT to reason step-by-step within a single prompt. This lesson teaches prompt chaining: a sequence of separate prompts where the output of each becomes the raw material for the next. Chain-of-thought improves one answer. Prompt chaining produces results impossible from any single prompt.*

*Three reasons single prompts fail on complex jobs. Too many constraints compete — the model splits attention across all of them and produces mediocre results at each. Early decisions lock in prematurely — a finished article commits to an angle in the first paragraph whether it's the right angle or not. And you can't course-correct in the middle — you receive a finished thing that needs substantial rework.*

*The four-stage chain structure. Diverge: generate options and raw material. Evaluate and select: filter and choose. Develop: build out the selected option fully. Refine: polish and adapt for the final purpose. These are four types of thinking. Mixing them in one prompt produces worse results at every stage.*

*Three examples. Research-to-article: eight angles generated, two selected for originality, one developed into an outline, outline drafted into prose. Strategic analysis: all factors listed broadly, top three-to-four identified and analyzed, scenarios developed, decision and risk synthesized. Hiring process: scorecard built, interview questions written from the scorecard, scoring rubric created, job posting drafted from the outcomes.*

*The handoff matters. Paste the previous output directly and reference it explicitly. Don't assume the model remembers — be explicit about what decision was made and why.*

*When to chain: when the job has multiple distinct types of thinking, when early decisions constrain later ones, when you want to course-correct between stages. When not to: single-step tasks, when speed matters more than quality, when the output is short enough to re-prompt faster than designing a chain.*

*Prompt chaining is pipeline thinking. The work happens before you open ChatGPT — deciding the stages, what each produces, and the evaluation criterion at each selection point."*

---

## 🖥️ Visual Guide

**Screen 1:** Single prompt trying to do everything (attention split, mediocre at each stage) vs four-stage chain (each stage focused, each output evaluated before continuing). *"Pipelines beat single prompts on complex jobs."*

**Screen 2:** The four-stage structure — Diverge, Evaluate/Select, Develop, Refine — shown as a pipeline with labeled inputs and outputs.

**Screen 3:** Research-to-article chain shown as four sequential prompts with the handoff between each visible.

**Screen 4:** Strategic analysis chain — from broad factor listing to specific decision with managed risk — showing how each stage narrows the problem.

**Screen 5:** The handoff technique — explicit reference (paste previous output) vs summary handoff (paste the decision made) — when to use each.

**Screen 6:** Chain vs no-chain decision — "does this job have natural stages where evaluating between stages improves the final output?"

**Screen 7:** *"The stages, the outputs, the evaluation criteria."* Pause. *"Design that before you open ChatGPT."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Identify a Chain Candidate:** Think of a complex task you regularly do with ChatGPT where the output is rarely quite right on the first try. That's a chain candidate.

**Part 2 — Map the Stages:** Write out the natural stages of that task — what are the distinct types of thinking involved? Where would you benefit from evaluating options before committing?

**Part 3 — Write the Chain:** Write the four prompts (or however many stages the task naturally has). Make sure each one produces a clear output that feeds the next.

**Part 4 — Execute and Evaluate:** Run the chain on a real task. At each stage, evaluate the output before continuing — is it ready to hand off, or does it need adjustment before the next prompt?

**Part 5 — The Decision Moment:** Compare the final output from the chain to what you'd typically get from a single well-crafted prompt on the same task. Is the chain output meaningfully better? If yes, this task belongs in your standard chaining workflow. If no, the task was probably simple enough that a single prompt was always sufficient.

---

## ✅ Quiz

**Question 1:** What is the core difference between chain-of-thought (Lesson 05) and prompt chaining?

- A) Chain-of-thought improves reasoning within a single prompt; prompt chaining produces results across multiple sequential prompts where each output feeds the next ✅
- B) Chain-of-thought is for analytical tasks and prompt chaining is for creative tasks — the distinction is based on the type of content being produced
- C) Chain-of-thought requires the user to guide the reasoning; prompt chaining is fully automated with no user involvement between steps
- D) Chain-of-thought produces longer outputs; prompt chaining produces shorter, more precise outputs by breaking content into smaller pieces

**Question 2:** Why do single prompts fail on complex jobs involving multiple stages?

- A) Too many constraints compete (splitting attention), early decisions lock in prematurely, and there's no opportunity to course-correct between stages ✅
- B) ChatGPT has a hard limit on output length that prevents complete delivery of complex multi-stage tasks in a single response
- C) Complex tasks require the model to access external data, which isn't available in single-prompt mode but becomes available in multi-prompt sessions
- D) Single prompts only use one processing thread, while multi-stage tasks benefit from parallel processing that multi-prompt chains enable

**Question 3:** What are the four stages of the standard chain structure?

- A) Diverge (generate options), Evaluate/Select (filter and choose), Develop (build out fully), Refine (polish and adapt) — four distinct types of thinking done in sequence
- B) Research (gather information), Analyze (process it), Write (create the output), Review (check for errors) — the standard content creation workflow applied to AI prompting ✅
- C) Prompt (submit the request), Wait (allow processing time), Evaluate (read the output), Iterate (adjust as needed) — the interaction cycle rather than the task stages
- D) Start (initialize context), Branch (explore alternatives), Merge (combine approaches), Finalize (produce the deliverable) — a parallel processing model for complex tasks

**Question 4:** What makes the Research-to-Article chain valuable over a single article-writing prompt?

- A) The angle is evaluated before the article is committed — structural decisions are explicit and correctable before prose is written, not discovered after a full draft exists ✅
- B) The chain produces longer articles — multi-prompt approaches generate more content than single prompts, which have implicit length limitations
- C) The chain is faster — breaking the task into four smaller prompts processes each one more quickly than a single complex prompt
- D) The chain requires less expertise — non-writers can use the chain structure to produce professional articles without understanding how to prompt for good writing

**Question 5:** What is the "handoff" technique in prompt chaining, and why does it matter?

- A) Explicitly pasting or referencing the previous output in the next prompt — without clear handoffs, the model doesn't reliably build on what came before and the chain degrades ✅
- B) A feature in ChatGPT that automatically passes context between prompts — the handoff is handled by the system rather than requiring user action
- C) The process of transferring a prompt chain to a Custom GPT — once a chain is tested, handoff means encoding it as a reusable automated workflow
- D) Summarizing the entire conversation history at the end of each chain stage — a housekeeping step that maintains context window efficiency

**Question 6:** When is prompt chaining overkill?

- A) For single-step tasks (translate, summarize, format), when speed matters more than quality, or when the output is short enough that re-prompting is faster than designing a chain ✅
- B) For any task involving analysis — analytical tasks should always use the simpler single-prompt approach regardless of their complexity
- C) For tasks where ChatGPT performs at 80% quality or better in a single prompt — chaining only adds value when single prompts produce clearly inadequate output
- D) For tasks with more than four stages — beyond four prompts, chains become difficult to manage and produce diminishing quality improvements

**Question 7:** What is the core mindset this lesson teaches about prompt chaining?

- A) Chaining is pipeline thinking — the design work happens before opening ChatGPT, deciding what stages exist, what each produces, and what the evaluation criterion is at each selection point ✅
- B) Chaining is primarily about quantity — more prompts produce better outputs because each prompt refines the previous, with quality improving proportionally to the number of steps
- C) Chaining should replace all single-prompt interactions — the four-stage structure improves every type of task and should become the default prompting approach
- D) Chaining is a workaround for ChatGPT's limitations — as models improve, single prompts will handle complex tasks effectively, making chaining a temporary technique

---

## 🔑 Key Takeaways

- Prompt chaining is a sequence of prompts where each output feeds the next — distinct from chain-of-thought (reasoning within one prompt) and producing results impossible from any single prompt
- Three reasons single prompts fail on complex jobs: competing constraints split attention, early decisions lock in prematurely, no mid-course correction opportunity
- Four-stage chain structure: Diverge (generate options) → Evaluate/Select (filter and choose) → Develop (build out) → Refine (polish for purpose)
- Three chain examples: Research-to-Article (eight angles → two selected → one outlined → drafted), Strategic Analysis (all factors → top factors → scenarios → decision), Hiring (scorecard → interview questions → rubric → job posting)
- The handoff is critical: paste or explicitly reference the previous output in the next prompt — don't assume the model carries forward without explicit direction
- Chain when: multiple distinct thinking types, early decisions constrain later ones, mid-stage evaluation improves final output
- Don't chain when: single-step tasks, speed over quality, output short enough that re-prompting is faster than designing the chain

---

## ➡️ Next Lesson

**Lesson 87 — OpenAI's Reasoning Models: When to Use o1, o3, and the Thinking Models**

*"Lesson 86 built multi-step workflows across standard ChatGPT. Lesson 87 introduces a fundamentally different model type: OpenAI's reasoning models (o1, o3, and their variants) that spend extended time thinking before responding. These models are not just 'better ChatGPT' — they have different strengths, different costs, different latency, and are the right tool for a specific category of hard problem. This lesson teaches when they earn their place and when standard GPT-4 is still the right choice."*
