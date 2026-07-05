# AI Video Mastery (Runway, Sora & Generative Video Tools)
## Module 3 — Lesson 15
### "Motion Artifacts — Hands, Faces, and Object Permanence Failures"

---

## 🎯 Goal

By the end of this lesson you'll be able to recognize the most common motion artifacts in AI video, understand why each one happens, and apply the specific design-around for each — so you're building shots that avoid the failure modes before generating, not discovering them after. The core idea: artifacts are not random. Each type clusters around specific generation challenges, and knowing those challenges lets you design shots that route around them.

---

## 📖 Lesson Text

**Lessons 13 and 14 covered consistency failures — things that should stay the same but don't. This lesson covers generation failures — things that were never right in the first place. Motion artifacts are the most visually striking AI video failures: extra fingers, morphing faces, objects phasing through each other, limbs bending at impossible angles. They're impossible to miss and difficult to hide. Which makes understanding their causes — and designing around them — the most immediately practical skill in Module 3.**

---

**Why motion artifacts happen — the shared mechanism**

All motion artifacts share a common root: the model is predicting what something should look like based on patterns in its training data, and it encounters a region where those patterns are ambiguous, sparse, or contradictory.

Hands are the clearest example. Hands appear in training data in countless configurations — open, closed, partially visible, overlapping fingers, holding objects, in motion. The model has learned a statistical average of "what a hand looks like" but that average is noisy and context-dependent. When it needs to generate a hand in a specific configuration that's rare or complex in its training data, it produces a blend of multiple configurations — which is what extra fingers, merged fingers, and impossible joint angles look like.

Every artifact type can be traced back to this mechanism: the model encountered ambiguity and averaged its way through it.

---

**Artifact Type 1 — Hand and finger failures**

The most frequent and most recognizable artifact in AI video. Manifestations:

- **Extra fingers:** a hand with six, seven, or more digits
- **Merged fingers:** two or more fingers fused into one
- **Impossible joint angles:** fingers bending backward or at angles outside human range
- **Hands phasing through objects:** a hand gripping an object that the hand visibly passes through
- **Disappearing/reappearing fingers:** fingers present in one frame, absent in the next

**Why hands fail:** hands are geometrically complex (five articulated digits, variable configurations), frequently partially occluded in training data, and vary enormously across lighting, skin tone, and angle. The model's statistical average of "hand" is noisy.

**Design-arounds (in order of effectiveness):**

1. **Keep hands out of frame:** the most reliable solution. Shot types that don't show hands — face close-up, over-shoulder, wide shot — eliminate the failure entirely.

2. **Hands partially out of frame:** show wrists and lower forearms but not the full hand detail. Reduces the complexity the model must generate.

3. **Hands in soft, diffused light:** hard light emphasizes the detail the model fails to generate correctly. Soft light obscures the detail enough that failures are less visible.

4. **Static hands holding an object:** a hand already gripping an object at the start of the frame (from an anchor image) is more stable than a hand actively reaching for or releasing an object.

5. **Generate many, select best:** when hand motion is required, accept a higher failure rate and generate enough candidates to find acceptable ones. Budget 5-10 generations for critical hand shots.

---

**Artifact Type 2 — Face morphing**

Manifestations:

- **Facial feature drift:** eyes, nose, or mouth shifting position within the face during the clip
- **Skin texture inconsistency:** areas of the face changing texture or tone across frames
- **Expression glitch:** the face begins one expression and transitions unnaturally to another mid-clip
- **The uncanny valley:** the face looks almost correct but with a quality of wrongness that triggers discomfort

**Why faces morph:** faces are the highest-stakes output in the model's training — humans are extremely sensitive to face abnormalities. The model has learned enormous amounts about faces but also encounters the hardest constraint: human perception is calibrated to detect face abnormalities that would be invisible in any other subject.

**Design-arounds:**

1. **Medium distance, not extreme close-up:** ECU forces the model to get every facial detail exactly right. Medium shots are more forgiving.

2. **Profile or three-quarter view over direct face-on:** full-frontal faces are the most common and most scrutinized in training data, creating the highest expectation. Profile views have more variation in training data and tend to produce more stable output.

3. **Motion away from camera:** a face turning away from camera, or a shot where the subject is walking away, reduces the face generation burden.

4. **Strong image anchor:** anchor from a high-quality, well-lit reference image of the specific face. The anchor constrains the model's face generation more tightly than text.

5. **Shorter clips:** face morphing worsens with duration. A 4-second clip is significantly more stable than an 8-second clip for face-prominent shots.

---

**Artifact Type 3 — Object phasing and intersection**

Objects that should be solid pass through each other, overlap incorrectly, or violate physical containment.

Manifestations:
- A hand passes through a cup rather than gripping it
- A person walks through a wall or furniture
- Liquid passes through its container
- Two objects share the same space simultaneously

**Why phasing happens:** physical object interaction requires the model to understand spatial relationships and solid-body physics. When two objects interact (grip, collision, containment), the model must generate both objects in consistent spatial relationship across all frames. This is a significantly harder constraint than generating each object independently.

**Design-arounds:**

1. **Avoid showing the interaction moment:** cut before contact. Show the hand approaching the cup — cut — show the hand holding the cup (from an anchor that has the grip already established). The model never has to generate the grip transition.

2. **Static interaction from anchor:** when an object is being held or interacted with, use an anchor image that shows the interaction already established. The model animates from a state where physics is already correct.

3. **Distance and scale:** phasing is most visible when objects are close together and similar in scale. Wide shots or shots where interacting objects are in soft focus reduce the visibility of phasing artifacts.

4. **One subject in motion:** phasing most commonly occurs when two moving subjects must interact. If one subject is still and one is moving, the model has fewer simultaneous motion constraints to manage.

---

**Artifact Type 4 — Limb and body proportion failure**

- Limbs that extend beyond normal human length
- Arms or legs that bend at impossible angles
- Body proportions that shift during the clip (head becomes larger, torso changes shape)
- Additional limbs appearing briefly

**Why proportion fails:** body proportion is constrained by anatomy but the model generates it from statistical patterns. Complex body positions — reaching above the head, crouching, lying down — appear less frequently in training data and produce more variable outputs.

**Design-arounds:**

1. **Standard body positions:** standing, seated, walking are the most stable. Unusual positions (extreme reach, contortion, unusual angles) produce more artifacts.

2. **Medium shots over full-body shots:** showing waist and above reduces the proportion constraints the model must satisfy simultaneously.

3. **Clothing that obscures body contour:** loose clothing, coats, and layers make proportion failures less visible.

---

**The selection strategy: budgeting for artifacts**

When a shot requires elements in the artifact-prone zones (hands in detail, ECU faces, physical interaction), the professional approach is to budget for them explicitly:

- **Standard shots:** 1-3 generations, select best
- **Artifact-prone shots:** 5-10 generations, select best
- **High-stakes artifact zones (hand grip, ECU lip sync):** 10-20 generations, select best — or redesign the shot

The budget is not failure — it's calibration. The model produces a distribution of outputs; artifact-prone zones have wider distributions with more failures. More generations sample more of the distribution and improve the probability of selecting an acceptable result.

---

**The mindset:**

Artifacts are a map of where AI video's current capabilities are thin. The hand failure zone, the ECU face zone, the physical interaction zone — these are the edges of what the technology can do reliably. Knowing the map precisely is what lets you design shots that stay in the reliable zone, route around the thin zones, or budget appropriately when you can't avoid them. The map changes as models improve. Learning to read the current map is the skill.

---

## 🎙️ Audio Script

*"Motion artifacts are generation failures — things that were never right in the first place. Extra fingers, morphing faces, objects phasing through each other. Impossible to miss. Difficult to hide. Understanding their causes and designing around them is the most immediately practical skill in Module 3.*

*The shared mechanism: the model encounters a region where its training patterns are ambiguous, sparse, or contradictory. It produces a blend of multiple configurations — which is what artifacts look like.*

*Artifact type one: hand and finger failures. Extra fingers, merged fingers, impossible joint angles, hands phasing through objects. Hands are geometrically complex, frequently partially occluded in training data, enormously variable. The model's statistical average of hand is noisy. Design-arounds in order: keep hands out of frame entirely — the most reliable solution. Hands partially out of frame. Hands in soft diffused light. Static hands gripping from an anchor. Or generate many and select — budget five to ten generations for critical hand shots.*

*Artifact type two: face morphing. Facial features shifting position, skin texture inconsistency, expression glitches. Human perception is calibrated to detect face abnormalities that would be invisible in any other subject. Design-arounds: medium distance over ECU. Profile or three-quarter view over direct face-on. Motion away from camera. Strong image anchor. Shorter clips.*

*Artifact type three: object phasing. Objects that should be solid passing through each other. The model must generate both objects in consistent spatial relationship across all frames — significantly harder than generating each independently. Design-arounds: avoid showing the interaction moment — cut before contact. Static interaction from an anchor that already has the grip established. Distance and scale to reduce visibility. One subject in motion.*

*Artifact type four: limb and proportion failure. Limbs extending beyond normal length, impossible joint angles, proportion shift during the clip. Standard body positions are most stable. Medium shots over full-body. Clothing that obscures body contour.*

*The selection budget. Standard shots: one to three generations. Artifact-prone zones: five to ten. High-stakes artifact zones: ten to twenty — or redesign the shot. The budget is calibration, not failure.*

*Artifacts are a map of where current AI video capabilities are thin. Knowing the map lets you design shots that stay in the reliable zone, route around thin zones, or budget appropriately when you can't avoid them."*

---

## 🖥️ Visual Guide

**Screen 1:** A gallery of the four artifact types — labeled examples of each. *"Generation failures. Never right in the first place."*

**Screen 2:** The shared mechanism — a distribution of "hand" patterns in training data, showing the statistical average producing a six-fingered blend.

**Screen 3:** Hand failure design-arounds shown as a ranked toolkit — hands out of frame at the top, generate-many-select at the bottom.

**Screen 4:** Face morphing — ECU face versus medium-distance face, showing the stability difference. *"The closer the shot, the higher the standard the model must meet."*

**Screen 5:** Object phasing design-around — cut before contact (approach shown), anchor with grip established (grip shown), model animates from established grip.

**Screen 6:** The generation budget table — standard shots 1-3 generations, artifact-prone 5-10, high-stakes 10-20 or redesign.

**Screen 7:** *"Know the map."* Pause. *"Design in the reliable zone."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Map Your Artifact Zones:** Generate three shots that are in artifact-prone territory — a close-up of hands gripping an object, an ECU of a face, and a scene where two objects must interact. Document the failure types you see in each.

**Part 2 — Apply the Design-Around:** For each of the three shots from Part 1, apply the primary design-around — hands out of frame or soft, medium distance for the face, cut before contact for the interaction. Regenerate and compare failure frequency.

**Part 3 — Test the Budget Strategy:** For your best artifact-prone shot, generate 8 times from the same prompt and anchor. Rank all outputs from best to worst. What is the quality distribution? Does the best of 8 meet production standards?

**Part 4 — Redesign a Shot:** Take a shot concept you originally planned that falls in the highest-artifact zone (ECU hand grip, for example). Redesign it to avoid the artifact zone — different shot type, different angle, different moment shown. Generate both versions and compare.

**Part 5 — The Decision Moment:** For your current project, identify every planned shot that involves hands in detail, ECU faces with expression, or two-subject physical interaction. For each: is the design-around viable, or does the content require the artifact-prone element? If the latter — budget for 10+ generations on that specific shot, or plan to redesign.

---

## ✅ Quiz

**Question 1:** What is the shared mechanism behind all motion artifact types?

- A) The model encounters a region where training patterns are ambiguous or contradictory and produces a blend of multiple configurations — which is what artifacts look like ✅
- B) Motion artifacts are caused by insufficient compute resources during generation, which forces the model to skip frames and interpolate between them
- C) Artifacts occur when the prompt contains contradictory instructions that the model cannot resolve, causing it to alternate between interpretations
- D) All motion artifacts are caused by the same seed value producing unstable outputs — changing the seed always eliminates artifacts regardless of their type

**Question 2:** Why are hands the most frequent and recognizable artifact zone in AI video?

- A) Hands are geometrically complex, frequently partially occluded in training data, and vary enormously — the model's statistical average of a hand in any specific configuration is noisy ✅
- B) Hands were intentionally excluded from AI video training data for privacy reasons, making them the only body part the model generates entirely from inference
- C) Hands move faster than other body parts, making it impossible for the model to generate frame-consistent motion for them at current processing speeds
- D) Hands are the most common subject in AI video prompts, meaning they receive the most scrutiny and failures are noticed more quickly than in other subject areas

**Question 3:** What is the most reliable design-around for hand and finger artifacts?

- A) Keeping hands out of frame entirely — shot types that don't show hands eliminate the failure mode without requiring any additional generation budget
- B) Generating the clip in slow motion — reduced playback speed makes finger artifacts less visible by blending the frames together during playback
- C) Using negative prompts that explicitly exclude extra fingers — this instruction is reliably followed by all current AI video models and eliminates finger artifacts
- D) Using only wide shots for all content involving hands — the distance makes fingers too small to show individual digit detail and prevents the artifact from appearing ✅

**Question 4:** Why does object phasing happen, and what is the primary design-around?

- A) The model must manage both objects in consistent spatial relationship across all frames — avoid showing the interaction moment by cutting before contact and anchoring from an established grip ✅
- B) Object phasing is caused by incorrect scale specification in the prompt — specifying the relative size of both objects precisely eliminates phasing artifacts
- C) Phasing occurs when two objects have similar colors — using high-contrast color schemes between interacting objects prevents them from being generated as overlapping
- D) Object phasing is a rendering artifact that appears in the first frame only — it can be eliminated by extracting frame 2 as the new starting anchor

**Question 5:** What is the "generation budget" strategy for artifact-prone shots?

- A) Explicitly budget more generations for artifact-prone zones — 5-10 for moderately difficult shots, 10-20 for high-stakes artifact zones — because more samples improve the probability of selecting an acceptable result ✅
- B) The generation budget is a cost-management technique that limits how many credits are spent on any single shot to prevent over-investment in difficult content
- C) A generation budget is a pre-production document that specifies which shots will be generated by AI versus filmed traditionally, based on artifact risk assessment
- D) Budgeting for artifacts means planning to fix them in post-production — the budget refers to the time allocated for visual effects work rather than additional generation rounds

**Question 6:** Which body position category produces the most stable AI video output?

- A) Standard positions — standing, seated, walking — which appear most frequently in training data and produce the most consistent outputs
- B) Unusual positions — extreme reach, contortion, lying down — which force the model to be more creative and produce more varied, interesting output
- C) Static positions with no motion — holding completely still produces the least artifact risk because the model doesn't need to generate any motion transitions
- D) Positions facing directly away from the camera — removing face generation entirely eliminates the highest-artifact zone and produces the most reliable body output ✅

**Question 7:** What is the core mindset this lesson teaches about artifacts?

- A) Artifacts are a map of where current capabilities are thin — knowing the map lets you design in the reliable zone, route around thin zones, or budget appropriately when unavoidable ✅
- B) Artifacts should be embraced as a distinctive aesthetic quality of AI video — the uncanny elements they produce are part of what makes the medium unique
- C) Artifacts are caused entirely by insufficient prompt detail — any artifact can be eliminated by adding more specific description to the relevant prompt layer
- D) Artifacts indicate the wrong tool was chosen — switching to a higher-quality model always eliminates the artifact types described in this lesson

---

## 🔑 Key Takeaways

- Motion artifacts are generation failures (never right in the first place), distinct from consistency failures (things that drift from correct)
- Shared mechanism: the model blends ambiguous training patterns — artifacts are statistical averages where the distribution is too wide
- Four artifact types: hand/finger failures (most common — extra fingers, merged, impossible joints), face morphing (ECU sensitivity — humans detect abnormalities others don't), object phasing (solid-body physics is hard — avoid showing the interaction moment), limb/proportion failure (unusual positions are underrepresented in training)
- Design-arounds: keep hands out of frame (most reliable), medium distance for faces, cut before contact for interactions, standard body positions
- Generation budget: standard shots 1-3 generations; artifact-prone 5-10; high-stakes 10-20 or redesign
- Artifacts cluster predictably — knowing the map lets you design shots before generating rather than discovering failures after

---

## ➡️ Next Lesson

**Lesson 16 — Prompt Failure Modes: Over-specification, Under-specification, and Ambiguity**

*"Lessons 13-15 covered what the model fails to generate correctly. Lesson 16 covers what the prompt fails to communicate correctly — the three ways a well-intentioned prompt produces the wrong output. Over-specification crowds out the model's strengths. Under-specification leaves too much to chance. Ambiguity sends the model in the wrong direction. Diagnosing which failure you're experiencing is what determines the right fix."*
