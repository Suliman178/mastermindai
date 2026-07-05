# AI Video Mastery (Runway, Sora & Generative Video Tools)
## Module 4 — Lesson 22
### "Choosing the Right Tool Per Job — A Decision Framework"

---

## 🎯 Goal

By the end of this lesson you'll be able to route any clip to the right tool in under a minute — using a decision framework that integrates everything from Module 4 into one fast, reliable process. The core idea: tool selection isn't a judgment call made from gut feeling — it's a structured decision made from production requirements.

---

## 📖 Lesson Text

**Module 4 gave you deep knowledge of five tools. This lesson gives you the framework that makes that knowledge usable under production pressure — when you have a clip brief in front of you and need to make a fast, defensible decision about which tool produces the best result for that specific job.**

The framework has three decision layers, applied in order. Most clips are routed by the first or second layer. The third layer handles edge cases and high-stakes decisions.

---

**The three-layer decision framework**

**Layer 1 — Eliminate by production requirement**

These are binary decisions. If a clip has any of these requirements, it eliminates certain tools immediately:

| Requirement | Eliminates | Use |
|---|---|---|
| Multi-clip continuity needed | Pika, Luma, Sora (workflow) | Runway |
| Human performance is central | Pika, Luma, Sora (motion) | Kling |
| Must be concept-tested before final | — | Pika first |
| Maximum quality, single clip, no continuity | — | Sora candidate |
| Product/abstract, no humans, smooth aesthetic | — | Luma candidate |
| Complex workflow (inpaint, extend, V2V) | All others | Runway |

Apply Layer 1 first. If one tool is clearly indicated by a hard requirement, use it. If no hard requirement eliminates the field, move to Layer 2.

**Layer 2 — Match to primary production value**

If Layer 1 doesn't produce a clear answer, identify the primary value this clip needs to deliver:

- **Control and precision** → Runway (executes planned shots most reliably)
- **Single-clip visual quality** → Sora (quality ceiling, scene coherence)
- **Natural human performance** → Kling (human motion gap)
- **Speed of iteration** → Pika (fastest generation)
- **Smooth product aesthetic** → Luma (fluid motion, product light)

One primary value, one tool. Most clips have a clearly dominant value once you name it.

**Layer 3 — Test and compare when it matters**

For high-stakes clips — the hero shot, the opening sequence, the featured product moment — the decision isn't made in advance. It's made empirically:

1. Generate the clip in the two most plausible tools (usually Runway and one other)
2. Compare outputs honestly against the clip's brief
3. Select the best result

Layer 3 is for the 10-20% of clips where the difference matters enough to justify generating twice. The other 80-90% should be routed by Layer 1 or 2 without second-guessing.

---

**The decision in practice — five clip types**

**Clip type 1: A product rotates slowly on a marble surface, warm light**
- Layer 1: no continuity needed, no human subject, no complex workflow
- Layer 2: smooth product aesthetic
- → **Luma** (or Runway if it needs to match other clips in a sequence)

**Clip type 2: A woman walks confidently through an office lobby**
- Layer 1: human performance is central
- → **Kling** immediately

**Clip type 3: An establishing aerial shot of a city at golden hour for a brand film**
- Layer 1: no continuity needed, no human subject
- Layer 2: single-clip visual quality and scene coherence
- → **Sora** (generate multiple, select best)

**Clip type 4: Clip 3 of 8 in a product sequence — same product, matched environment**
- Layer 1: multi-clip continuity needed
- → **Runway** immediately

**Clip type 5: Testing whether a product demo concept works before committing to final generation**
- Layer 1: must be concept-tested first
- → **Pika** first, then Runway for final

---

**The framework under time pressure**

Production often means making tool decisions quickly. The framework compresses to three questions:

1. **Does this clip need to match another clip?** → Yes: Runway. No: continue.
2. **Is the primary subject a human performing naturally?** → Yes: Kling. No: continue.
3. **What's the primary value: quality, speed, smooth aesthetic, control?** → Route accordingly.

Three questions. Under a minute. Most clips resolved.

---

**When the framework fails — three edge cases**

**Edge case 1: Two requirements conflict**
A clip needs both human performance (→ Kling) and multi-clip continuity (→ Runway). Resolution: generate the clip in Kling for motion quality, extract the last frame, use it as a Runway anchor for the next clip. Kling handles the generation; Runway handles the continuity architecture.

**Edge case 2: The tool indicated is unavailable**
Sora access is down. The hero clip was a Sora candidate. Resolution: generate in Runway with strong atmosphere and cinematic language. The result may not match Sora's quality ceiling, but Runway's controllability often produces an acceptable substitute. Schedule the Sora generation for when access returns if the clip is critical.

**Edge case 3: The clip is in a genuinely ambiguous category**
Some clips don't clearly belong to one tool — a lifestyle clip with a human subject AND a smooth product aesthetic. Resolution: this is a Layer 3 decision. Generate in both Kling (for the human) and Luma (for the product aesthetic). Compare against the brief. The clip's purpose — is the human or the product the primary subject? — usually resolves the tie.

---

**The framework is a starting hypothesis, not a guarantee**

Tool selection is the best hypothesis about which tool will perform best for a specific clip — it's not a guarantee. Every tool produces a distribution of outputs. The framework routes you to the tool whose distribution most overlaps with your requirements. After generation, you evaluate against the brief. If the output doesn't meet the brief, you either debug (using Module 3's workflow) or revisit the tool selection.

The framework saves time by getting the hypothesis right more often. It doesn't eliminate iteration — it reduces unnecessary iteration by starting from the right tool.

---

**The mindset:**

Tool selection is a skill, not a preference. It's the ability to read a clip brief, identify its production requirements, and route it to the tool whose strengths best match those requirements — fast, defensibly, without second-guessing. The framework makes that skill explicit and repeatable. As the tool landscape evolves, the specific tools in the framework will change. The decision structure won't. Learn the structure.

---

## 🎙️ Audio Script

*"Five tools. One framework. Three layers.*

*Layer one: eliminate by production requirement. Multi-clip continuity needed — Runway, immediately. Human performance central — Kling, immediately. Concept testing before final — Pika first. Maximum quality single clip, no continuity — Sora candidate. Product or abstract, no humans, smooth aesthetic — Luma candidate. Complex workflow — Runway. Binary decisions. Apply these first.*

*Layer two: match to primary production value. Control and precision — Runway. Single-clip visual quality — Sora. Natural human performance — Kling. Speed of iteration — Pika. Smooth product aesthetic — Luma. One primary value, one tool.*

*Layer three: for high-stakes clips, generate in the two most plausible tools and compare against the brief. For the 10 to 20 percent of clips where the difference matters enough to justify generating twice.*

*Five clip types in practice. A product rotating on marble: Layer 1 clears — Layer 2: smooth product aesthetic — Luma. A woman walking through an office lobby: Layer 1: human performance central — Kling immediately. Aerial city shot for brand film: Layers 1 and 2 route to Sora. Clip 3 of 8 in a matched product sequence: Layer 1: multi-clip continuity — Runway immediately. Concept testing before committing: Pika first.*

*Under time pressure, three questions. Does this clip need to match another clip? If yes — Runway. Is the primary subject a human performing naturally? If yes — Kling. What's the primary value — quality, speed, smooth aesthetic, control? Route accordingly.*

*Tool selection is a skill. The framework makes it explicit and repeatable. As the landscape evolves, the specific tools will change. The decision structure won't. Learn the structure."*

---

## 🖥️ Visual Guide

**Screen 1:** The three-layer framework shown as a decision tree — Layer 1 (binary requirements), Layer 2 (primary value), Layer 3 (empirical comparison).

**Screen 2:** Layer 1 elimination table — requirements in one column, eliminated tools in second, indicated tool in third.

**Screen 3:** Layer 2 value-to-tool mapping — five values, five tools, one-to-one correspondence shown as a clean matrix.

**Screen 4:** The five clip type examples run through the framework — each one showing which layer resolved it and why.

**Screen 5:** The three-question compressed version for time pressure — shown as a fast decision sequence.

**Screen 6:** The three edge cases — conflicting requirements (Kling + Runway hybrid), unavailable tool (substitute with strong Runway), genuinely ambiguous (Layer 3 empirical).

**Screen 7:** *"The tools will change."* Pause. *"The decision structure won't."* Pause. *"Learn the structure."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Framework Speed Run:** Take ten clip concepts from your current or planned project. Apply the three-layer framework to each. How quickly can you route each clip? Which clips required Layer 3?

**Part 2 — Verify a Past Decision:** Look at the last five clips you generated. Which tool did you use? Apply the framework retrospectively — does the framework confirm your choice, or would it have routed you differently?

**Part 3 — Test a Layer 3 Decision:** For one high-stakes clip in your project, generate it in both the Layer 1/2 indicated tool and one alternative. Compare against the clip brief. Does the framework's primary recommendation outperform the alternative?

**Part 4 — Practice the Edge Cases:** Design a clip that hits each of the three edge cases: conflicting requirements, unavailable tool, ambiguous category. Work through the resolution for each.

**Part 5 — The Decision Moment:** Write out the tool routing plan for your next full production — every planned clip, the framework layer that resolved it, and the selected tool. That plan is your Module 4 capstone output. Building from a tool plan rather than deciding clip by clip as you go is the production discipline this module was building toward.

---

## ✅ Quiz

**Question 1:** What does Layer 1 of the decision framework do?

- A) Eliminates tools based on binary production requirements — multi-clip continuity, human performance, concept testing, quality requirements, and workflow complexity each route to specific tools immediately ✅
- B) Ranks all five tools from best to worst for the specific clip and assigns the highest-ranked tool regardless of other production context
- C) Identifies which tools are currently available based on access and subscription status before any quality or capability assessment is made
- D) Applies the prompt quality assessment from Module 2 to determine which tool's prompt requirements best match the written prompt before generation

**Question 2:** What is the immediate Layer 1 routing for a clip that must match three other clips in a product sequence?

- A) Runway — multi-clip continuity is a binary Layer 1 requirement that routes immediately to Runway regardless of other clip characteristics
- B) Sora — multi-clip sequences require maximum quality at each clip, and Sora's quality ceiling is the highest available for maintaining visual standards ✅
- C) Kling — sequences require consistent motion across clips, and Kling's motion optimization ensures the most consistent movement between generations
- D) Luma — product sequences benefit from Luma's smooth aesthetic, which creates the most coherent visual language across a multi-clip product narrative

**Question 3:** What is Layer 2's function when Layer 1 doesn't produce a clear answer?

- A) Identify the primary value the clip needs to deliver — control, visual quality, human performance, speed, or smooth aesthetic — and route to the tool whose strength matches ✅
- B) Compare the cost per generation across all remaining tools and select the most economical option that still meets the minimum quality threshold
- C) Apply a scoring matrix that weights all five tool capabilities equally and selects the tool with the highest composite score across all dimensions
- D) Default to Runway for all clips that Layer 1 doesn't resolve — Runway's general capability makes it the safe default when requirements are ambiguous

**Question 4:** When does the framework direct you to Layer 3 (generate and compare)?

- A) For high-stakes clips where the quality difference between two plausible tools matters enough to justify generating twice — the hero shot, the opening sequence, the featured product moment ✅
- B) When Layer 1 and Layer 2 both produce conflicting answers that cannot be resolved without seeing actual output from each tool
- C) For every clip in a professional production — Layer 3 comparison is required best practice regardless of whether Layer 1 or 2 already provided a clear answer
- D) When the budget allows for additional generation credits — Layer 3 is reserved for high-budget productions where the extra cost of comparison is acceptable

**Question 5:** A clip requires a woman walking naturally through a park AND must match the character's appearance in four other clips. How does the framework resolve this conflict?

- A) Generate the clip in Kling for motion quality, extract the last frame, use it as a Runway anchor for the next clip — Kling handles the generation; Runway handles the continuity architecture ✅
- B) Abandon the human performance requirement and generate entirely in Runway, accepting lower motion quality in exchange for the continuity control the multi-clip sequence needs
- C) Generate in Luma, which handles both human motion and multi-clip continuity better than Kling or Runway for this specific combination of requirements
- D) The framework cannot resolve this conflict — conflicting requirements always require manual override by the producer, making the framework inapplicable

**Question 6:** What does "the framework is a starting hypothesis, not a guarantee" mean for production practice?

- A) Tool selection routes you to the tool whose output distribution most overlaps with your requirements — after generation, evaluate against the brief and debug or revisit tool selection if needed ✅
- B) The framework produces a reliable guarantee for 50% of clips and a starting hypothesis for the other 50%, requiring explicit identification of which category each clip falls into
- C) The framework should only be used as a hypothesis for the first clip in a production — subsequent clips should be generated in whatever tool the first clip used for consistency
- D) All framework outputs should be treated as tentative until verified by an external AI video expert who can assess whether the tool selection was appropriate

**Question 7:** What is the core mindset this lesson teaches about tool selection?

- A) Tool selection is a skill — read the brief, identify production requirements, route to the matching tool fast and defensibly; the structure outlasts the specific tools ✅
- B) Tool selection is a personal preference — choose the tool you're most comfortable with and produce the best work you can with it regardless of production requirements
- C) Tool selection is unimportant — any of the five tools can produce acceptable output for any clip type with sufficient iteration and debugging
- D) Tool selection should be decided by the client or stakeholder, not the producer — presenting multiple options is always more professional than making a recommendation

---

## 🔑 Key Takeaways

- Three-layer decision framework: Layer 1 (binary elimination by production requirement) → Layer 2 (match to primary production value) → Layer 3 (generate and compare for high-stakes clips)
- Layer 1 binary routes: multi-clip continuity → Runway; human performance → Kling; concept testing → Pika; complex workflow → Runway
- Layer 2 value routes: control/precision → Runway; single-clip quality → Sora; natural human motion → Kling; speed → Pika; smooth product aesthetic → Luma
- Layer 3 is for 10-20% of clips where quality difference justifies generating twice — hero shots, opening sequences, featured product moments
- Three-question compressed version for time pressure: continuity needed? → Runway. Human performance? → Kling. Primary value? → route accordingly
- Three edge cases: conflicting requirements (hybrid workflow), unavailable tool (substitute with strong alternative), ambiguous category (Layer 3)
- The specific tools will evolve; the decision structure won't — learn the structure

---

## 🎓 Module 4 Complete

**Module 4 — Tool Deep Dives — 5 Lessons Complete (L18-L22)**

*You entered Module 4 knowing what tools exist. You're leaving it knowing how to use each one deliberately — at the production level, with the specific strengths, failure modes, and decision logic for each. Module 5 takes this tool knowledge into the production system: how real AI video content is planned, batched, selected, sequenced, and shipped.*
