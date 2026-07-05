# AI Video Mastery (Runway, Sora & Generative Video Tools)
## Module 5 — Lesson 23
### "Shot Planning for AI Video — Storyboarding What You Can Control"

---

## 🎯 Goal

By the end of this lesson you'll know how to plan an AI video production before generating a single clip — using a storyboard approach calibrated to what AI video can actually control, not what traditional storyboarding assumes. The core idea: AI video shot planning is not about drawing what you want — it's about specifying what you can control and designing around what you can't.

---

## 📖 Lesson Text

**Traditional storyboarding assumes you can produce exactly what you draw. AI video production doesn't work that way — you can specify certain things precisely, others approximately, and some not at all. Planning a production without accounting for this produces storyboards that look like productions but generate like failures.**

This lesson builds a storyboarding approach designed for AI video's actual production reality: what to plan, how precisely to plan it, and what to leave undefined until generation reveals the options.

---

**Why traditional storyboarding fails for AI video**

A traditional storyboard specifies: exact composition, exact subject positioning, exact expression, exact environment detail, the specific person who will appear in the shot. These elements are achievable in traditional production because a director can instruct specific people to do specific things in specific places.

In AI video, most of these specifications are approximate at best. You can specify the general composition — not the exact pixel layout. You can specify the type of person — not a specific identified individual. You can specify the style of environment — not the exact arrangement of specific furniture.

A storyboard that specifies what AI video can't produce creates a production that will fail — not from technical failure but from the gap between the plan and what generation actually makes possible.

**The AI video storyboard specifies what's in your control layer, not what's in your imagination layer.**

---

**The AI video storyboard: four elements per shot**

Each planned clip in an AI video production gets four elements in the storyboard:

**Element 1 — The production brief (one sentence)**
What this clip needs to accomplish in the overall production. Not what it looks like — what it does. *"Establishes the product in its premium environment before the reveal clip."* *"Shows the character in motion through the space, transitioning to the close-up."* The brief is the test the clip must pass; it grounds every subsequent decision.

**Element 2 — The control specification**
What you will specify precisely in the prompt:
- Shot type and camera movement (from Lesson 8 vocabulary)
- Subject and motion (from Lesson 9 vocabulary)
- Atmosphere and style (from Lesson 10 vocabulary)
- Constraint signals

These are the things you control. Write them out in pre-prompt form — not the final prompt, but the elements that will go into it.

**Element 3 — The control gap notes**
What this clip needs that falls outside reliable prompt-level control:
- Does it need to match a character from another clip? (identity collapse risk — note which anchor strategy applies)
- Does it have elements in artifact-prone zones? (hands in detail, ECU face — note the design-around)
- Does it require specific spatial staging? (note whether to use an anchor image for the composition)
- Is it longer than 8 seconds? (note the clip-splitting plan)

Control gap notes are the production risks. Noting them before generating means you've planned the response rather than discovering the problem mid-production.

**Element 4 — The tool routing**
Which tool generates this clip, based on the decision framework from Lesson 22. One word per clip: Runway, Sora, Kling, Pika, or Luma.

---

**The AI video storyboard format**

A minimal but complete storyboard for a 5-clip product sequence:

```
CLIP 1
Brief: Establish the product in its environment — wide, premium, calm.
Control: Wide shot. Static camera. Product centered on marble surface.
         Warm sidelight. Golden hour. Cinematic. No motion except ambient.
Gap notes: No character continuity needed. Long clip risk — keep to 5 sec.
Tool: Luma

CLIP 2
Brief: Move in to the product — intimacy building before the reveal.
Control: Medium close-up. Slow push in. Product fills frame.
         Soft golden light. Shallow depth of field. No hands in frame.
Gap notes: Must feel continuous with Clip 1 — match lighting and color temp.
           Extract last frame of Clip 1 as anchor.
Tool: Runway (for continuity control via anchor)

CLIP 3
Brief: The reveal moment — light catching the label at close distance.
Control: Extreme close-up. Slow orbit. Label and cap visible.
         Light refracts through glass. Anamorphic lens flares. Premium.
Gap notes: ECU product (not face) — artifact risk low. Orbit complex — 
           budget 5 generations.
Tool: Runway

CLIP 4
Brief: Human moment — a hand reaches for the product naturally.
Control: Medium shot. Static camera. Hand enters frame from left,
         reaches naturally. Soft, diffused light on hands.
Gap notes: Hand artifact risk — keep hand in soft light, partial frame.
           Generate 10 versions, select best.
Tool: Kling (for natural motion)

CLIP 5
Brief: Close on face — satisfaction after using product.
Control: Medium close-up. Static camera. Slight smile appears.
         Golden warm light. Film grain. Unhurried.
Gap notes: ECU face risk — keep at medium close-up, not extreme.
           Extract Clip 4 last frame for character anchor.
Tool: Kling
```

Five clips. Each one has a brief, a control spec, gap notes, and a tool. Each one is plannable, executable, and has its risks pre-identified.

---

**The design-around principle: design the shot around what you can control**

The most powerful single discipline in AI video shot planning is designing shots that stay in the reliable control zone. Before finalizing a shot plan, ask for each clip:

*"Is there a version of this shot that achieves the same production brief using elements the tools can control reliably?"*

Often there is. The shot that requires ECU hand-on-product interaction can become a shot that achieves the same emotional beat with a different angle — soft light on the product, no hands. The shot that requires perfect lip-sync can become a shot that conveys the same message through gesture and medium-distance expression.

Redesigning planned shots toward the reliable zone before generating is not a creative compromise — it's what makes the production executable. The brief stays the same. The shot that achieves it changes.

---

**Shot planning versus shot listing**

Shot listing (a traditional production tool) lists every shot by angle, duration, and description. AI video shot planning does something different — it plans what you can control and explicitly notes what you can't, rather than describing the ideal output.

The difference: a shot list that says *"ECU of hand picking up the bottle"* plans something you may not be able to produce reliably. An AI video shot plan that says *"ECU of hand picking up the bottle — hand artifact risk, generate 15 versions, or redesign to: medium shot of hand near bottle in soft light"* plans something you can actually execute.

The redesign option in the plan is as important as the primary shot. Having it written in advance means you're never stuck mid-production discovering a shot doesn't work and having nothing to replace it with.

---

**The mindset:**

Shot planning for AI video is the act of translating a creative vision into what the technology can actually produce — with clear knowledge of where production reality constrains the vision, and designed responses to each constraint. The plans that succeed are not the ones that describe the ideal production. They're the ones that describe the achievable production — and have a backup for every element that's at risk.

---

## 🎙️ Audio Script

*"Traditional storyboarding assumes you can produce exactly what you draw. AI video production doesn't work that way. Planning a production without accounting for this produces storyboards that look like productions but generate like failures.*

*Four elements per planned clip. One: the production brief — what this clip needs to accomplish in the overall production. Not what it looks like, what it does. This is the test the clip must pass. Two: the control specification — what you will specify precisely. Shot type, camera movement, subject motion, atmosphere, constraints. The things you control. Three: control gap notes — what this clip needs that falls outside reliable prompt-level control. Identity collapse risk, artifact-prone zones, staging that needs an anchor image, duration risk. These are the production risks, noted before generating so you've planned the response. Four: the tool routing — one word per clip from the decision framework.*

*The design-around principle. Before finalizing any shot plan, ask: is there a version of this shot that achieves the same production brief using elements the tools can control reliably? Often there is. The ECU hand interaction becomes a soft-light product shot with no hands. The lip-sync shot becomes a medium-distance expression and gesture shot. The brief stays the same. The shot that achieves it changes. Redesigning toward the reliable zone before generating is not creative compromise — it's what makes the production executable.*

*The redesign option in the plan is as important as the primary shot. Having it in advance means you're never stuck mid-production discovering a shot doesn't work and having nothing to replace it with.*

*Shot planning is translating creative vision into what the technology can actually produce. The plans that succeed describe the achievable production — and have a backup for every element at risk."*

---

## 🖥️ Visual Guide

**Screen 1:** A traditional storyboard versus an AI video shot plan — same production, different planning language. *"Specify what you can control. Design around what you can't."*

**Screen 2:** The four storyboard elements for one clip — brief, control spec, gap notes, tool — shown as a labeled card format.

**Screen 3:** The five-clip product sequence storyboard shown as a complete example — all five cards with their four elements.

**Screen 4:** The design-around principle — an ECU hand shot redesigned to achieve the same brief through a shot in the reliable control zone.

**Screen 5:** Control gap notes in action — artifact-prone zones flagged before generation with the specific design-around or generation budget noted.

**Screen 6:** The primary shot plus redesign option — both written in the plan, so the production never stalls when a shot doesn't work.

**Screen 7:** *"Describe the achievable production."* Pause. *"Have a backup for every element at risk."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Plan a 5-Clip Production:** Choose a simple production brief (product demo, lifestyle content, abstract brand film). Write the four-element storyboard for each of five clips before generating anything.

**Part 2 — Identify Your Risk Clips:** In your five-clip plan, which clips have the most significant control gap notes — the highest artifact risk, the most identity collapse exposure, the most staging precision needed?

**Part 3 — Write the Design-Around:** For each risk clip, write the alternative version — the shot that achieves the same brief through elements in the reliable control zone.

**Part 4 — Generate from the Plan:** Generate all five clips following the plan. Note: did the plan accurately predict where the problems would be? Did the design-arounds work when needed?

**Part 5 — The Decision Moment:** Compare generating with a plan versus the unplanned sessions from earlier in the course. Was the planned production more efficient? Did it produce fewer surprises? What would you add to or remove from the planning format for your next production?

---

## ✅ Quiz

**Question 1:** Why does traditional storyboarding fail for AI video production?

- A) Traditional storyboards specify exact elements (specific people, exact composition, precise expressions) that AI video can only approximate — planning as if these are achievable produces productions that fail at generation ✅
- B) Traditional storyboards use a visual format that AI video tools don't accept as input, making the planning work useless when it comes time to generate
- C) Traditional storyboards are too detailed, providing more information than AI video tools can process in a single prompt
- D) Traditional storyboards were designed for animated content and have never been appropriate for any form of realistic video production

**Question 2:** What does the "production brief" element of an AI video storyboard specify?

- A) What the clip needs to accomplish in the overall production — not what it looks like, but what it does — serving as the test the clip must pass
- B) The exact visual appearance of the clip including subject positioning, color palette, and environmental detail at the level of precision needed for generation ✅
- C) The budget allocated to this specific clip — how many generation credits are approved, which tool to use, and what the maximum iteration count is
- D) The creative concept for the overall production that this clip belongs to, providing context the model uses to make generation decisions

**Question 3:** What is the purpose of "control gap notes" in the storyboard?

- A) Pre-identifying the production risks — elements the clip needs that fall outside reliable prompt-level control — so the response is planned before generation rather than discovered mid-production ✅
- B) Documenting the limitations of the tool selected for this clip, providing justification for why a different tool might have been chosen if more budget were available
- C) Recording which control systems from Module 2 were applied to this clip's prompt, creating an audit trail for production review
- D) Noting which elements of the clip should be controlled by the AI model's defaults rather than being specified in the prompt

**Question 4:** What is the design-around principle?

- A) Before finalizing a shot, ask if there's a version that achieves the same brief using elements in the reliable control zone — the brief stays the same, the shot changes ✅
- B) Designing the shot around the specific tool's interface — adjusting the production plan to take advantage of each tool's unique settings and controls
- C) Creating alternative prompt structures that work around limitations in the prompt language rather than redesigning the visual concept of the shot
- D) Scheduling shots in an order that works around generation time constraints and credit limits, maximizing production output per session

**Question 5:** Why is the redesign option as important as the primary shot in an AI video shot plan?

- A) Having it written in advance means the production never stalls when a primary shot doesn't work — you have an executable alternative that achieves the same brief ✅
- B) The redesign option is always the better shot — it's the version that uses more reliable control elements and therefore produces higher-quality output
- C) Tools require both a primary and backup shot specification before generation begins — this is a technical requirement, not just a planning best practice
- D) The redesign option is used to generate a test version before the final version, confirming the brief is achievable before committing the full generation budget

**Question 6:** What is the difference between shot listing and AI video shot planning?

- A) Shot listing describes the ideal output; AI video shot planning describes what's achievable — explicitly noting control gaps and designed responses to each constraint ✅
- B) Shot listing is a visual format using drawn frames; AI video shot planning is a text format using written descriptions of each planned clip
- C) Shot listing is done before production begins; AI video shot planning is done after the first round of generations reveals what the tools can actually produce
- D) Shot listing covers all shots in a production; AI video shot planning only covers the shots identified as technically difficult or artifact-prone

**Question 7:** What is the core mindset this lesson teaches about AI video shot planning?

- A) Translate creative vision into what the technology can actually produce — describe the achievable production with a backup for every element at risk
- B) Plan every detail of every shot before generating — the more specific the plan, the better the generation results regardless of whether the elements planned are in the reliable control zone ✅
- C) Avoid planning entirely and let the generation process reveal what's possible — over-planning constrains the creative possibilities that AI video's generative nature provides
- D) Plan only the visual elements and leave all production and workflow decisions until after the first generation round reveals the tool's behavior

---

## 🔑 Key Takeaways

- Traditional storyboarding assumes you can produce exactly what you draw — AI video requires planning what you can control and designing around what you can't
- Four elements per planned clip: production brief (what it accomplishes), control specification (what you'll specify precisely), control gap notes (pre-identified risks with planned responses), tool routing (one word from the decision framework)
- Control gap notes pre-identify artifact zones, identity collapse risk, staging precision needs, and duration risks — with the designed response noted before generating
- Design-around principle: for every shot, ask if there's a version that achieves the same brief through elements in the reliable control zone — the brief stays, the shot changes
- Write the redesign option alongside the primary shot — so the production never stalls when a shot doesn't work
- AI video shot planning describes the achievable production; shot listing describes the ideal production — the difference is what makes AI video productions executable

---

## ➡️ Next Lesson

**Lesson 24 — Batching Generations: How Professionals Generate at Scale**

*"Lesson 23 taught how to plan a production. Lesson 24 teaches how to execute it efficiently — using batching strategies to generate large numbers of clips without the session inefficiency of generating one at a time. The difference between a 10-clip production that takes a day and one that takes an afternoon is almost entirely in how the generation sessions are structured."*
