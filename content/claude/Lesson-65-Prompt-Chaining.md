# MastermindAI — Claude Mastery
## Module 7 — Advanced — Lesson 65
### "Prompt Chaining and Sequential Workflows — Claude as a Process Engine"

---

## 🎯 Goal

By the end of this lesson you'll know how to design multi-step prompt chains where Claude's output from each step becomes structured input to the next — turning a complex, variable-quality task into a repeatable, high-quality process. The core idea: prompt chaining converts Claude from a question-answering tool into a process engine. The quality of a chained workflow consistently exceeds what a single comprehensive prompt produces.

---

## 📖 Lesson Text

**Most users approach Claude with a single comprehensive prompt: "Do this complex thing in one response." This works for simple tasks. For complex tasks — the ones with multiple distinct stages, specialized reasoning at each stage, or outputs that need to be consistent across many instances — the single-prompt approach produces variable, often mediocre results. Prompt chaining is the architecture that fixes this.**

---

**What prompt chaining is**

Prompt chaining means designing a workflow as a series of focused steps, where:
- Each step has a single, clear job
- The output of each step is structured to be the input of the next
- Claude's attention at each step is fully on that step's specific task

A chained workflow isn't longer than a single prompt — it's smarter. Each step gets Claude's full focus on a narrowly defined task. The accumulated result across steps is consistently better than what a single prompt asking for all of it at once produces.

---

**The anatomy of a chain: three step types**

**Step type 1 — Extraction steps**
Pull specific, structured information out of unstructured input.

*"From this raw interview transcript, extract: (1) every claim the subject made about [topic], (2) every hesitation or qualifier they added, (3) any points they returned to more than once. Format as three labeled lists."*

Extraction steps turn messy input into structured data. Their output is always structured — lists, tables, labeled sections — that can be reliably referenced in later steps.

**Step type 2 — Reasoning steps**
Apply judgment, analysis, or decision-making to structured input.

*"Given these extracted claims [from Step 1], identify: which are supported by evidence mentioned in the interview, which are assertions without evidence, and which contradict each other. For each contradiction, describe what would need to be true for both claims to be correct."*

Reasoning steps receive structured input and produce structured insight. They work best when the input is clean and specific — which is why extraction steps often precede them.

**Step type 3 — Production steps**
Generate the final deliverable from structured reasoning.

*"Using the evidence assessment from Step 2, write a summary of [subject]'s position on [topic] that: accurately represents supported claims, flags assertions-without-evidence as such, and notes the key contradiction and its implications. Audience: [specific audience]. Length: 400-500 words."*

Production steps receive clean, structured input and produce the final output. Because the thinking was done in the reasoning step, the production step can focus entirely on craft — tone, structure, clarity — rather than dividing attention between analysis and writing.

---

**Why chains produce better output than single prompts**

**Reason 1 — Focused attention**
When a single prompt asks for extraction, analysis, and writing simultaneously, Claude divides its attention across all three. Extraction may be incomplete because attention was divided with analysis. Analysis may be shallow because attention was divided with writing. In a chain, each step gets full attention.

**Reason 2 — Error containment**
In a single prompt, an error in the extraction phase contaminates the analysis and the writing. In a chain, you review the extraction output before passing it to analysis. A bad extraction is caught and corrected before it affects anything else.

**Reason 3 — Quality gates**
Each step output can be reviewed before it becomes the input to the next step. You can see whether the extraction is complete, whether the reasoning is sound, before the final deliverable is produced. Single prompts produce the whole thing — including any errors — in one shot.

**Reason 4 — Reproducibility**
The same chain applied to different inputs produces consistently structured output. A single comprehensive prompt applied to different inputs produces variably structured output. If you run this workflow ten times, chains produce ten consistently structured results; single prompts produce ten results in whatever structure seemed appropriate to Claude that time.

---

**Designing a chain: the process**

**Step 1 — Identify the natural stages of your task**

Every complex task has natural stages. Content analysis: gather → extract → analyze → synthesize → write. Research summary: collect → categorize → assess credibility → synthesize → recommend. Proposal writing: understand requirements → research options → assess fit → draft → refine.

Map the stages before writing any prompts. The chain's structure should reflect the natural stages of the task, not an arbitrary division.

**Step 2 — Define the handoff format for each stage**

Each step's output must be in a format that the next step can reliably use. The handoff format should be:
- Structured (labeled sections, bullet lists, numbered items — not flowing prose)
- Complete (everything the next step needs, nothing it doesn't)
- Explicit (clear labels, not implied)

*"Output your analysis as: SUPPORTED CLAIMS: [list] / UNSUPPORTED ASSERTIONS: [list] / CONTRADICTIONS: [list, each with the two conflicting claims]"*

Explicit output format instructions are what make chains reliable. Without them, Claude may produce output that's hard to reference in the next step.

**Step 3 — Write each step prompt independently**

Each step prompt should make sense and produce good output even without knowing what steps came before or after. This is the discipline that keeps chains maintainable — if a step is only understandable in context, it's fragile.

**Step 4 — Run the chain and review each handoff**

The power of chaining isn't automation — it's quality gates at each handoff. Review the output of each step before passing it to the next. This is where you catch extraction gaps, reasoning errors, and framing problems before they compound.

---

**Chain patterns that work across many use cases**

**The research-to-brief chain**
Step 1: Extract key claims and evidence from source material
Step 2: Assess credibility and relevance of each claim
Step 3: Identify gaps and questions the sources don't answer
Step 4: Write a structured brief incorporating all of the above

**The document-analysis chain**
Step 1: Extract all obligations, rights, and conditions from the document
Step 2: Flag any ambiguous language and what each ambiguity could mean
Step 3: Identify any provisions that conflict with each other
Step 4: Produce a clear-language summary for [specific audience]

**The feedback-to-revision chain**
Step 1: Extract all feedback comments and categorize them (structural, clarity, accuracy, tone)
Step 2: For each comment, identify what change is required and assess priority
Step 3: Produce the revised document incorporating high-priority changes, with notes on lower-priority items

---

**When not to chain**

Chaining adds overhead — more steps, more prompts, more review. It's not always worth it.

Use a single prompt when:
- The task is genuinely simple and one-dimensional
- Consistency across multiple instances isn't required
- Speed matters more than quality
- You'll review the full output carefully regardless

Use a chain when:
- The task has multiple distinct reasoning stages
- Consistency matters (you'll run this workflow many times)
- Quality gates between stages are worth the overhead
- The single-prompt version produces variable or shallow output

---

**The mindset:**

Chaining is how you make Claude's work reproducible. A single brilliant prompt can produce a great output once. A well-designed chain produces consistently good output every time — across different inputs, different days, different team members running it. If a workflow matters enough to do repeatedly, it matters enough to chain.

---

## 🎙️ Audio Script

*"Most users approach Claude with a single comprehensive prompt: do this complex thing in one response. For simple tasks, this works. For complex tasks — multiple distinct stages, specialized reasoning at each stage, outputs that need to be consistent — the single-prompt approach produces variable results. Prompt chaining is the architecture that fixes this.*

*Three step types. Extraction steps: pull specific, structured information out of unstructured input. Output is always structured — lists, tables, labeled sections. Reasoning steps: apply judgment and analysis to structured input from the extraction. Production steps: generate the final deliverable from structured reasoning. Each step gets Claude's full attention on a single, clear task.*

*Why chains beat single prompts. Focused attention — simultaneous tasks divide Claude's attention; chained steps each get full focus. Error containment — you review extraction before it becomes analysis input; a bad extraction is caught before it affects anything else. Quality gates — each step output is reviewable before the next step. And reproducibility — the same chain on different inputs produces consistently structured output; a single comprehensive prompt produces whatever structure seemed appropriate that time.*

*Designing a chain: map the natural stages of your task first. Define the handoff format explicitly — structured, complete, labeled. Write each step prompt so it makes sense independently. And review each handoff before passing to the next step.*

*When not to chain: simple one-dimensional tasks, when speed matters more than quality, when you'll review the full output carefully regardless. When to chain: multiple distinct reasoning stages, when you'll run this workflow many times, when the single-prompt version produces variable output.*

*Chaining is how you make Claude's work reproducible. A brilliant single prompt produces a great output once. A well-designed chain produces consistently good output every time."*

---

## 🖥️ Visual Guide

**Screen 1:** Single prompt vs chain — same task, the single prompt dividing attention vs the chain providing full focus at each step.

**Screen 2:** Three step types — Extraction (unstructured → structured), Reasoning (structured → insight), Production (insight → deliverable) — shown as a pipeline.

**Screen 3:** Four reasons chains outperform single prompts — focused attention, error containment, quality gates, reproducibility.

**Screen 4:** The handoff format principle — structured, complete, explicit — with an example of good vs vague handoff format instructions.

**Screen 5:** Three chain patterns — research-to-brief, document-analysis, feedback-to-revision — each as a step sequence.

**Screen 6:** When to chain vs single prompt — the decision criteria shown as a simple filter.

**Screen 7:** *"A brilliant prompt produces a great output once."* Pause. *"A well-designed chain produces consistently good output every time."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Map a Workflow:** Identify a complex task you do repeatedly that currently uses a single prompt. Map its natural stages — what are the distinct reasoning or processing phases?

**Part 2 — Design the Handoff Format:** For the transition between each stage you identified, write the explicit output format instruction. Is each handoff structured, complete, and labeled?

**Part 3 — Build a Three-Step Chain:** Take a real input you have (a document, a dataset, a set of notes) and run it through a three-step extraction → reasoning → production chain. Compare the output to what a single comprehensive prompt produces on the same input.

**Part 4 — Review a Handoff:** After running Step 1, review its output before passing it to Step 2. What would you have missed if you hadn't reviewed it? What correction did the review catch?

**Part 5 — The Decision Moment:** After completing the chain, identify one workflow you currently run with a single prompt that would benefit from being chained. Name it and outline the steps. That workflow is your chain-building priority.

---

## ✅ Quiz

**Question 1:** What is the core problem with single comprehensive prompts for complex tasks?

- A) Single prompts exceed Claude's context window for most complex tasks — the token limit requires breaking complex tasks into multiple prompts
- B) Claude divides its attention across all simultaneous sub-tasks, producing variable-quality output where each component gets less focus than it would as a dedicated step — the whole is less than the sum of the parts ✅
- C) Single prompts are more expensive — they consume more API credits than equivalent chained prompts
- D) Claude can only handle one task type at a time — asking for extraction and analysis simultaneously triggers a mode conflict

**Question 2:** What must the handoff format between chain steps always be, and why?

- A) Flowing prose — natural language handoffs are more reliably interpreted than structured formats
- B) Structured (labeled sections, lists, explicit formatting), complete (everything the next step needs), and explicit (clear labels, not implied) — these properties make the handoff reliably usable as input to the next step without ambiguity ✅
- C) As short as possible — brief handoffs reduce the total token count across the chain
- D) Identical in format to the final deliverable — consistency in format across all steps reduces Claude's formatting overhead

**Question 3:** What is "error containment" in a prompt chain, and why doesn't single-prompt execution have it?

- A) Error containment means Claude checks its own work before responding — this only works when the response has multiple sections
- B) Each step's output can be reviewed before becoming the next step's input — extraction errors are caught before they contaminate analysis, which is caught before it affects writing; single prompts produce the whole thing including any errors in one shot ✅
- C) Error containment refers to hiding errors from the final output — chains suppress intermediate errors that would appear in single-prompt responses
- D) Error containment means each step has a lower error rate — focused prompts statistically produce fewer errors per step regardless of whether intermediate output is reviewed

**Question 4:** Why should each step prompt be written to make sense independently, without relying on context from previous steps?

- A) Independent step prompts are required by Claude's session architecture — context from previous conversations isn't automatically available
- B) This is the discipline that keeps chains maintainable — if a step is only understandable in context, it's fragile; independently interpretable steps can be modified, reused, or debugged without understanding the whole chain ✅
- C) Independent prompts are shorter — removing contextual dependencies reduces prompt length and improves performance
- D) Claude processes independent prompts faster — removing cross-step references reduces Claude's reasoning overhead per step

**Question 5:** When is a single prompt preferable to a chain?

- A) Never — chains always produce better output than single prompts regardless of task complexity
- B) When the task is genuinely simple and one-dimensional, when consistency across multiple runs isn't required, when speed matters more than quality, or when you'll carefully review the full output regardless — chaining adds overhead that isn't always worth the quality improvement ✅
- C) When the task involves code — code generation works better with single comprehensive prompts than with chained steps
- D) When working with Claude through the web interface — chains require API access to implement correctly

**Question 6:** What is the "quality gate" advantage of prompt chaining?

- A) Claude applies stricter quality standards when it knows a chain is in progress — the quality gate is internal to Claude's reasoning
- B) Each step's output is reviewable before it becomes the next step's input — you see whether the extraction is complete and the reasoning is sound before the final deliverable is produced, allowing correction before errors compound ✅
- C) Quality gates refer to the formatting requirements at each handoff — structured formats prevent quality degradation
- D) The quality gate advantage means chains never produce incorrect output — the multi-step structure eliminates errors entirely

**Question 7:** What is the core mindset this lesson teaches about prompt chaining?

- A) Chains are complex workflows for technical users — most Claude users should stick with single prompts for reliability
- B) Chaining is how you make Claude's work reproducible — a well-designed chain produces consistently good output every time across different inputs and different users, which is what makes a workflow worth designing rather than improvising ✅
- C) Chains are primarily a cost optimization — breaking prompts into steps reduces total token consumption
- D) Chaining is only valuable for very long documents — the complexity only justifies the overhead when the input exceeds a certain length

---

## 🔑 Key Takeaways

- Prompt chaining divides complex tasks into focused steps where each step gets full attention on a single clear job — consistently outperforming single comprehensive prompts on complex tasks
- Three step types: Extraction (unstructured → structured data), Reasoning (structured data → insight), Production (structured insight → final deliverable)
- Four advantages over single prompts: focused attention, error containment (catch errors before they compound), quality gates (review each handoff), reproducibility (consistent structure across many runs)
- Handoff format requirements: structured, complete, explicit — these properties make outputs reliably usable as the next step's input
- Each step prompt should be independently interpretable — fragile chains depend on context; robust chains make sense on their own
- When to chain: multiple distinct reasoning stages, repeated workflows, when consistency matters, when single-prompt output is variable
- When not to chain: simple tasks, when speed matters more than quality, when you'll review the whole output carefully regardless
- Chaining converts a brilliant-sometimes workflow into a consistently-good workflow

---

## ➡️ Next Lesson

**Lesson 66 — MCP Connectors at Depth: Building Real Connected Workflows**

*"Chaining gives Claude sequential intelligence within a conversation. MCP gives Claude live access to your tools and data. Lesson 66 goes beyond the L38 introduction to show what MCP actually enables when used deliberately — the specific connection patterns that create real leverage, and the honest limits that prevent common frustrations."*
