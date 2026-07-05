# AI Video Mastery (Runway, Sora & Generative Video Tools)
## Module 1 — Lesson 5
### "Your First Real Clip — A Complete Beginner-to-Output Workflow"

---

## 🎯 Goal

By the end of this lesson you'll have produced a real, finished clip using everything Module 1 built — a complete workflow from brief to output, making every decision deliberately rather than by trial and error. The core idea: the first time you apply a system end to end is when you find out what you actually understand versus what you just read.

---

## 📖 Lesson Text

**Module 1 has given you the foundation: what AI video is, how to write for it, why control is hard, and which tools do which jobs. This lesson is where you stop reading about it and make something. Not a test clip. A real one — with a real brief, real tool decisions, and real iteration.**

The workflow has six steps. Work through them in order.

---

**Step 1 — Write the brief before you open any tool**

A brief is three sentences:
- What is the clip? (subject, action, setting)
- What is it for? (social content, product demo, B-roll, concept pitch — the purpose shapes every decision that follows)
- What does success look like? (a specific feeling, a specific visual quality, a specific duration)

Example: *"A product shot of a glass bottle of olive oil on a wooden kitchen counter. Morning light. For an Instagram post. Success: warm, premium, 5 seconds, no hands, camera pushes in slowly."*

Write your brief before generating anything. Briefs prevent the trap of generating randomly until something looks good — which teaches you nothing and produces nothing you can reproduce.

---

**Step 2 — Choose your tool using the decision framework from Lesson 4**

Three questions:
1. Does this clip need to match other clips? (continuity → Runway)
2. What's the primary subject? (human performance → Kling, cinematic single clip → Sora, aesthetic product → Luma, rapid test → Pika)
3. Quality vs speed tradeoff?

For most first real clips: **Runway or Pika**. Runway if you want the most control. Pika if you want to generate fast and see results immediately. Don't overthink this step — the point is to make a deliberate choice, not the perfect choice.

---

**Step 3 — Write the prompt using all four layers from Lesson 2**

Before opening the tool, write the full prompt on paper or in a notes app. Include:

- **Layer 1 (subject + action):** What is happening, specifically? What is the subject doing and how?
- **Layer 2 (camera movement):** Push in, static, dolly, crane — pick one and name it explicitly
- **Layer 3 (timing):** Slow motion, real time, gradual shift — what is the pace?
- **Layer 4 (atmosphere):** Lighting quality, mood, style, depth of field

Also write your **constraint signals** — the things explicitly not wanted:
- *"no people in frame, no text, no flickering, smooth motion"*

Assembled prompt example (olive oil brief):
*"Static shot slowly pushing in. A glass bottle of premium olive oil sits on a worn wooden kitchen counter. Morning light streams in from the left. Camera pushes in gently as dust motes drift in the light. Warm golden tones. Cinematic depth of field, slightly blurred background. Slow, unhurried. No hands, no text, no flickering."*

---

**Step 4 — Generate and identify, don't generate and judge**

First generation is rarely the finished clip. The purpose of the first generation is to find out what the tool understood and what it missed. Watch the clip and identify **specifically**:

- Which layer succeeded? (atmosphere looks right, camera movement works)
- Which layer failed? (subject moved unexpectedly, camera moved too fast)
- Is it a prompt problem or a tool-resistance problem? (from Lesson 1's failure mode map)

The judgment you make here determines your next prompt change. Change only the layer that failed. Don't rewrite the whole prompt.

---

**Step 5 — Iterate in maximum three rounds**

Professional workflow: three rounds maximum on any clip before deciding to keep the best result or move to a different approach.

- **Round 1:** Identify the specific failing layer. Change only that. Generate.
- **Round 2:** If still failing, check whether it's a tool-resistance problem (in which case: redesign the shot rather than keep prompting). If it's still a prompt problem: change more specifically. Generate.
- **Round 3:** Keep the best result from all three rounds. The best result from three deliberate rounds beats the fifteenth result from random iteration.

The three-round discipline stops you from chasing a perfect clip indefinitely. In production, time is a constraint. Three deliberate rounds is professional practice.

---

**Step 6 — Evaluate against the brief, not against perfection**

Final question: does this clip succeed on the three criteria from your brief?

- Is it the right subject, action, setting?
- Does it serve the purpose?
- Does it achieve the feeling, quality, and duration you defined as success?

If yes: it's done. If no: identify which criterion failed and whether that failure is fixable with another round or requires a different approach (different tool, different angle, different subject).

Notice what you're doing here: evaluating against a brief, not against an ideal. This is production thinking. The brief is the standard. Perfection is not.

---

**The constraint signals layer — added to Lesson 2's framework**

This lesson introduces a fifth layer not in Lesson 2's original four: **constraint signals** — what you explicitly tell the model not to do.

Beginners skip this layer. Professionals use it on every generation. Common constraint signals:

- **Too many simultaneous actions:** *"only the bottle moves, nothing else"* — prevents the model from animating background elements you wanted still
- **Abstract verbs that confuse the model:** avoid *"interacts dynamically," "feels energetic," "flows naturally"* — these are vague instructions the model interprets unpredictably. Replace with specific physical description: *"light catches the glass as the camera moves forward"*
- **Multi-subject ambiguity:** if there are two subjects, specify which one moves and how — *"the woman reaches for the cup; the man remains still"*
- **Tool failure modes:** add explicit negatives for the failure modes the tool is known for: *"no morphing faces, no extra limbs, no glitching"*

Constraint signals reduce the probability of the model's common failure modes. They don't guarantee exclusion — but they shift the distribution toward what you want.

---

**The complete workflow — summary**

1. Write the brief (three sentences, before opening any tool)
2. Choose the tool (three questions from Lesson 4)
3. Write the full four-layer prompt + constraint signals (before generating)
4. Generate and identify (which layer worked, which failed, prompt vs tool-resistance)
5. Iterate in three rounds maximum (change the specific failing layer only)
6. Evaluate against the brief (the brief is the standard, not perfection)

This workflow applies to every clip you will ever generate. It scales from a 5-second social post to a 30-clip brand film. The brief changes. The tool changes. The workflow doesn't.

---

**The mindset:**

The gap between a beginner and a professional in AI video isn't knowledge — it's workflow. A beginner generates until something looks good. A professional briefs, chooses deliberately, prompts in layers, identifies failures specifically, and iterates with discipline. The output looks similar in the short run. Over ten clips, twenty clips, a full production — the professional workflow compounds. You have the system now. Use it every time.

---

## 🎙️ Audio Script

*"Module 1 gave you the foundation. This lesson is where you make something real. Not a test clip — a real one, with a brief, deliberate tool decisions, and disciplined iteration.*

*Six steps. One — write the brief before you open any tool. Three sentences: what is the clip, what is it for, what does success look like. A brief prevents the trap of generating randomly until something looks good — which teaches nothing and produces nothing reproducible.*

*Two — choose your tool using the three questions from Lesson 4. Continuity requirement, primary subject, quality-speed tradeoff. Deliberate choice. Not perfect choice.*

*Three — write the full four-layer prompt plus constraint signals before generating. Subject and action. Camera movement. Timing. Atmosphere. And constraint signals — the fifth layer. What not to do: no multiple simultaneous actions, no abstract verbs like 'flows naturally' or 'interacts dynamically,' no multi-subject ambiguity, negatives for the tool's known failure modes.*

*Four — generate and identify, not generate and judge. First generation tells you what the tool understood and what it missed. Watch it and name specifically: which layer succeeded, which failed, is this a prompt problem or a tool-resistance problem.*

*Five — three rounds maximum. Round one: change only the failing layer. Round two: if still failing, check whether it's tool resistance — then redesign the shot instead of continuing to prompt. Round three: keep the best result. Three deliberate rounds beats fifteen random ones.*

*Six — evaluate against the brief. Not against perfection. The brief is the standard. Does the clip succeed on the three criteria you defined? If yes, it's done.*

*The gap between beginner and professional isn't knowledge. It's workflow. You have the system. Use it every time."*

---

## 🖥️ Visual Guide

**Screen 1:** A beginner's session — random generations, no brief, no structure. Versus a professional's six-step flow. Same tool. Different output quality over ten clips.

**Screen 2:** The brief — three sentences shown for the olive oil example. *"Write this before opening any tool."*

**Screen 3:** The four-layer prompt assembled — each layer color-coded, constraint signals as a fifth layer in a different color.

**Screen 4:** The identify step — a clip playing with annotations: "atmosphere ✓ / camera movement ✓ / subject motion ✗ — too fast / not tool resistance, prompt issue."

**Screen 5:** Three-round iteration shown as a timeline — specific change per round, best result selected, session closed.

**Screen 6:** Brief evaluation — three criteria checked against the finished clip. All three pass. *"Done. Not perfect — done."*

**Screen 7:** *"Beginners generate until something looks good."* Pause. *"Professionals brief, identify, and iterate with discipline."*

---

## 💪 Exercise — Do This Right Now

**The exercise IS the lesson:** Follow all six steps to produce a real clip.

**Step 1:** Write your brief — three sentences. A subject you actually care about.

**Step 2:** Choose your tool using the three questions.

**Step 3:** Write the full four-layer prompt plus constraint signals. Don't open the tool yet.

**Step 4:** Generate. Watch. Name specifically which layer worked and which failed.

**Step 5:** Iterate in maximum three rounds. Change only the failing layer each time.

**Step 6:** Evaluate against your brief. Keep the best result from your three rounds.

**The Decision Moment:** After six steps — what did you learn about the gap between what you prompted and what the tool produced? That gap is your specific learning edge. Name it. That's what Module 2's control systems are designed to close.

---

## ✅ Quiz

**Question 1:** Why write the brief before opening any tool?

- A) A brief defines what success looks like before generating — preventing random iteration that teaches nothing and produces nothing you can reproduce ✅
- B) Tools require a brief to be submitted before they accept a prompt, making it a technical requirement rather than a workflow recommendation
- C) The brief is used to calculate the estimated cost of the generation session before committing credits to it
- D) Writing the brief first allows the tool to pre-process the intent and suggest the best model settings automatically

**Question 2:** What is the purpose of the first generation in the workflow?

- A) To identify specifically which layer succeeded and which failed — not to judge the output, but to direct the next specific change ✅
- B) To produce the final output, since a well-written prompt should produce an acceptable result in one generation
- C) To test the tool's speed and cost before committing to the full generation session for the actual production
- D) To establish a baseline that the tool uses to improve subsequent generations within the same session

**Question 3:** What does the three-round iteration discipline accomplish?

- A) It stops indefinite chasing of a perfect clip — three deliberate rounds with specific changes beats fifteen random iterations, and sets a time constraint that mirrors real production ✅
- B) It is the minimum number of iterations required for the model to understand your intent fully enough to produce professional-quality output
- C) It limits API costs by capping the number of generations per clip, which is why professional workflows use exactly three rounds
- D) It prevents the model from drifting toward a generic aesthetic by forcing variety across a small number of deliberately different prompts

**Question 4:** What are "constraint signals" and why does this lesson add them as a fifth prompt layer?

- A) Explicit instructions for what not to do — preventing multiple simultaneous actions, abstract verbs, multi-subject ambiguity, and the tool's known failure modes — which shift the distribution toward the desired output ✅
- B) Technical parameters that must be set in the tool's settings panel before generating, separate from the text prompt itself
- C) Post-processing filters applied after generation to remove common artifacts from the output before it is used in production
- D) Negative examples that must be uploaded to the tool alongside the prompt to show what the output should not look like

**Question 5:** Why evaluate against the brief rather than against perfection?

- A) The brief defines the actual success criteria — a clip that meets its brief is done regardless of whether it's theoretically improvable ✅
- B) Perfection is achievable with enough iterations, but the brief evaluation step is used to decide when to stop early to save time
- C) Tools automatically evaluate against their own quality standard, making user-defined perfection criteria redundant
- D) Brief evaluation is the industry-standard term for the approval process used when presenting work to clients or stakeholders

**Question 6:** When in Step 5 you find the tool keeps failing on the same element despite prompt changes, what should you do?

- A) Recognize it as tool resistance — redesign the shot rather than continuing to prompt the same failing element ✅
- B) Continue iterating beyond three rounds until the tool eventually produces the desired output
- C) Switch to a different prompt language or syntax specific to that tool's documentation
- D) Conclude that the tool is broken and submit a bug report to the tool's support team

**Question 7:** What is the core mindset this lesson teaches about beginner versus professional AI video workflows?

- A) The gap isn't knowledge — it's workflow: brief, deliberate tool choice, layered prompting, specific identification, disciplined iteration ✅
- B) Professionals generate more clips than beginners, and output quality improves automatically with volume of practice
- C) The gap is primarily technical — professionals have access to advanced settings beginners don't know exist yet
- D) Professionals use more expensive tools and higher quality settings, which is what distinguishes their output from beginner work

---

## 🔑 Key Takeaways

- The six-step workflow: brief → tool choice → four-layer prompt + constraint signals → generate and identify → three-round iteration → brief evaluation
- Write the brief first — three sentences defining subject, purpose, and success criteria — before opening any tool
- Generate to identify, not to judge — the first output tells you what the tool understood and what it missed, which directs the specific change
- Iterate in three rounds maximum — change only the failing layer per round, keep the best result
- Constraint signals are the fifth prompt layer: no simultaneous actions, no abstract verbs, no ambiguity, negatives for the tool's failure modes
- Evaluate against the brief, not perfection — a clip that meets its brief is done
- When the tool keeps failing despite prompt changes, it's tool resistance — redesign the shot, don't keep prompting

---

## ➡️ Next Lesson

**Lesson 6 — Image-to-Video: Using a Still as Your Starting Anchor**

*"Module 1 is complete. Module 2 opens with the most powerful gap-management technique available today: image-to-video anchoring. You generate (or find) a specific still image and use it as the fixed first frame — giving the model a concrete visual anchor for appearance, environment, and lighting before motion begins. This is the foundation of consistent AI video production."*
