# MastermindAI — Open-Weight AI Models Mastery
## Module 2 — Lesson 8
### "Prompting GLM-5.2 Well — Patterns That Work With Its Architecture"

---

## 🎯 Goal

By the end of this lesson you'll have the specific prompting patterns that leverage GLM-5.2's agentic architecture — writing task descriptions that activate long-horizon execution, structuring context to use the 1M-token window effectively, and specifying thinking mode deliberately. The core idea: GLM-5.2 responds to different prompting patterns than a conversational model — writing requests the way you'd write them to ChatGPT leaves significant capability on the table.

---

## 📖 Lesson Text

**GLM-5.2 was trained to receive a task and execute it — not to answer a question and wait for the next one. That architectural difference should change how you write prompts. Most users don't adjust, and they get results that are significantly below what the model can actually produce.**

---

**The core prompting shift: task description vs question**

The most important adjustment when moving from conversational AI to an agentic model:

**Conversational framing (suboptimal for GLM-5.2):**
*"Can you help me refactor the authentication module? It's a bit messy."*

**Task description framing (optimal for GLM-5.2):**
*"Refactor the authentication module in src/auth/auth.service.ts. Goals: (1) extract the token validation logic into a separate validateToken() function, (2) remove the three duplicate database calls on lines 47, 89, and 134 by consolidating to a single getUserById() call, (3) ensure all error cases return typed AuthError objects rather than throwing. Preserve all existing function signatures — nothing that calls this module should need to change. Run the existing test suite after refactoring to confirm nothing broke."*

The second version gives GLM-5.2 what its training expects: a concrete task, specific sub-goals, explicit constraints, and a success criterion. The model can execute this without needing to ask clarifying questions — which is exactly what an agentic model should do.

---

**The five components of a strong GLM-5.2 task description**

**1 — The task (specific, not general)**
What exactly should happen. Not "improve the code" but "extract X into Y, remove Z, add W." Specificity in the task description is how you get specific output rather than general suggestions.

**2 — The constraints (what must not change)**
Agentic models are trained to complete tasks — and sometimes that means changing things you didn't want changed. Explicit constraints prevent scope creep. "Preserve all existing function signatures." "Don't modify files outside the auth/ directory." "The public API must remain unchanged."

**3 — The success criterion (how you'll know it worked)**
"Run the existing tests." "The function should handle null input without throwing." "Output should be valid JSON that parses without errors." Success criteria give the model a way to self-verify before returning results.

**4 — The context (what the model needs to know that isn't in the files)**
Business logic that isn't captured in code. Architectural decisions that explain why something is structured the way it is. Known gotchas. "Note: the session table uses soft deletes — never use DELETE, always set deleted_at." This is the information that lives in your head, not in the files — make it explicit.

**5 — The scope boundary (what files, what layer)**
"Only modify files in src/auth/." "Don't touch the database schema." "Work within the existing service layer — don't add new routes." Scope boundaries are especially important for agentic models operating across large codebases where the surface area of possible changes is large.

---

**Structuring context for the 1M-token window**

GLM-5.2's 1M-token context is a capability, not a strategy. Including everything available isn't always optimal — what matters is including the right things in the right order.

**Structure context hierarchically:**

1. **Task description first** — the model should know what it's doing before seeing any code
2. **Most relevant files next** — the files that will be directly modified
3. **Dependency files** — the files that the modified code calls or is called by
4. **Reference files** — existing patterns you want the model to follow
5. **Background context last** — architectural notes, business logic, constraints that frame the task

This order matters because attention in language models is not perfectly uniform across the full context window. Critical information near the beginning and near the end of the context is typically processed with the most reliability. The task description at the top ensures the model's execution is anchored to your actual goal throughout.

**What to include vs exclude:**

Include: files directly modified, their immediate dependencies, test files for the affected code, existing examples of the pattern you want applied.

Exclude: unrelated parts of the codebase, generated files, package lock files, binary assets, documentation that doesn't affect the task.

The 1M-token window lets you be generous — but including the relevant portion of the codebase, not the whole thing, produces more focused and reliable output.

---

**Specifying thinking mode deliberately**

From L06: GLM-5.2 has default, High, and Max thinking modes. The mode should match the task, not default to whichever is most impressive.

**In a Cursor or Claude Code integration:** thinking mode may be configurable in the model settings or via system prompt. Check the specific integration's documentation for how to specify it.

**Via direct API:** pass the thinking mode as a parameter in your API call. The exact parameter name varies by API version — check Z.ai's current documentation.

**The rule stated plainly:**
- Generating boilerplate, writing functions to spec, simple refactors → default mode. No thinking overhead needed.
- Debugging non-obvious bugs, architectural decisions, code review → High mode. The extended reasoning catches things default mode misses.
- Hardest debugging sessions, novel algorithm design, major architectural choices → Max mode. Use deliberately, not habitually.

**A common error:** using High or Max mode for everything because "more thinking is better." It isn't — it's more expensive and slower, and for simple tasks the output quality difference is negligible. Calibrate mode to task complexity.

---

**Patterns that specifically leverage agentic capability**

**The end-to-end task pattern:**
Give GLM-5.2 a complete task from description to verification, not just a piece of it. "Add rate limiting to the login endpoint, write tests for the rate limiting behavior, and verify the existing authentication tests still pass." A complete task produces a complete result — you don't need to orchestrate each step.

**The pattern reference pattern:**
When you want the model to follow an existing pattern, include a clear example: "Implement the notifications service following the same pattern as the existing email service in src/services/email.service.ts — same dependency injection, same error handling, same method structure." This is more reliable than describing the pattern abstractly.

**The staged execution pattern:**
For very large tasks, describe them in logical stages: "Stage 1: refactor the database access layer. Stage 2: update the service layer to use the refactored access layer. Stage 3: update the tests. Complete each stage before moving to the next." Staged execution gives you natural verification checkpoints and makes it easier to catch errors before they propagate.

**The explicit file list pattern:**
For tasks spanning multiple files, name the files explicitly: "This task will require modifying: src/auth/auth.service.ts, src/auth/auth.controller.ts, src/middleware/auth.middleware.ts, and the corresponding test files. Review all of these before proposing changes." Explicit file lists reduce missed files and scope ambiguity.

---

**What to expect from GLM-5.2's output style**

GLM-5.2's outputs on coding tasks tend to be:
- Direct and implementation-focused — less preamble than ChatGPT or Claude on similar tasks
- More willing to make changes across multiple files in a single response
- Inclined to include verification steps when you've specified success criteria
- Sometimes less explanatory than conversational models — if you need explanation alongside the code, ask for it explicitly

If you're used to Claude or ChatGPT's more conversational output style, GLM-5.2's outputs may initially feel abrupt. This is a feature for agentic use — you asked for a task to be done, and it was done. If you need explanation, add "and explain the key decisions you made" to the task description.

---

**The mindset:**

GLM-5.2 is not a question-answering system you query. It's a task-execution system you commission. The mental model shift — from "asking for help" to "assigning a task to a capable engineer" — is what unlocks the model's actual capability. A capable engineer given a clear task description, explicit constraints, and a success criterion produces better output than one given a vague request for help. The same is true here.

---

## 🎙️ Audio Script

*"GLM-5.2 was trained to receive a task and execute it — not to answer a question and wait for the next one. Most users don't adjust their prompting style, and they get results significantly below what the model can produce.*

*The core shift: task description versus question. 'Can you help me refactor the authentication module? It's a bit messy.' versus 'Refactor the authentication module in src/auth/auth.service.ts. Goals: extract token validation into a separate function, remove three duplicate database calls, ensure all error cases return typed AuthError objects. Preserve all existing function signatures. Run the existing tests after refactoring.' The second gives GLM-5.2 what its training expects: a concrete task, specific sub-goals, explicit constraints, a success criterion.*

*Five components of a strong task description. The task — specific, not general. The constraints — what must not change, because agentic models will change things you didn't want changed if you don't say. The success criterion — how you'll know it worked. The context — business logic that lives in your head, not in the files. And the scope boundary — what files, what layer.*

*Context structure for the 1M-token window. Order matters: task description first, most relevant files next, dependencies, reference patterns, background context last. The critical information should be near the beginning and end of the context where attention is most reliable. Include files directly modified and their immediate dependencies; exclude unrelated code, generated files, lock files.*

*Thinking mode matches task complexity. Default for boilerplate and simple refactors. High for debugging non-obvious bugs and architectural decisions. Max for the hardest problems. A common error: using High or Max for everything because more thinking sounds better. It's more expensive, slower, and for simple tasks the quality difference is negligible.*

*Four patterns that leverage agentic capability. End-to-end task: give the full task from description to verification, not just a piece. Pattern reference: include a clear example of the pattern you want followed. Staged execution: describe large tasks in logical stages with verification checkpoints between them. Explicit file list: name every file the task will touch.*

*GLM-5.2 is not a question-answering system you query. It's a task-execution system you commission. The mental model shift — from asking for help to assigning a task to a capable engineer — is what unlocks the actual capability."*

---

## 🖥️ Visual Guide

**Screen 1:** Conversational framing vs task description framing — the same request written both ways, annotated with what each version gives the model to work with.

**Screen 2:** Five components of a strong task description — each labeled with its function and a concrete example.

**Screen 3:** Context hierarchy — task → relevant files → dependencies → reference patterns → background — shown as a prioritized stack.

**Screen 4:** Thinking mode decision tree — task type → mode choice → cost and quality tradeoff for each.

**Screen 5:** Four agentic patterns — end-to-end, pattern reference, staged execution, explicit file list — each with a one-line example.

**Screen 6:** Output style comparison — GLM-5.2's direct implementation focus vs ChatGPT/Claude's more conversational style — when each is a feature vs a limitation.

**Screen 7:** *"You're not asking for help."* Pause. *"You're commissioning a task."* Pause. *"Write accordingly."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Rewrite a Past Prompt:** Find a recent AI prompt you wrote that got mediocre results. Rewrite it using all five task description components. Note what changed.

**Part 2 — Write a Complete Task Description:** For your next real coding task, write the full task description before opening any AI tool. Does writing it out reveal anything about the task you hadn't fully specified?

**Part 3 — Context Structure Test:** For a task that requires multiple files, structure the context hierarchically (task → relevant files → dependencies → reference). Compare the output to a flat paste of all relevant files. Does the output differ?

**Part 4 — Mode Calibration:** Identify three upcoming tasks of different complexity levels. Assign a thinking mode to each based on the decision rule. After running them, was the mode choice right? Did the simpler task genuinely not benefit from High mode?

**Part 5 — The Decision Moment:** After this lesson, what's the single biggest change you'll make to how you write prompts for agentic models? Name it specifically — that's the habit this lesson is building.

---

## ✅ Quiz

**Question 1:** What is the core difference between conversational framing and task description framing for GLM-5.2?

- A) Conversational framing is shorter, which GLM-5.2 prefers — the model produces better output when given less context to process
- B) Task description framing provides a concrete task, specific sub-goals, explicit constraints, and a success criterion — what the model's agentic training expects — while conversational framing produces responses calibrated for back-and-forth dialogue rather than task execution ✅
- C) The framing difference only matters for very long tasks — short requests produce equivalent output regardless of whether they're framed conversationally or as task descriptions
- D) Conversational framing is better for creative tasks while task description framing is better for technical tasks — the choice depends on task type, not model architecture

**Question 2:** Why are explicit constraints ("preserve all existing function signatures," "don't modify files outside auth/") important in GLM-5.2 task descriptions?

- A) GLM-5.2 refuses to execute tasks without explicit constraints — the model requires boundary specification before it will make any changes
- B) Agentic models are trained to complete tasks — without constraints, they may change things you didn't want changed in pursuit of completing the stated goal more thoroughly ✅
- C) Constraints improve GLM-5.2's processing speed — the model executes faster when the solution space is bounded
- D) Explicit constraints activate High thinking mode automatically — they signal to the model that the task requires extended reasoning

**Question 3:** Why should the task description appear first in the context structure rather than the code files?

- A) The task description must be under 500 tokens to be processed correctly — placing it first ensures it's parsed before the token limit constraint applies
- B) Critical information near the beginning of the context receives more reliable attention — placing the task description first anchors the model's execution to your actual goal throughout the long context ✅
- C) Code files can only be processed after the task description — the model's parser requires natural language context before it can interpret code
- D) The task description controls which files are included in the context — placing it first allows the model to selectively load only the relevant files

**Question 4:** What is the most common error in thinking mode selection, and why is it an error?

- A) Never using High or Max mode — most tasks benefit from extended reasoning, and developers who default to standard mode consistently get lower quality output
- B) Using High or Max mode for everything because more thinking sounds better — it adds cost and latency without meaningful quality improvement for simple tasks where default mode output is already correct ✅
- C) Switching modes between requests in the same session — inconsistent mode selection prevents the model from building on its reasoning across a conversation
- D) Using Max mode for debugging — Max mode's exhaustive reasoning is too thorough for debugging tasks and should be reserved for algorithm design

**Question 5:** What does the "pattern reference pattern" accomplish that describing the pattern abstractly doesn't?

- A) Pattern references reduce token usage — showing an example uses fewer tokens than describing the pattern's properties
- B) Showing a concrete example from the existing codebase is more reliable than abstract description — "follow the same structure as email.service.ts" gives the model a definitive reference rather than a description the model must interpret ✅
- C) Pattern references activate GLM-5.2's fine-tuning mode — example references trigger specialized weights trained on pattern-matching tasks
- D) Abstract descriptions are processed with higher quality — concrete examples introduce specificity that limits the model's ability to find optimal implementations

**Question 6:** What explains GLM-5.2's more direct, less explanatory output style compared to ChatGPT or Claude?

- A) GLM-5.2 is trained on a smaller dataset — less training data produces more concise outputs with less contextual explanation
- B) GLM-5.2's agentic training optimizes for task completion over conversational explanation — it executes the task rather than narrating the process; explanation can be requested explicitly if needed ✅
- C) The MoE architecture suppresses explanatory text — active parameter routing reduces the model's tendency to generate verbose reasoning
- D) GLM-5.2's 1M-token context window makes explanations unnecessary — the model assumes you can see everything it references and doesn't need it explained

**Question 7:** What is the core mental model shift this lesson teaches for working with GLM-5.2?

- A) From writing short prompts to writing long ones — length correlates with output quality for agentic models
- B) From asking for help to commissioning a task — GLM-5.2 is a task-execution system, not a question-answering system; writing prompts as task assignments with complete specifications unlocks its actual capability ✅
- C) From technical to non-technical language — agentic models perform better with plain language than with technical specifications
- D) From single requests to multi-turn conversations — the model's agentic capability only activates across multiple conversational turns

---

## 🔑 Key Takeaways

- GLM-5.2 is trained for task execution, not question answering — adjust prompting style accordingly
- Five components of a strong task description: the task (specific), constraints (what must not change), success criterion (how you'll know it worked), context (what's in your head, not the files), scope boundary (which files and layer)
- Context structure hierarchy: task description first → relevant files → dependencies → reference patterns → background — critical information near the beginning where attention is most reliable
- Thinking mode matches task complexity: default for routine tasks, High for complex reasoning, Max for hardest problems — using High/Max universally adds cost without proportional quality gain
- Four agentic patterns: end-to-end task (complete from description to verification), pattern reference (concrete example over abstract description), staged execution (logical stages with checkpoints), explicit file list (name every file the task touches)
- GLM-5.2 outputs are direct and implementation-focused — less conversational than ChatGPT/Claude; add "explain the key decisions" if you need explanation
- Core mental model: commissioning a task from a capable engineer, not asking for help — complete specifications produce better output than vague requests

---

## ➡️ Next Lesson

**Lesson 9 — GLM-5.2 Cost Strategy: Getting Frontier Quality at Open-Weight Prices**

*"Architecture understood, access established, prompting calibrated. Lesson 9 focuses on the economic layer: how to structure your GLM-5.2 usage to maximize the cost advantage without sacrificing the quality you need. Token budgeting, thinking mode economics, when to route to a cheaper model vs when to use Max mode — the full cost strategy for serious GLM-5.2 usage."*
