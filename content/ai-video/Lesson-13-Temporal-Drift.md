# AI Video Mastery (Runway, Sora & Generative Video Tools)
## Module 3 — Lesson 13
### "Temporal Drift — When Consistency Breaks Across Frames"

---

## 🎯 Goal

By the end of this lesson you'll be able to recognize temporal drift in a generated clip, diagnose its specific cause, and apply the right fix — or make the production design decision that routes around it. The core idea: temporal drift is not random. It clusters around predictable causes, and professionals who know those causes can see it coming before it hits.

---

## 📖 Lesson Text

**Temporal drift is what happens when something that should stay consistent across a clip doesn't. A shirt color that shifts between frames. A face that looks slightly different at second 6 than at second 1. A background element that changes position. An object that appears and disappears. These aren't dramatic failures — they're subtle ones, which makes them more dangerous. Subtle failures pass review and show up in the final cut.**

Module 3 is the failure modes module — the one that separates professionals from beginners. Not because beginners don't experience these failures, but because they don't recognize them fast enough to fix them before they compound into a stalled production.

---

**What temporal drift is — precisely**

Temporal drift is the degradation of visual consistency *within a single clip* as the generation progresses through its frames. It's distinct from the cross-generation control gap (Lesson 3), which is about consistency *between* separately generated clips. Temporal drift happens inside one generation — the model loses the thread of what something looks like as it predicts further and further from the starting frame.

The mechanism: diffusion models generate video by predicting each frame based on the previous frames and the prompt. Early frames are close to the anchor (either the first frame or the text description). Later frames are further from that anchor — they're predictions of predictions of predictions. Each step away from the original reference accumulates small inconsistencies that compound into visible drift.

---

**The five most common drift types**

**Type 1 — Color drift**
The color of a subject's clothing, hair, or the environment shifts subtly across the clip. A white shirt becomes slightly grey. Red becomes orange. This is the most common and usually the subtlest drift type.

*Diagnostic:* pause the clip at frame 1 and frame N. Compare the specific colors of consistent elements. If they've shifted, it's color drift.

*Fix:* shorter clips (fewer frames = less accumulated drift). More specific color language in the prompt (*"pure white shirt, remains white throughout"*). Strong image anchor that fixes the color at frame 1.

**Type 2 — Texture drift**
Surface detail changes across the clip. A rough concrete wall becomes smoother. A fabric's pattern blurs or changes. This appears most often in environments and non-subject surfaces.

*Diagnostic:* watch the background and environment surfaces as the clip progresses. Do they maintain the same visual texture?

*Fix:* atmosphere and rendering language that specifies the texture quality throughout (*"rough concrete texture, consistent throughout"*). Shorter clips. De-emphasize background detail in the prompt if it's not critical.

**Type 3 — Lighting drift**
The lighting quality or direction changes within the clip when it shouldn't. A scene specified as having golden hour sidelight gradually shifts toward frontal illumination. Shadows move when no time passage is implied.

*Diagnostic:* watch where shadows fall at the start versus the end of the clip. Observe whether warm/cool balance changes.

*Fix:* specific, stable lighting language (*"static golden hour sidelight, consistent throughout, shadows on the right"*). Avoid lighting descriptions that imply change (*"shifting light," "changing shadows"*) unless you want that effect.

**Type 4 — Object permanence failure**
An object disappears and reappears, or exists inconsistently throughout the clip. A product that was on the table at frame 1 is partially absent at frame 30. A person's accessory changes between frames.

*Diagnostic:* watch every object in the frame at the start, then again at the end. Identify what changed.

*Fix:* explicit object persistence language (*"the bottle remains on the counter throughout"*). Shorter clips. Stronger anchor image that includes the object in its correct position.

**Type 5 — Motion drift**
A subject's motion becomes unnatural partway through the clip — a smooth walk deteriorates into a shuffling gait, or a slow pan accelerates unintentionally. The motion quality established early in the clip doesn't maintain.

*Diagnostic:* watch the motion quality across the full clip duration. Does it feel consistent from start to finish?

*Fix:* explicit motion quality language (*"steady, even walking pace throughout"*). Shorter clips. Simpler motion — the more complex the motion, the more likely it drifts.

---

**The duration relationship**

All five drift types share one property: they worsen with clip duration. The relationship is not linear — drift tends to remain manageable through the first 4-5 seconds, then accumulates faster through seconds 6-10, and becomes pronounced past 10 seconds.

This is why the production design recommendation from Lesson 12 matters: structure longer content as sequences of short clips. Each short clip stays within the zone of manageable drift. The edit hides the seam between clips. The sequence delivers the duration the production needs.

---

**The "watch twice" diagnostic protocol**

When a generated clip feels slightly wrong but you can't identify why, use this two-pass diagnostic:

**Pass 1 — Static elements:** pause at frame 1. Note every element that should remain consistent — colors, textures, lighting direction, objects in frame. Then watch the clip watching only those elements. Ignore the motion. Note what changes.

**Pass 2 — Motion elements:** watch again, this time watching only the moving elements. Does the motion feel consistent in quality and pace throughout?

Two passes isolate static drift from motion drift. One type informs a different fix.

---

**When to fix versus when to route around**

Not all drift is worth fixing with more prompting. The decision:

- **Fix if:** the drift is visible in context (on the screen, at the target size, in the final cut) AND is likely fixable with the identified intervention (shorter clip, stronger anchor, more specific language).
- **Route around if:** the drift is in a region of the clip that can be cut around, or if it's subtle enough to be invisible at the target viewing size, or if the fix would require the clip to be so short it doesn't serve the production.

Drift in the final two seconds of an 8-second clip is often cuttable — use only the first 6 seconds. Drift in the middle of a clip is harder to route around.

---

**The mindset:**

Temporal drift is the model telling you something: that it lost the thread of what it was generating. That message is useful. Every type of drift points to a specific aspect of the generation the model couldn't hold consistent at that duration, in that complexity, from that prompt. Reading the drift accurately — identifying what drifted, why, and when — is the diagnostic skill that separates someone who generates and selects from someone who generates, diagnoses, and fixes. Both ship work. Only the second one gets better across a production.

---

## 🎙️ Audio Script

*"Temporal drift is what happens when something that should stay consistent within a clip doesn't. A shirt color that shifts. A face that looks slightly different at second six than at second one. A background element that changes position. These aren't dramatic failures — they're subtle ones. Subtle failures pass review and show up in the final cut.*

*The mechanism: diffusion models generate each frame based on previous frames and the prompt. Early frames are close to the anchor. Later frames are predictions of predictions of predictions. Each step accumulates small inconsistencies that compound into visible drift.*

*Five drift types. Color drift — the most common and subtlest. Compare frame one color to frame N color on consistent elements. Fix: shorter clips, specific color language, strong anchor. Texture drift — surface detail changes in environment and non-subject surfaces. Fix: specify texture quality explicitly, shorter clips. Lighting drift — direction or quality changes within the clip when no time passage is implied. Fix: static lighting language, avoid descriptors that imply change. Object permanence failure — something disappears or changes inconsistently. Fix: explicit persistence language, shorter clips, strong anchor. Motion drift — motion quality deteriorates partway through. Fix: explicit pace language, simpler motion, shorter clips.*

*All five worsen with duration. Drift is manageable through four to five seconds, accumulates faster through seconds six to ten, and becomes pronounced past ten. This is why you structure longer content as short clip sequences — each clip stays within manageable drift, the edit hides the seam.*

*The two-pass diagnostic. Pass one: pause at frame one, note every element that should remain consistent, watch the clip watching only those elements. Pass two: watch again watching only the moving elements. Two passes isolate static drift from motion drift.*

*Temporal drift is the model telling you it lost the thread. Reading it accurately — what drifted, why, when — is the diagnostic skill. The fix follows from the diagnosis."*

---

## 🖥️ Visual Guide

**Screen 1:** A clip shown as a timeline — frame 1 versus frame 47 of the same clip, with color drift visible in the shirt. *"The model lost the thread."*

**Screen 2:** Five drift types shown as labeled split-screen comparisons — frame 1 vs frame N for each type.

**Screen 3:** The duration curve — drift manageable through 4-5 seconds, accumulating faster 6-10, pronounced past 10. *"The zone of manageable drift."*

**Screen 4:** The two-pass diagnostic protocol shown as a step sequence — what to watch for in each pass.

**Screen 5:** Fix mapping — each drift type connected to its specific fix (shorter clip, anchor, explicit language, simpler motion).

**Screen 6:** Fix vs route-around decision tree — is the drift visible in context, is it fixable, can it be cut around?

**Screen 7:** *"Drift is the model telling you something."* Pause. *"Read it. Diagnose it. Fix it."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Induce Drift Deliberately:** Generate a clip at 10-12 seconds with a consistent-colored subject and a detailed environment. Run the two-pass diagnostic. Identify which drift types appear and at what timestamp they become visible.

**Part 2 — Fix with Duration:** Take the same prompt and generate at 4-5 seconds. Compare: how much less drift is visible in the shorter clip?

**Part 3 — Fix with Language:** Add explicit consistency language to the prompt (*"white shirt remains white throughout," "static sidelight, consistent throughout"*). Regenerate at the original duration. Does the explicit language reduce drift?

**Part 4 — Practice the Diagnostic:** Generate three clips from different prompts. For each, run the two-pass diagnostic and write down: what drifted (type), when it became visible (timestamp), and what fix you'd apply.

**Part 5 — The Decision Moment:** For a clip in your current project showing drift — is the drift fixable with a specific intervention, or is the right move to route around it by cutting earlier? Make that decision explicitly rather than continuing to regenerate hoping for a lucky result.

---

## ✅ Quiz

**Question 1:** What is temporal drift, and how does it differ from the cross-generation control gap?

- A) Temporal drift is consistency degradation within a single clip as frames progress; the cross-generation control gap is inconsistency between separately generated clips ✅
- B) Temporal drift affects only the first few frames of a clip; the cross-generation control gap affects only the final frames where the generation quality degrades
- C) Temporal drift is caused by poor prompt writing; the cross-generation control gap is caused by architectural limitations that prompting cannot address
- D) They are the same phenomenon described from different perspectives — temporal drift is the technical term and cross-generation gap is the production term

**Question 2:** Why do all five drift types worsen with clip duration?

- A) Later frames are predictions of predictions — each step from the anchor accumulates small inconsistencies that compound into visible drift over time ✅
- B) Longer clips use more compute resources, causing the model to reduce quality on later frames to stay within processing limits
- C) The model's attention mechanism focuses less on the prompt as clip duration increases, defaulting increasingly to its training data priors
- D) Longer clips are rendered at a lower effective frame rate, making the inconsistency between frames more visible at normal playback speed

**Question 3:** What is the "watch twice" diagnostic protocol, and why use two passes?

- A) Pass one watches static elements for consistency; pass two watches moving elements — two passes isolate static drift from motion drift, informing different fixes ✅
- B) Pass one watches at full speed; pass two watches in slow motion — the two speeds reveal different types of artifacts that appear only at specific playback rates
- C) Pass one watches the first half of the clip; pass two watches the second half — this identifies the timestamp where drift begins and becomes visible
- D) Pass one watches the subject; pass two watches the camera movement — two passes separate subject failure from camera control failure

**Question 4:** What is the specific fix for lighting drift?

- A) Static lighting language that specifies direction and consistency throughout, avoiding descriptors that imply change like "shifting light" or "changing shadows" ✅
- B) Generating the clip without any lighting specification and letting the model choose a stable lighting condition from its training data
- C) Using a shorter clip duration, since lighting drift is caused by duration rather than prompt language and shorter clips prevent it entirely
- D) Adding a negative prompt that excludes all lighting change, which forces the model to maintain the exact initial lighting condition throughout

**Question 5:** When is it better to "route around" drift rather than trying to fix it?

- A) When the drift is in the final seconds of a clip that can be cut earlier, when it's subtle enough to be invisible at target viewing size, or when the fix would make the clip too short ✅
- B) When the drift type is unknown — routing around is the default strategy until the specific drift type can be identified through the diagnostic protocol
- C) When the production has a tight deadline — routing around is always faster than fixing, making it the preferred approach under time pressure
- D) When the drift appears in the first few frames — early drift is always more visible than late drift and is easier to route around by starting the clip later

**Question 6:** What does object permanence failure look like, and what is the primary fix?

- A) An object disappears, partially disappears, or changes inconsistently across frames — fix with explicit persistence language and a strong anchor image that includes the object ✅
- B) Multiple copies of an object appear in different positions across the clip — fix by specifying the exact position of the object in the prompt
- C) An object changes its physical properties (size, shape) rather than its position or visibility — fix by specifying those properties explicitly in the motion layer
- D) An object moves when it should stay still — fix by adding it to the constraint signals as an element that should not move during the clip

**Question 7:** What is the core mindset this lesson teaches about temporal drift?

- A) Drift is the model telling you it lost the thread — reading it accurately to identify what drifted, why, and when is the diagnostic skill that produces better results across a production ✅
- B) Drift is unavoidable in AI video and should be accepted as a creative property of the medium rather than treated as a failure to be diagnosed and fixed
- C) Drift is always caused by the same root issue (duration) and is always fixed the same way (shorter clips), making detailed diagnosis unnecessary
- D) Drift is a sign that the wrong tool was used — switching tools is always the first response when any type of temporal drift appears in a generated clip

---

## 🔑 Key Takeaways

- Temporal drift is consistency degradation *within a single clip* — distinct from the cross-generation control gap which is *between* clips
- Mechanism: each frame is a prediction of previous frames — later frames accumulate small inconsistencies that compound into visible drift
- Five drift types: color (most common), texture (surfaces and environments), lighting (direction or quality shifts), object permanence (elements disappear or change), motion (quality deteriorates)
- All five worsen with duration — drift is manageable 0-5 seconds, accumulates 6-10, becomes pronounced past 10
- Two-pass diagnostic: Pass 1 watches static elements only; Pass 2 watches motion elements only — isolates the drift type and informs the right fix
- Fix mapping: shorter clips (universal), explicit consistency language (color/lighting/object), strong anchor image (appearance), simpler motion (motion drift)
- Fix vs route-around: if drift is in cuttable seconds, subtle at target size, or unfixable — route around; otherwise apply the specific fix

---

## ➡️ Next Lesson

**Lesson 14 — Identity Collapse: When Characters Change Between Clips**

*"Lesson 13 addressed drift within a single clip. Lesson 14 addresses the harder problem: when a character's appearance changes significantly between separately generated clips. Identity collapse is the failure mode that most severely limits AI video's use in narrative production — and the one that requires the most sophisticated workflow to manage."*
