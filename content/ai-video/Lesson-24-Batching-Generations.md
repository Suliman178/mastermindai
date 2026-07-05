# AI Video Mastery (Runway, Sora & Generative Video Tools)
## Module 5 — Lesson 24
### "Batching Generations — How Professionals Generate at Scale"

---

## 🎯 Goal

By the end of this lesson you'll know how to structure generation sessions so that a multi-clip production runs efficiently — with minimal context-switching, maximum use of generation time, and a clear system for managing outputs as they accumulate. The core idea: the difference between a 20-clip production that takes a day and one that takes a week is almost entirely in how generation sessions are structured, not in how many clips there are.

---

## 📖 Lesson Text

**Generating clips one at a time, stopping to evaluate each one, adjusting, regenerating, then moving to the next — this is how most people work through a multi-clip production. It's also why most multi-clip productions take longer than they need to. Batching is the alternative: structuring generation sessions to run efficiently in parallel, front-loading setup, and separating generation from selection and evaluation.**

The principle is the same as any production discipline: do similar tasks together rather than context-switching between different types of tasks. Generation is one type of task. Evaluation and selection is another. Editing and sequencing is a third. Running all three in parallel on each clip produces maximum context-switching and minimum efficiency. Running them in dedicated phases produces the opposite.

---

**The three-phase production structure**

**Phase 1 — Brief and anchor preparation (before any generation)**

Everything that must be prepared before generation starts:
- Shot plan completed (Lesson 23) — every clip has its four elements
- Anchor images sourced or generated — every clip that needs image-to-video anchoring has its anchor ready before the session opens
- Prompts drafted — every clip's prompt written from the control specification in the shot plan
- Tool accounts open with credits checked — no mid-session interruptions for account issues

The time invested in Phase 1 is the time that makes Phase 2 fast. Stopping mid-generation session to source an anchor image, draft a prompt, or check credits breaks the flow and introduces the context-switching overhead batching is designed to eliminate.

**Phase 2 — Generation in batches by tool**

Structure generation sessions by tool, not by clip sequence. All Runway clips generated in one Runway session. All Kling clips in one Kling session. All Luma clips in a third session.

Why tool batching beats sequential clip generation:
- Each tool has its own interface, settings defaults, and behavior — staying in one tool eliminates the interface context-switching overhead
- Tool-specific prompt behavior is fresh in mind — the adjustments that improve Kling output stay active when you're running ten Kling clips sequentially
- Credit systems and generation queues are tool-specific — batching in one tool lets you monitor and manage those more efficiently

**Within each tool session:**

Generate in sub-batches by clip type, not one-at-a-time:
- All standard clips first (1-3 generations each, expected to work) → generate, let them run
- All artifact-prone clips second (5-10 generations each, expected variability) → generate in larger batches
- All hero/high-stakes clips last (Layer 3 decisions, compare output) → generate after the standard clips are done, with full attention

**Do not evaluate during generation.** Set the clips running, let them generate, and begin drafting the next batch's prompts while the current batch runs. Evaluation happens in Phase 3.

**Phase 3 — Selection and evaluation (after all generation is complete)**

With all clips generated, run a dedicated selection pass:

1. **First pass — eliminate failures:** go through all generations, eliminate obvious technical failures (severe artifacts, identity collapse, complete prompt misreads) without deliberation. This is fast — most eliminations are clear.

2. **Second pass — rank remaining:** within each clip's generations, rank the remaining options best to worst against the clip's production brief (from the shot plan). Best doesn't mean most impressive — it means most successfully achieving the brief.

3. **Third pass — check continuity:** review the selected clips in sequence. Do they work together? Does the visual language hold? Are there lighting or color inconsistencies between clips that should be re-generated to match better?

4. **Flag for re-generation:** note any clips that need to be re-generated — either because all generations failed or because a continuity issue requires a re-shot. These go into the next Phase 2 session.

---

**The naming and asset management system**

In a multi-clip production, asset management becomes critical. Generated clips accumulate fast. Without a system, you lose track of which generation belongs to which clip, which version was selected, and which clips still need re-generation.

A simple but reliable naming convention:

```
[Production]-[ClipNumber]-[Tool]-[Version].[extension]
ProductDemo-C01-Runway-v3.mp4
ProductDemo-C02-Kling-v7.mp4
ProductDemo-C03-Luma-v1.mp4
```

Three elements: the production identifier, the clip number from the shot plan, the tool, and the version number. The selected version gets a suffix: `_SELECTED`.

```
ProductDemo-C02-Kling-v7_SELECTED.mp4
```

A single folder per production. Within it, one sub-folder per clip. The `_SELECTED` file in each sub-folder is what goes to editing.

This is not over-engineering — without it, a 20-clip production generates 100+ files and the selected clips become unfindable.

---

**The generation budget system**

From Lesson 15: different clip types need different generation budgets. In the batching workflow, this translates to a session budget:

| Clip type | Generations per clip | Session example (5 clips) |
|---|---|---|
| Standard | 1-3 | 5-15 total |
| Artifact-prone | 5-10 | 25-50 total |
| Hero/high-stakes | 10-20 | 50-100 total |

Before a generation session, calculate the total expected generations. Match against available credits. If credits are insufficient, prioritize: standard clips first (most likely to succeed on small budgets), hero clips last (most credit-intensive).

---

**Parallel tool sessions**

For productions with clips across multiple tools, consider running parallel sessions across two tools simultaneously — starting a Runway batch and a Kling batch at the same time, then reviewing outputs from both in Phase 3.

This works well when:
- The clips in each tool batch are independent (no continuity links between the Runway clips and the Kling clips)
- Credit systems are separate (which they are — Runway credits and Kling credits don't share a pool)
- You can monitor both queues without losing track

Parallel sessions can roughly halve the wall-clock time of a multi-tool production without increasing the actual generation work.

---

**The re-generation loop**

Most productions require at least one re-generation cycle after Phase 3. The loop:

```
Phase 2 (generate) → Phase 3 (select) → flag re-gens → 
Phase 2 again (re-generate flagged clips) → Phase 3 again (select from re-gens)
```

Budget for this loop explicitly. A 20-clip production typically has 3-5 clips that need re-generation. Not budgeting for this loop means the production stalls at the end when it's closest to done.

---

**The mindset:**

Professionals who ship AI video at scale don't generate faster — they wait more efficiently. The generation itself runs at the same speed regardless of how it's structured. What batching changes is the ratio of active thinking time to waiting time. Sequential one-at-a-time generation means constant context-switching and evaluation while clips are still generating. Batched generation means full focus during prompt preparation, then full attention during evaluation, with generation running in between. Same clips. Same quality. More efficient use of the production time.

---

## 🎙️ Audio Script

*"Generating clips one at a time, stopping to evaluate, adjusting, regenerating — this is how most people work through a multi-clip production. It's also why most multi-clip productions take longer than they need to. Batching is the alternative: structuring sessions to run efficiently, front-loading setup, and separating generation from selection.*

*Three phases. Phase one: preparation before any generation starts. Shot plan complete. Anchor images ready. Prompts drafted. Tool accounts open, credits checked. The time in phase one is what makes phase two fast. Stopping mid-session for a missing anchor or an undrafted prompt breaks flow.*

*Phase two: generation in batches by tool. All Runway clips in one Runway session. All Kling clips in one Kling session. Tool batching eliminates interface context-switching, keeps tool-specific prompt knowledge fresh, and makes credit management clean. Within each tool session: standard clips first — small budgets, let them run. Artifact-prone clips second — larger batches. Hero clips last — full attention. And do not evaluate during generation. Set clips running, draft the next batch's prompts while they generate.*

*Phase three: selection after all generation is complete. First pass: eliminate obvious failures fast — severe artifacts, complete misreads. Second pass: rank remaining options against each clip's brief. Best means most successfully achieving the brief, not most impressive. Third pass: check clips in sequence for continuity — lighting, color, visual language. Flag anything needing re-generation.*

*Asset management: name every file with production, clip number, tool, and version. The selected version gets underscore SELECTED. One folder per production, one sub-folder per clip. Without this, a 20-clip production generates a hundred files and the selected clips become unfindable.*

*Budget for the re-generation loop. Most productions need 3 to 5 re-gens after the first selection pass. Not budgeting for this stalls the production when it's closest to done.*

*Professionals don't generate faster. They wait more efficiently. Batching changes the ratio of active thinking to waiting — same clips, same quality, more efficient use of production time."*

---

## 🖥️ Visual Guide

**Screen 1:** Sequential generation (generate one, evaluate, adjust, next) versus batched generation (prepare all, generate all by tool, evaluate all). Same 10 clips. Different time to completion.

**Screen 2:** The three phases shown as a production timeline — Phase 1 (preparation), Phase 2 (generation by tool), Phase 3 (selection and evaluation).

**Screen 3:** Phase 2 tool batching — Runway session, Kling session, Luma session shown as parallel tracks on a timeline.

**Screen 4:** Phase 3 selection — three-pass evaluation shown: eliminate failures, rank against brief, check continuity.

**Screen 5:** The naming convention shown as a file system — production folder, clip sub-folders, versioned files, SELECTED suffix.

**Screen 6:** The generation budget table by clip type, with a session calculation example.

**Screen 7:** *"Same clips. Same quality."* Pause. *"More efficient use of the time."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Prepare Before Opening:** For your next multi-clip session, complete all Phase 1 preparation before opening any tool. Write all prompts, source all anchors, check all accounts. Notice how the session runs differently when you start with everything ready.

**Part 2 — Batch by Tool:** If your production has clips across multiple tools, run all of one tool's clips before moving to the next. Compare the efficiency versus your normal sequential workflow.

**Part 3 — Separate Generation from Evaluation:** During a generation session, start a second batch while the first is generating — draft those prompts instead of watching the first batch complete. Notice how much more gets done in the same session time.

**Part 4 — Run the Three-Pass Selection:** After a multi-generation session, apply the three-pass selection: eliminate, rank against brief, check continuity. Time how long this takes versus your normal approach of evaluating each clip as it generates.

**Part 5 — The Decision Moment:** Estimate how long your last multi-clip production took. Map it against the three-phase structure — where was most of the time spent? Was it in generation (unchangeable), or in context-switching and inefficient evaluation (changeable)? The answer tells you how much time batching will save on your next production.

---

## ✅ Quiz

**Question 1:** What is the core inefficiency that batching is designed to eliminate?

- A) Context-switching between generation, evaluation, and editing — running all three in parallel on each clip produces maximum overhead; running them in dedicated phases produces maximum efficiency ✅
- B) The cost of generating too many versions per clip — batching limits the number of generations per clip to the minimum needed, reducing credit consumption
- C) The quality variation between generations — batching groups similar clips together so the model produces more consistent output across related prompts
- D) Tool interface complexity — batching reduces the number of times the tool interface must be learned by limiting generation to one tool per production

**Question 2:** Why does Phase 1 (preparation) make Phase 2 (generation) faster?

- A) Stopping mid-session for missing anchors, undrafted prompts, or account issues breaks flow and reintroduces the context-switching overhead batching is designed to eliminate ✅
- B) Phase 1 pre-processes all prompts through the tool's API, so they are already queued when Phase 2 begins, reducing individual generation time
- C) Phase 1 allows the tools to "warm up" before the main generation session, improving output quality for all subsequent generations in Phase 2
- D) Phase 1 is required by most tools as a technical prerequisite — tools won't accept generation requests without first completing a preparation checklist

**Question 3:** Why batch by tool (all Runway clips together) rather than by clip sequence?

- A) Tool batching eliminates interface context-switching, keeps tool-specific prompt knowledge fresh, and makes credit management cleaner than switching between tools per clip
- B) Tools charge lower rates when multiple clips are generated in the same session — batching by tool produces significant cost savings on multi-clip productions
- C) Generating all clips in one tool before switching ensures the clips will match each other visually, since the same tool produces more consistent output across multiple generations ✅
- D) Most tools limit the number of daily generations — batching by tool ensures each tool's daily limit is used efficiently before moving to the next

**Question 4:** What is the three-pass Phase 3 selection process?

- A) Eliminate obvious failures → rank remaining against the clip's brief → check selected clips in sequence for continuity — in that order ✅
- B) Select the best generation from each clip → compare all selections → eliminate any that don't meet minimum quality threshold
- C) Review all clips simultaneously → rank them against each other globally → select the top-ranked clip from each clip number
- D) Evaluate one clip at a time in sequence → make final selection for each before moving to the next → never revisit a clip once selected

**Question 5:** What is the naming convention purpose, and what does the SELECTED suffix accomplish?

- A) Without a system, a 20-clip production generates 100+ files and selected clips become unfindable — SELECTED marks the version that goes to editing from each clip's folder ✅
- B) The naming convention is required by most editing software to recognize AI-generated files — without it, clips don't import correctly into the editing timeline
- C) SELECTED files are automatically backed up by the tool's cloud system — the suffix triggers a backup protocol that protects the chosen generation from accidental deletion
- D) The naming convention is used for billing — tools charge differently based on whether files are marked as selected or as drafts in the production workflow

**Question 6:** Why should the re-generation loop be budgeted for explicitly before starting production?

- A) Most productions need 3-5 re-gens after the first selection pass — not budgeting for this stalls the production when it's closest to completion
- B) Re-generation costs more than first-generation — tools charge a premium for clips generated in the same production after the initial batch
- C) Re-generation requires starting a new session from scratch — explicit budgeting ensures enough time is allocated for this technically complex restart process
- D) The re-generation loop is optional — explicitly budgeting for it is only necessary for productions with strict deadlines where unexpected delays are unacceptable ✅

**Question 7:** What is the core mindset this lesson teaches about batching?

- A) Professionals don't generate faster — they wait more efficiently; batching changes the ratio of active thinking to waiting without changing generation speed or quality ✅
- B) Speed is the primary goal of batching — the same quality is less important than reducing total production time when working at scale
- C) Batching is an advanced technique that only applies to large productions — for productions under 10 clips, sequential one-at-a-time generation is just as efficient
- D) Batching reduces quality — generating in large volumes means less attention per clip, making batching a speed-quality tradeoff rather than a pure efficiency gain

---

## 🔑 Key Takeaways

- Batching separates generation, evaluation, and editing into dedicated phases — eliminating the context-switching overhead of sequential one-at-a-time generation
- Three phases: Phase 1 (prepare everything before opening any tool — prompts, anchors, accounts, credits), Phase 2 (generate in batches by tool), Phase 3 (select in three passes — eliminate, rank against brief, check continuity)
- Tool batching: all Runway clips in one session, all Kling clips in another — keeps interface knowledge fresh and makes credit management cleaner
- Do not evaluate during generation — start the next batch's prompts while the current batch runs
- Asset naming: `[Production]-[ClipNumber]-[Tool]-[Version]` with `_SELECTED` suffix — without this, 100+ files in a 20-clip production become unmanageable
- Budget for the re-generation loop: most productions need 3-5 re-gens after the first selection pass
- Professionals don't generate faster — they wait more efficiently

---

## ➡️ Next Lesson

**Lesson 25 — Selecting Takes: Editing Thinking, Not Prompting Thinking**

*"Lesson 24 showed how to generate efficiently. Lesson 25 teaches how to select — the skill of evaluating a pool of generated clips and choosing the best one for each clip's purpose. Selecting takes is not about finding the most impressive generation. It's about finding the generation that best serves the production brief — which requires editing thinking, not prompting thinking."*
