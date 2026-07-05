# AI Video Mastery (Runway, Sora & Generative Video Tools)
## Module 3 — Lesson 17
### "Debugging Workflow — Identify, Isolate, Fix, Verify"

---

## 🎯 Goal

By the end of this lesson you'll have a single, repeatable debugging workflow that handles every failure type from Lessons 13-16 — one process that routes any bad generation to its specific diagnosis and fix, without guessing or adding random changes and hoping for improvement. The core idea: debugging is a skill, not luck. The workflow makes it systematic.

---

## 📖 Lesson Text

**Lessons 13-16 gave you the diagnostic vocabulary: temporal drift, identity collapse, motion artifacts, and the three prompt failure modes. This lesson gives you the process that uses that vocabulary — a four-step workflow that turns a bad generation from a frustration into a solvable problem.**

Without a workflow, debugging is adding random changes and regenerating. With a workflow, every bad generation tells you exactly what to do next.

---

**The four-step debugging workflow**

**Step 1 — IDENTIFY: what specifically went wrong?**

Watch the clip and name the failure precisely. Not "it looks wrong" — the specific failure type from the Module 3 vocabulary:

- Is something inconsistent *within* the clip? → temporal drift (which type: color, texture, lighting, object, motion?)
- Is the character different from the previous clip? → identity collapse (what severity level?)
- Is something generated incorrectly rather than inconsistently? → motion artifact (which type: hand, face, phasing, proportion?)
- Is the output technically correct but wrong? → prompt failure mode (which type: over-specification, under-specification, or ambiguity?)

Name the failure before doing anything else. A named failure has a specific fix. An unnamed failure leads to guessing.

**Step 2 — ISOLATE: which layer caused it?**

Once the failure type is named, identify which prompt layer is responsible:

- Temporal drift → usually: duration too long, insufficient consistency language in atmosphere or anchor
- Identity collapse → usually: anchor not used, conditions changed between clips, or no anchor at all
- Motion artifact → usually: the subject was in an artifact-prone zone (hands in detail, ECU face, physical interaction)
- Prompt failure mode:
  - Over-specification → the descriptive layers (appearance, environment, background detail)
  - Under-specification → the creative layers (motion, camera, atmosphere)
  - Ambiguity → find the specific word or phrase that was misread

Isolating the layer tells you where the fix goes. A fix in the wrong layer wastes a generation.

**Step 3 — FIX: make one specific change**

Apply the specific fix for the identified failure in the identified layer. One change. Not a rewrite.

The most common debugging error: rewriting the whole prompt after a failure. This makes it impossible to know whether the fix worked or whether something else changed. One change per generation maintains the controlled iteration principle from Lesson 7 (seed control) — you're isolating the variable you're testing.

Fix mapping (from Lessons 13-16):
- Color drift → shorten the clip OR add explicit color consistency language
- Texture drift → add explicit texture persistence language OR shorten
- Lighting drift → add static lighting language, remove any implication of change
- Object permanence → add explicit object persistence language OR strengthen anchor
- Identity collapse Level 1-2 → extract-and-anchor with matched conditions
- Identity collapse Level 3-4 → matched conditions + generate-many-select OR redesign
- Hand artifacts → reframe to keep hands out of frame OR soft light
- Face morphing → pull to medium distance OR stronger anchor
- Object phasing → cut before contact OR anchor from established interaction
- Over-specification → remove constraints, keep 1-2 critical ones
- Under-specification → add the specific creative decision to the missing layer
- Ambiguity → replace the misread word with a specific physical description

**Step 4 — VERIFY: did the fix work, and only the fix?**

After regenerating, verify two things:

1. **Did the specific failure disappear?** Watch specifically for the failure you identified. If yes, the fix worked.
2. **Did anything else change unexpectedly?** Sometimes a fix in one layer causes a change in another. If something new went wrong, that's now the failure to debug.

If the fix didn't work after two rounds: reconsider the diagnosis. The failure you named in Step 1 may not be the actual root cause. Return to Step 1 with fresh eyes — watch the clip again and name the failure again. Sometimes what looks like temporal drift is actually ambiguity about the subject's environment. Sometimes what looks like over-specification is actually under-specification in the creative layer.

---

**The three-round rule applied to debugging**

From Lesson 5's workflow: three rounds maximum on any clip. The debugging workflow operates within that constraint:

- **Round 1:** identify + isolate + apply Fix A. Verify.
- **Round 2:** if Fix A didn't work, reconsider the diagnosis. Apply Fix B. Verify.
- **Round 3:** if Fix B didn't work, decide: is this a fixable prompt problem, a design problem, or a tool-resistance problem?
  - Fixable prompt problem → one more round with a different angle on the fix
  - Design problem → the shot requires a fundamental redesign (different angle, different subject placement, different moment shown)
  - Tool-resistance problem → the failure is in the model's capability limits (hands in detail, ECU lip sync, etc.) → budget more generations OR redesign the shot

After three rounds of a specific failure, the honest question is: am I fixing the right problem? If not, returning to Step 1 is not failure — it's recalibration.

---

**The decision tree: fix vs redesign vs accept**

Not every failure is worth fixing. The three-outcome decision:

**Fix:** the failure is identifiable, in a specific layer, and has a known intervention that has a reasonable chance of working within the remaining generation budget.

**Redesign:** the failure is architectural — the shot as conceived requires elements in the model's thin zones (complex hand interaction, ECU face talking, two subjects choreographed). The fix isn't a better prompt; it's a different shot concept that achieves the same production goal through different means.

**Accept:** the failure is at a severity that won't be visible in context — at the target viewing size, in the final cut, at the intended duration. Level 1 identity collapse in a wide shot. Minor color drift that won't survive compression. A clip that works for its purpose even with the imperfection.

The accept decision is a professional skill, not a compromise. Shipping something that works is better than continuing to debug something that's already good enough.

---

**The complete workflow — assembled**

```
GENERATE a clip
    ↓
WATCH: does something go wrong?
    ↓ Yes
STEP 1 — IDENTIFY: name the failure type precisely
    ↓
STEP 2 — ISOLATE: which layer?
    ↓
STEP 3 — FIX: one specific change
    ↓
REGENERATE
    ↓
STEP 4 — VERIFY: did the fix work?
    ↓ Yes                    ↓ No (Round 2)
CONTINUE                RECONSIDER DIAGNOSIS
                              ↓
                      Apply Fix B → Regenerate → Verify
                              ↓ No (Round 3)
                      FIX / REDESIGN / ACCEPT decision
```

---

**Applying the workflow to a real example**

You generate a product clip. The bottle looks slightly different between the first and last seconds — the color shifted from amber to slightly orange.

- **Identify:** temporal drift. Specifically: color drift.
- **Isolate:** atmosphere layer — no explicit color consistency language was specified.
- **Fix:** add *"the bottle's amber color remains consistent throughout"* to the prompt. Keep the rest identical.
- **Regenerate.**
- **Verify:** watch specifically for the color shift. Does it persist? If yes, consider shorter clip. If no — move on.

One named failure. One isolated layer. One specific change. One verification. That's the workflow.

---

**The mindset:**

A bad generation is not wasted time. It's information. It tells you something specific about what the model understood, what it couldn't hold consistent, what it generated incorrectly, or what the prompt failed to communicate. The workflow is the instrument for reading that information — turning a failure from a frustration into a diagnosis, and a diagnosis into a fix. Every professional who ships consistent AI video work uses some version of this process. The explicit workflow just makes it faster.

---

## 🎙️ Audio Script

*"Without a workflow, debugging is adding random changes and regenerating — hoping something improves. With a workflow, every bad generation tells you exactly what to do next. Four steps.*

*Step one: identify. Name the failure precisely. Not 'it looks wrong' — the specific failure type. Is something inconsistent within the clip? Temporal drift. Is the character different from the previous clip? Identity collapse. Is something generated incorrectly? Motion artifact. Is it technically correct but wrong? Prompt failure mode. Name it before doing anything else. A named failure has a specific fix.*

*Step two: isolate. Which layer caused it? Temporal drift: usually duration or missing consistency language. Identity collapse: anchor not used or conditions changed. Motion artifact: artifact-prone zone hit. Prompt failure: descriptive layer for over-specification, creative layer for under-specification, the specific misread word for ambiguity. Isolating the layer tells you where the fix goes. A fix in the wrong layer wastes a generation.*

*Step three: fix. One specific change. Not a rewrite. One change per generation maintains controlled iteration — you're isolating the variable you're testing. The fix mapping from Lessons 13-16 tells you the specific intervention for each failure type in each layer.*

*Step four: verify. Did the specific failure disappear? Did anything new go wrong? If the fix didn't work after two rounds, reconsider the diagnosis. Return to step one with fresh eyes.*

*Three rounds within the workflow. Round one: identify, isolate, Fix A, verify. Round two: reconsider, Fix B, verify. Round three: fix, redesign, or accept. After three rounds of the same failure, the question is whether you're fixing the right problem.*

*The accept decision is a professional skill. Shipping something that works is better than continuing to debug something already good enough.*

*A bad generation is information. The workflow is the instrument for reading it."*

---

## 🖥️ Visual Guide

**Screen 1:** Random iteration (add something, regenerate, hope) versus systematic workflow (identify, isolate, fix, verify). *"Debugging is a skill, not luck."*

**Screen 2:** The four-step workflow as a flow diagram — generate → identify → isolate → fix → regenerate → verify.

**Screen 3:** The fix mapping table — failure type in one column, layer in the second, specific fix in the third.

**Screen 4:** The three-round rule applied to debugging — Round 1 fix A, Round 2 reconsider + fix B, Round 3 fix/redesign/accept decision.

**Screen 5:** The fix vs redesign vs accept decision tree — with the criteria for each shown explicitly.

**Screen 6:** The product clip example run through all four steps — color drift identified, atmosphere layer isolated, consistency language added, color shift verified as resolved.

**Screen 7:** *"A bad generation is information."* Pause. *"The workflow reads it."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Workflow Practice:** Generate a clip you know will have at least one failure (artifact-prone zone, long duration, same character across two generations without anchoring). Run the four-step workflow on it. Write down your identification, isolation, fix, and verification result.

**Part 2 — Fix Mapping:** Take the fix mapping table from this lesson. Apply it to the last three bad generations you've had in this course. For each: what was the failure type, what was the layer, what was the specific fix you should have applied?

**Part 3 — The One-Change Rule:** Generate a clip that has two visible problems. Fix only the more severe one first. Regenerate. Verify. Then fix the second. Notice how single-change iteration makes the effect of each fix clear.

**Part 4 — Practice Accept:** Generate a clip with a Level 1 identity variation. Watch it in context — at the size it would appear, at the duration it would be used. Is it actually visible in context? If not, practice the accept decision explicitly: say "this is good enough for its purpose" and move on.

**Part 5 — The Decision Moment:** Look at a clip you've been iterating on for more than three rounds. Apply the round-three decision: is this a fixable prompt problem, a design problem, or a tool-resistance problem? If it's a design problem — redesign the shot now, before spending more generations on the same failing approach.

---

## ✅ Quiz

**Question 1:** What is the core difference between random iteration and the debugging workflow?

- A) The workflow requires naming the failure precisely before changing anything — a named failure has a specific fix; an unnamed failure leads to guessing and random changes ✅
- B) The workflow requires more generations per clip — it's slower but produces better outcomes because it tests more possible prompt variations
- C) Random iteration works for technical failures while the workflow is only needed for prompt failures — the two approaches are used for different failure types
- D) The workflow requires using a different tool for each debugging step — Runway for identification, Sora for isolation, Pika for the fix attempt

**Question 2:** Why is "one specific change per generation" the fix rule?

- A) It maintains controlled iteration — changing one thing at a time isolates the variable being tested, so you know whether the fix worked or something else changed
- B) It is a cost-saving measure — tools charge per generation, so minimizing changes per generation reduces the total number of generations required
- C) The model can only process one change at a time — multiple simultaneous changes cause conflicts that produce worse output than a single-change prompt
- D) One change per generation is the maximum the debugging workflow supports — the workflow is designed for single-failure clips and doesn't handle multiple simultaneous failures ✅

**Question 3:** What should you do if a fix doesn't work after two rounds?

- A) Reconsider the diagnosis — return to Step 1 with fresh eyes, because what looked like one failure type may actually be another
- B) Switch tools — a fix that doesn't work in one tool will always work in a different tool because each model handles failures differently
- C) Add more constraints to the prompt — if the first fix didn't work, more specificity in the same layer usually resolves the remaining issue ✅
- D) Accept the failure — after two rounds without improvement, the failure is permanent and no further debugging is possible

**Question 4:** What is the "accept" decision, and why is it a professional skill?

- A) Recognizing when a failure won't be visible in context (at target size, in the cut, at the intended duration) and shipping the clip — sometimes good enough is the right call ✅
- B) Accepting that AI video has too many limitations for professional use and switching to traditional video production for quality-critical content
- C) Accepting the model's default output rather than iterating — trusting the model's judgment over the prompting process when results are inconsistent
- D) Accepting a budget overrun on generation credits — the accept decision is primarily a financial judgment about when to stop spending on a single clip

**Question 5:** When does the workflow direct you to "redesign" rather than fix?

- A) When the failure is architectural — the shot requires elements in the model's thin zones and the fix isn't a better prompt but a different shot concept that achieves the same goal differently ✅
- B) When the budget for generations has been exhausted — redesign is the fallback when no more generation credits are available for the current clip
- C) When the clip has been generated more than five times — any clip requiring more than five generations is defined as a design problem requiring redesign
- D) When the tool is unavailable — redesign means switching to a different tool when the primary tool is down or inaccessible

**Question 6:** In the product clip example, what is the complete four-step sequence?

- A) Identify color drift → isolate atmosphere layer (no consistency language) → fix by adding explicit color consistency → verify the color shift disappeared
- B) Identify object phasing → isolate anchor layer (no anchor used) → fix by adding an image anchor → verify the product stays in position
- C) Identify over-specification → isolate descriptive layer (too many appearance details) → fix by removing constraints → verify the output feels less mechanical
- D) Identify under-specification → isolate creative layer (no camera specified) → fix by adding camera movement → verify the clip has more distinctive visual quality ✅

**Question 7:** What is the core mindset this lesson teaches?

- A) A bad generation is information — the workflow is the instrument for reading it, turning failure from frustration into diagnosis and diagnosis into a specific fix ✅
- B) Bad generations should be discarded immediately — spending time debugging is less efficient than generating fresh clips until one works
- C) The workflow is a last resort — most failures should be solved by switching tools before applying the systematic debugging process
- D) Debugging skill is less important than prompting skill — better initial prompts eliminate most failures, making systematic debugging rarely necessary

---

## 🔑 Key Takeaways

- The four-step debugging workflow: Identify (name the failure type precisely) → Isolate (which layer) → Fix (one specific change) → Verify (did it work, did anything new go wrong)
- Name the failure before doing anything else — a named failure has a specific fix; unnamed failures lead to guessing
- One change per generation — maintains controlled iteration, isolates the variable being tested
- Three-round rule: Round 1 (Fix A), Round 2 (reconsider + Fix B), Round 3 (fix/redesign/accept decision)
- If a fix doesn't work after two rounds — reconsider the diagnosis; the failure type you named may not be the actual root cause
- Three outcomes after three rounds: fix (prompt problem with a viable intervention), redesign (architectural problem requiring a different shot concept), accept (failure not visible in context — ship it)
- A bad generation is information — the workflow is the instrument for reading it

---

## 🎓 Module 3 Complete

**Module 3 — Failure Modes & Debugging — 5 Lessons Complete (L13-L17)**

*You entered Module 3 knowing what AI video could do. You're leaving it knowing what it can't do, why it fails, and how to respond when it does. That diagnostic skill is what separates production that ships from production that stalls. Module 4 uses these diagnostics to go deep on specific tools.*
