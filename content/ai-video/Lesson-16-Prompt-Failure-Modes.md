# AI Video Mastery (Runway, Sora & Generative Video Tools)
## Module 3 — Lesson 16
### "Prompt Failure Modes — Over-specification, Under-specification, and Ambiguity"

---

## 🎯 Goal

By the end of this lesson you'll be able to diagnose which of the three prompt failure modes is causing a bad output — over-specification, under-specification, or ambiguity — and apply the specific fix for each. The core idea: when a generation goes wrong and the model didn't have a technical failure, the problem is almost always in the prompt. But the wrong diagnosis leads to the wrong fix, and most people apply the same fix (add more detail) regardless of which failure they're experiencing.

---

## 📖 Lesson Text

**Every generation that goes wrong is caused by something. Lessons 13-15 covered what happens when the model fails technically — drift, identity collapse, artifacts. This lesson covers what happens when the model doesn't fail technically but the output still isn't right. In that case, the failure is in the prompt — specifically in one of three ways: the prompt asked for too much, too little, or the wrong thing.**

Diagnosing which one is what determines the fix. The same output can look like all three from the outside. The distinction is what changes.

---

**Failure Mode 1 — Over-specification**

**What it looks like:** the output feels stiff, mechanical, or unnatural. The motion is technically present but lacks fluency. The atmosphere feels applied rather than inherent. Elements in the frame look like they're competing for attention. The overall clip feels overly controlled.

**What caused it:** too many specific instructions competing for the model's attention. When a prompt specifies every element in detail — exact lighting direction, exact color values, exact motion path, exact subject position, exact rendering style, multiple atmosphere elements — the model attempts to satisfy all constraints simultaneously and produces an average across them that satisfies none fully.

**The paradox of over-specification:** more constraints don't produce more control — they produce conflict. The model's strength is generating coherent scenes from partial information, filling in plausible detail. Over-specification crowds out that strength by telling it everything, including things it would have done better on its own.

**The diagnostic question:** does the prompt specify things the model would handle well by default? If yes, those specifications are likely creating noise rather than signal.

**The fix:** remove constraints, don't add them. Identify the one or two elements that matter most to the creative intent and specify those precisely. Let the model handle everything else. A prompt that specifies three things tightly will usually outperform a prompt that specifies twelve things loosely.

**Example:**
❌ *"A woman with brown hair, 34 years old, 5'6", wearing a slightly faded blue denim jacket with subtle wear marks on the left shoulder, sitting at an oak kitchen table with a grain pattern visible, in warm morning light at approximately 7,500K color temperature, a slight smile, looking diagonally left, in a cinematic style with 1.85:1 aspect ratio, shallow depth of field at f/1.8, desaturated highlights..."*

✅ *"A woman in a denim jacket sits at a kitchen table. Morning light. Warm, cinematic. Slight smile, looking to the left."*

The second prompt specifies what matters — the subject, the action, the light, the mood, the expression direction. Everything else the model can handle well on its own.

---

**Failure Mode 2 — Under-specification**

**What it looks like:** the output is generic. The scene is competently generated but has no distinctive quality. The motion is "some motion" rather than a specific directed motion. The atmosphere could belong to any clip. It looks like the model's default output — which it is.

**What caused it:** the prompt didn't tell the model what made this specific clip different from any other clip of the same general subject. "A product on a table" generates a product on a table — competent, generic, unmemorable.

**The diagnostic question:** what is specific about this clip that distinguishes it from any other clip of the same subject? Is that specificity in the prompt?

**The fix:** add the specific detail that makes this clip this clip. Not more adjectives — the specific creative decision. The specific motion. The specific lighting moment. The specific camera behavior. The specific feeling.

**The four under-specification categories:**

- **Motion under-specified:** *"a woman cooking"* → what specifically is she doing? *"a woman stirs a pot slowly with her right hand, leaning slightly over the stove"*
- **Camera under-specified:** no camera movement instruction → add the specific camera behavior
- **Atmosphere under-specified:** *"nice lighting"* → what specifically? *"warm amber sidelight, long shadows, cinematic"*
- **Constraint under-specified:** failure modes happening that could be reduced with explicit constraint signals → add negatives for the specific failures appearing

**Example:**
❌ *"A coffee shop interior in the morning"* — the model generates A coffee shop interior in the morning. Competent, generic.

✅ *"A quiet corner of a coffee shop. Morning light streams through a tall window at left, casting long shadows across a wooden table. A coffee cup sits steaming. Static camera. Warm, golden. Cinematic. Unhurried."* — now the model knows what makes this specific.

---

**Failure Mode 3 — Ambiguity**

**What it looks like:** the output confidently goes in the wrong direction. Not generic — specifically wrong. The model interpreted the prompt and produced something that fits one valid reading of the prompt but not the reading you intended.

**What caused it:** the prompt contained a word, phrase, or combination that the model interpreted differently than you intended. This is the most insidious failure mode because the output often looks competent — it just isn't what you wanted.

**Common ambiguity sources:**

- **Abstract action verbs:** *"she interacts with the product"* — the model produces some form of interaction that may not match your intent. What specifically does she do? *"she picks up the bottle and examines it"*

- **Relative descriptors without reference:** *"large window," "bright light," "fast movement"* — large relative to what? Bright compared to what? Fast how fast? Specify the reference or use absolute descriptors.

- **Double-meaning words:** *"shot"* (camera shot or injection?), *"still"* (motionless or nevertheless?), *"cool"* (temperature or aesthetic?). In video prompting, these ambiguities resolve unexpectedly.

- **Subject ambiguity:** when there are two possible subjects for a motion verb, the model picks one — often not the one you intended. *"The woman reaches toward the camera"* — which woman, if there are two?

- **Temporal ambiguity:** *"the light changes"* — changes how? From what to what? Over how long? The model invents the answer.

**The diagnostic question:** is there any word or phrase in the prompt that could mean something different from what I intended? If yes, that's the ambiguity source.

**The fix:** replace abstract verbs with specific physical descriptions. Replace relative descriptors with absolute ones or specific comparisons. Remove double-meaning words and replace with unambiguous synonyms. Name the specific subject of every action.

**Example:**
❌ *"She engages with the product in an interesting way"* — the model invents "interesting." Usually wrong.

✅ *"She lifts the bottle slowly with both hands, turning it slightly to examine the label. Her expression is focused."* — no ambiguity about what happens.

---

**The diagnostic sequence**

When a generation goes wrong and there's no obvious technical failure:

**Step 1:** Is the output stiff, mechanical, or crowded? → Likely over-specification. Remove constraints.
**Step 2:** Is the output generic, unmemorable, default-looking? → Likely under-specification. Add the specific creative decision.
**Step 3:** Is the output confidently wrong — competent but not what you intended? → Likely ambiguity. Identify the misread word or phrase and replace it.

These three questions, asked in order, route most prompt failures to their specific fix in under a minute.

---

**The interaction between failure modes**

Prompts can suffer from multiple failure modes simultaneously. The most common combination: under-specification in the creative layers (motion, camera, atmosphere) combined with over-specification in the descriptive layers (subject appearance, background detail). The result: a prompt that specifies exactly what the room looks like but doesn't specify what happens in it. The model generates a detailed static scene with generic motion.

The fix for combined failures: cut the over-specified layer (room detail), add the under-specified layer (what happens, camera, atmosphere).

---

**The mindset:**

Every bad prompt is trying to tell you something. Over-specification tells you the model is being crowded by competing constraints. Under-specification tells you the creative intent wasn't translated into prompt language. Ambiguity tells you a word did the wrong work. Reading the failure accurately — which type, in which layer — is what turns debugging from guesswork into craft. The same skill that debugs a prompt is the skill that writes better prompts from the start.

---

## 🎙️ Audio Script

*"When a generation goes wrong and the model didn't fail technically, the problem is almost always in the prompt. Three ways: the prompt asked for too much, too little, or the wrong thing. The wrong diagnosis leads to the wrong fix. Most people apply the same fix — add more detail — regardless of which failure they're experiencing.*

*Failure mode one: over-specification. The output feels stiff, mechanical, crowded. Too many specific constraints competing for attention. The model attempts to satisfy all of them and satisfies none fully. The paradox: more constraints don't produce more control — they produce conflict. The model's strength is generating coherent scenes from partial information. Over-specification crowds that out. Fix: remove constraints. Specify the one or two things that matter most. Let the model handle everything else.*

*Failure mode two: under-specification. The output is generic. Competently generated but with no distinctive quality. The model produced its default — because the prompt didn't tell it what made this specific clip different from any other clip of the same subject. Fix: add the specific creative decision. Not more adjectives — the specific motion, the specific camera, the specific lighting moment, the specific feeling.*

*Failure mode three: ambiguity. The output confidently goes in the wrong direction. Competent but specifically wrong. The model interpreted the prompt validly — just not the way you intended. Common sources: abstract action verbs like 'interacts with' or 'engages with,' relative descriptors without reference, double-meaning words, subject ambiguity when two subjects are present, temporal ambiguity like 'the light changes.' Fix: replace abstract verbs with specific physical descriptions. Replace relative with absolute. Remove double-meaning words. Name the subject of every action.*

*The diagnostic sequence. Stiff and mechanical: over-specification — remove. Generic and unmemorable: under-specification — add the creative decision. Confidently wrong: ambiguity — find the misread word and replace.*

*Every bad prompt is trying to tell you something. Reading the failure accurately is what turns debugging from guesswork into craft."*

---

## 🖥️ Visual Guide

**Screen 1:** Three output types side by side — stiff/mechanical (over), generic/default (under), confidently wrong (ambiguous). *"Same solution (add more detail) fixes none of them."*

**Screen 2:** Over-specification — a crowded prompt with competing constraints shown as arrows pulling the model in different directions. *"More constraints produce conflict, not control."*

**Screen 3:** Under-specification — a minimal prompt beside the generic output it produces, beside the specific prompt that produces the distinctive output.

**Screen 4:** Ambiguity — a prompt with one underlined word, two valid interpretations shown as branches, the model choosing the wrong branch.

**Screen 5:** The diagnostic sequence as a three-question flowchart — stiff → remove; generic → add; confidently wrong → find the misread.

**Screen 6:** The combined failure — over-specified appearance layer beside an under-specified creative layer. The fix: cut one, add the other.

**Screen 7:** *"Every bad prompt is telling you something."* Pause. *"Read the failure."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Induce Over-specification:** Write a prompt with 15+ specific constraints across all layers. Generate it. Note whether the output feels stiff or mechanical. Then reduce it to the five most important constraints and regenerate. Compare.

**Part 2 — Induce Under-specification:** Write the most minimal prompt possible for a clip you want to make — subject only, no other layers. Generate it. Note how generic the output is. Then add one specific creative decision per layer and regenerate. Compare the distinctiveness.

**Part 3 — Find an Ambiguity:** Write a prompt that contains at least one abstract action verb or relative descriptor. Generate it. Did the model interpret it the way you intended? Identify the ambiguity source and replace it with a specific physical description. Regenerate and compare.

**Part 4 — Diagnose a Real Failure:** Take a generated clip that went wrong. Apply the three-question diagnostic sequence: was it stiff/mechanical, generic/default, or confidently wrong? Apply the specific fix for the failure type you identified.

**Part 5 — The Decision Moment:** Review the last five prompts you've written. For each, identify which failure mode risk is highest — too many constraints, too little specificity, or potential for misreading. For the highest-risk one, rewrite it and generate. Notice whether addressing the failure mode before generating improves the output on the first pass.

---

## ✅ Quiz

**Question 1:** What is the paradox of over-specification?

- A) More constraints produce conflict rather than control — the model's strength is generating coherent scenes from partial information, and over-specification crowds out that strength ✅
- B) Over-specification actually improves output quality by giving the model more information to work with, but takes longer to process and generates more slowly
- C) Over-specified prompts are interpreted as creative challenges by the model, which deliberately introduces unexpected elements to solve the conflicting constraints
- D) The paradox is that over-specification appears in the prompt but manifests as under-specification in the output — the model ignores most constraints when there are too many

**Question 2:** What does an under-specified output look like, and what caused it?

- A) Generic and unmemorable — the model produced its default output because the prompt didn't specify what made this specific clip different from any other clip of the same subject ✅
- B) High quality but wrong subject — the model chose a different subject from its training data when the prompt's subject description was too vague to constrain it
- C) Visually crowded — the model filled in all unspecified elements with its defaults simultaneously, creating a scene with too many competing visual elements
- D) Technically failed — under-specification causes the model to error rather than generate, since it requires a minimum information density to produce any output

**Question 3:** What is the diagnostic question for ambiguity failure?

- A) Is there any word or phrase in the prompt that could mean something different from what I intended? — if yes, that's the ambiguity source
- B) Does the prompt contain more than ten words? — prompts over ten words always contain at least one ambiguity that the model will resolve incorrectly
- C) Does the output look like a different prompt was used? — if the output appears to match a different prompt, the model found an alternative interpretation ✅
- D) Was the prompt written quickly under time pressure? — rushed prompts statistically contain more ambiguities than carefully written ones

**Question 4:** Why is "she engages with the product in an interesting way" an ambiguity failure?

- A) "Engages with" and "interesting way" are abstract — the model invents an interpretation of "interesting" that may not match intent; a specific physical description eliminates the ambiguity ✅
- B) The prompt is too short — ambiguity always results from insufficient prompt length rather than from specific word choice or phrasing
- C) "Product" is ambiguous — the model may not know what type of product is meant without more specific description in the prompt
- D) The subject "she" is ambiguous — without a more specific name or description, the model cannot determine who the character is

**Question 5:** What is the three-question diagnostic sequence, and what does each question identify?

- A) Stiff/mechanical → over-specification (remove constraints); generic/default → under-specification (add creative decision); confidently wrong → ambiguity (find and replace the misread) ✅
- B) Too long → over-specification; too short → under-specification; wrong direction → wrong tool (switch to a different AI video platform)
- C) No motion → under-specification; too much motion → over-specification; wrong motion → ambiguity (the motion verb was misinterpreted)
- D) Poor lighting → under-specification; conflicting lighting → over-specification; wrong mood → ambiguity (the mood word was interpreted differently)

**Question 6:** What is the most common combined failure mode?

- A) Over-specification in descriptive layers (subject appearance, background) combined with under-specification in creative layers (motion, camera, atmosphere) — resulting in a detailed static scene with generic motion ✅
- B) Over-specification in atmosphere combined with under-specification in subject — resulting in a beautifully lit scene with no recognizable subject
- C) Under-specification in all layers simultaneously — the most severe form of under-specification, producing outputs that bear no resemblance to any intended content
- D) Ambiguity in the camera layer combined with over-specification in the motion layer — causing the camera to move incorrectly while the subject moves too precisely

**Question 7:** What is the core mindset this lesson teaches about prompt failures?

- A) Every bad prompt is telling you something — reading the failure accurately (which type, in which layer) turns debugging from guesswork into craft, and builds the skill to write better prompts from the start ✅
- B) Prompt failures are unavoidable — the most productive approach is to accept them and generate enough candidates to find one that works despite the prompt's weaknesses
- C) All prompt failures reduce to the same root cause — insufficient specificity — and are all fixed by adding more detail to whatever layer produced the bad output
- D) Prompt failures are actually model failures attributed to prompts — the real solution is always to switch to a model with better prompt comprehension

---

## 🔑 Key Takeaways

- Three prompt failure modes: over-specification (too many constraints competing → output feels stiff), under-specification (creative intent not translated → output is generic), ambiguity (prompt misread → output confidently wrong)
- Over-specification paradox: more constraints produce conflict, not control — specify the 1-2 things that matter most and let the model handle the rest
- Under-specification fix: add the specific creative decision — specific motion, specific camera, specific lighting moment, specific feeling — not more adjectives
- Ambiguity sources: abstract action verbs, relative descriptors without reference, double-meaning words, subject ambiguity with multiple subjects, temporal ambiguity
- Diagnostic sequence: stiff/mechanical → remove constraints; generic/unmemorable → add creative specificity; confidently wrong → find and replace the misread word
- Most common combined failure: over-specified descriptive layers + under-specified creative layers → detailed static scene with generic motion
- Reading the failure accurately is what turns debugging from guesswork into craft

---

## ➡️ Next Lesson

**Lesson 17 — Debugging Workflow: Identify, Isolate, Fix, Verify**

*"Module 3's final lesson pulls the diagnostic tools from Lessons 13-16 into one systematic workflow. When a generation goes wrong, the workflow tells you what to do first, second, and third — so you're not guessing or adding random changes and hoping for improvement. The debugging workflow is what makes iteration deliberate rather than lucky."*
