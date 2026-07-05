# MastermindAI — Midjourney Advanced
## Module 7 — Lesson 38
### "Vary (Region) — Targeted Editing of Specific Areas Without Regenerating Everything"

---

## 🎯 Goal

By the end of this lesson you'll know how to use Vary (Region) — Midjourney's inpainting tool — to select and regenerate a specific part of an image while keeping everything else intact. The core idea: instead of regenerating an entire image hoping to fix one problem, you draw a selection around the problem area and regenerate just that region, preserving what's working and fixing what isn't.

---

## 📖 Lesson Text

**Until you understand Vary (Region), getting an almost-perfect image and having one thing wrong feels like a complete failure — you're forced to regenerate the whole image and hope the next version is better in that one area while not getting worse everywhere else. Vary (Region) ends this. It's the tool that lets you say "keep everything, fix this one thing" — and actually mean it.**

---

**What Vary (Region) is and how to access it**

Vary (Region) is accessed through the image action buttons after upscaling an image. When you upscale any generated image, you'll see a set of action buttons including "Vary (Region)." Clicking it opens an editing interface with:

- A canvas showing your upscaled image
- A drawing tool (lasso or rectangle selection)
- A prompt box for the new content

You draw a selection around the area you want to change, type what you want in that area, and Midjourney regenerates only the selected region — blending the new content into the surrounding image as seamlessly as possible.

---

**What Vary (Region) can do — five key use cases**

**Use 1 — Fix a specific failure without losing the rest**

You generated a portrait where the face is perfect but one hand is showing a classic artifact (extra fingers, impossible joint). You've already tried regenerating and the face gets worse. Solution: select the hand with Vary (Region), prompt for a natural hand in the appropriate position, regenerate just that area. The face is untouched.

**Use 2 — Change an element you want different**

An image is visually strong but the character is wearing the wrong color jacket. Select the jacket area, prompt "dark navy jacket, same fabric texture," and regenerate just the jacket while the rest of the image remains.

**Use 3 — Add an element that wasn't in the original**

A product shot has the product on a clean surface, but you want to add some contextual props around it. Select the empty area around the product, prompt for the props, and add them without touching the product itself.

**Use 4 — Adjust background without touching the subject**

The subject is perfect but the background doesn't match the intended use. Select the background, prompt a new background description, and swap it while preserving the subject exactly.

**Use 5 — Iterate on text within images**

Midjourney generates text with variable quality. If text in an image is almost right but has a typo or misshapen letters, select just the text area and reprompt for the correct text. This doesn't guarantee perfect text every time, but it gives you multiple targeted attempts without regenerating the full image.

---

**The selection technique: what to select and how**

The size and shape of your selection significantly affects the quality of the blend:

**Select more than you think you need.** If you're fixing a hand, don't select just the hand pixels — include some of the surrounding arm, sleeve, and background. The region needs context to blend seamlessly. A too-tight selection creates a visible seam; a slightly generous selection gives the model room to blend.

**Use the shape that fits the element.** The lasso tool (freehand) is better for organic shapes like faces and hands; the rectangle is better for structured elements like objects and backgrounds.

**Avoid very thin, elongated selections.** A narrow strip selection tends to produce inconsistent results — the model struggles to generate coherent content in a thin band. If you need to change a narrow element, select a broader area and describe what to preserve in the prompt.

---

**Writing the Vary (Region) prompt**

The region prompt works differently from a full image prompt — it describes what should appear in the selected area, not the whole image.

**Effective region prompts:**
- Be specific about what should be there: "a natural human hand, five fingers, gripping the object"
- Reference surrounding context: "dark navy blazer, same fabric and lapel style as the rest of the jacket"
- Describe the visual register: "same photographic style, same lighting, sharp focus"

**What not to do in the region prompt:**
- Don't re-describe the whole image — the model already has the full image as context
- Don't over-specify beyond the selected area — you risk bleeding into the surrounding area
- Don't describe what you want to remove — describe what should replace it

---

**The iterative Vary (Region) workflow**

Vary (Region) is designed for iteration. Each time you run it on a selection, you get multiple options. The workflow:

1. Identify the specific problem area
2. Make your selection (slightly generous)
3. Write the targeted region prompt
4. Generate — you'll typically get 4 options for the region
5. Select the best blend; if none are good, refine the selection or prompt and try again
6. Move to the next problem area if there is one

Multiple problems in an image don't all need to be solved in one Vary (Region) pass. Fix one area, then use Vary (Region) again on the next area. Each pass builds on the previous result.

---

**The honest limits of Vary (Region)**

**Seams and lighting inconsistencies.** The blend between the regenerated region and the surrounding image is usually good but not always perfect. Dramatic lighting differences between the original image and what you prompt for will show a seam. The closer your region prompt's visual register matches the surrounding image, the cleaner the blend.

**Very small selections.** Selecting a very small region gives the model too little space to generate coherent content. If the area needing change is very small, either select a larger surrounding area or accept that some limitations exist.

**It's still generation.** Vary (Region) uses the same generative model as full image generation — which means it can still produce unexpected results, especially in complex areas like faces and hands. The targeted approach gives you more chances at the right result, but doesn't guarantee it.

---

**Vary (Region) vs regenerating the full image**

The decision rule: if more than 60-70% of an image is working well, use Vary (Region) for the problem areas. If the image has multiple fundamental issues spread throughout, regenerating the full image is faster than multiple region passes.

Vary (Region) earns its value when an image is genuinely almost right. When an image has promise in certain areas, targeted editing is more efficient than hoping the next full generation preserves the good parts while fixing the bad ones.

---

**The mindset:**

Vary (Region) changes the relationship to a failed generation. Instead of "this image failed, start over," it becomes "this image almost succeeded — I can fix the specific part that failed." That shift in frame — from discard to repair — is what makes advanced Midjourney work feel more like craftsmanship than gambling. You're not hoping for a good roll. You're iteratively refining toward a specific standard.

---

## 🎙️ Audio Script

*"Until you understand Vary (Region), getting an almost-perfect image with one thing wrong feels like a complete failure — you have to regenerate everything and hope the next version is better in one area while not getting worse everywhere else. Vary (Region) ends this. Keep everything, fix this one thing.*

*Access it after upscaling an image — you'll see Vary (Region) in the action buttons. It opens an editing interface: your upscaled image, a drawing tool, and a prompt box for the new content. You draw a selection, describe what should appear there, and Midjourney regenerates only that region.*

*Five key use cases. Fix a specific artifact — the face is perfect but the hand is wrong; select the hand, prompt for a natural hand, regenerate just that area. Change an element — wrong jacket color, select the jacket, prompt the correct color. Add an element that wasn't there — empty area around a product, prompt in contextual props. Swap the background while preserving the subject exactly. And iterate on text — targeted reprompting at the text area gives multiple attempts without regenerating everything.*

*Selection technique: select more than you think you need — a too-tight selection creates a visible seam, a generous selection gives room to blend. Use lasso for organic shapes, rectangle for structured elements. Avoid very thin elongated selections.*

*Region prompts: describe what should appear in that area specifically, reference surrounding context for the visual register, don't re-describe the whole image. Describe the replacement, not the problem.*

*The decision rule: if more than 60 to 70 percent of the image is working, use Vary (Region). Multiple fundamental issues throughout — regenerate.*

*The shift: from discard to repair. That's craftsmanship rather than gambling."*

---

## 🖥️ Visual Guide

**Screen 1:** An almost-perfect image with one problem area highlighted — then the same image with Vary (Region) applied, problem fixed, everything else preserved. *"Keep everything, fix this one thing."*

**Screen 2:** The Vary (Region) interface — canvas, selection tools, region prompt box.

**Screen 3:** Five use cases shown as before/after pairs — hand artifact, wrong jacket color, added props, background swap, text correction.

**Screen 4:** Selection technique — too tight (seam visible) vs generous selection (clean blend); lasso for organic, rectangle for structured.

**Screen 5:** Region prompt examples — what to include (specific element, surrounding context, visual register) and what to avoid (re-describing the whole image, describing what to remove).

**Screen 6:** The iterative workflow — problem area → selection → region prompt → 4 options → select best → next area.

**Screen 7:** *"From discard to repair."* Pause. *"Iteratively refining toward a specific standard."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Find a Near-Miss:** Generate an image and identify one specific area that's wrong while the rest is working. This is your Vary (Region) candidate.

**Part 2 — Make a Selection:** Open Vary (Region) on the upscaled image. Draw a selection around the problem area — remember to be slightly generous with the selection size.

**Part 3 — Write the Region Prompt:** Write a prompt that describes what should appear in the selected area, references the surrounding visual register, and doesn't re-describe the whole image.

**Part 4 — Iterate:** Run Vary (Region) twice on the same area with different prompts. Compare: which approach produced a better blend with the surrounding image?

**Part 5 — The Decision Moment:** For your next project, when you get an image that's almost right, apply the 60-70% rule explicitly: is more than 60-70% of the image working? If yes — reach for Vary (Region) instead of regenerating. Notice whether this approach saves generation credits while producing a better final result.

---

## ✅ Quiz

**Question 1:** What fundamental problem does Vary (Region) solve?

- A) It eliminates the need to regenerate the whole image when one specific area is wrong — you select the problem area, prompt what should replace it, and only that region is regenerated while everything else is preserved ✅
- B) It improves the overall quality of any generated image — applying Vary (Region) to the whole image produces a higher-quality version than the original generation
- C) It enables images larger than Midjourney's standard resolution — the Region tool increases the canvas size by extending beyond the original generation boundaries
- D) It removes artifacts from an entire image automatically — the tool scans for common generation failures and fixes them without requiring manual selection

**Question 2:** Why should you select more area than you think you need?

- A) A too-tight selection creates a visible seam; a slightly generous selection gives the model room to blend the new content seamlessly with the surrounding image ✅
- B) Larger selections improve the resolution of the regenerated area — more pixels in the selection allows higher-quality output for that region
- C) Midjourney requires a minimum selection size to activate the Vary (Region) tool — selections below this threshold cause the feature to fail silently
- D) Larger selections give the model more context about what to generate — the model reads the surrounding pixels to understand what style to apply

**Question 3:** What should a Vary (Region) prompt include?

- A) Specific description of what should appear in the region, reference to surrounding context for visual register matching, and description in terms of the replacement rather than the problem ✅
- B) A complete re-description of the full image — the region prompt overrides the original prompt entirely and must contain all relevant image details
- C) Only the element you want to change — describing the surrounding context confuses the model about where the boundaries of the edit should be
- D) Technical parameters like --stylize and --chaos — region prompts must include parameter specifications to match the style of the original generation

**Question 4:** What is the decision rule for when to use Vary (Region) versus regenerating the full image?

- A) If more than 60-70% of the image is working well, use Vary (Region) for specific problems; if multiple fundamental issues are spread throughout, regenerating the full image is more efficient ✅
- B) Always use Vary (Region) for any edit — regenerating full images wastes credits and time that targeted editing can always achieve with fewer resources
- C) Use Vary (Region) only for the final polish pass — full regeneration should be used for all intermediate iterations before the image is close to final quality
- D) Use Vary (Region) for objects and regenerate for faces — the tool works reliably for inanimate objects but shouldn't be used on faces or hands due to artifact risk

**Question 5:** What are the honest limits of Vary (Region)?

- A) Seams from lighting inconsistencies (closer visual register in the prompt reduces this), very small selections are problematic, and it's still generative — unexpected results can still occur ✅
- B) Vary (Region) can only be used once per image — after a single regional edit, the image is locked and no further regional edits are possible
- C) Vary (Region) works on backgrounds only — selecting subjects or foreground elements causes conflicts with Midjourney's subject detection system
- D) Regional edits lose the original image's seed — after using Vary (Region), you can no longer reproduce the original generation using the same seed value

**Question 6:** Which selection tool is better for a face or hand, and why?

- A) The lasso (freehand) tool — it traces the organic, irregular shape of faces and hands more precisely than a rectangle, which would include too much surrounding area ✅
- B) The rectangle tool — its straight edges create cleaner boundaries that produce better blending at the edge of the selection
- C) Either tool produces identical results — the selection shape doesn't affect the blending quality of the Vary (Region) output
- D) Neither tool — faces and hands should never be selected with Vary (Region) because these regions are too complex for targeted regeneration

**Question 7:** What is the core mindset shift this lesson teaches?

- A) From "this image failed, start over" to "this image almost succeeded — I can fix the specific part that failed" — from discard to repair, from gambling to craftsmanship ✅
- B) From iterative to single-pass generation — Vary (Region) eliminates the need for iteration by allowing perfect images to be produced in one targeted editing session
- C) From text prompts to visual editing — the lesson teaches that visual selection tools are always superior to text-based prompting for achieving specific image outcomes
- D) From individual images to series — Vary (Region) is primarily valuable as a consistency tool for multi-image projects rather than for fixing individual images

---

## 🔑 Key Takeaways

- Vary (Region) lets you select and regenerate a specific area while preserving everything else — "keep everything, fix this one thing"
- Access: upscale an image → click Vary (Region) → canvas with selection tools and region prompt box opens
- Five use cases: fix artifacts (hand, face), change elements (color, style), add elements to empty areas, swap backgrounds, iterate on text
- Selection technique: be slightly generous (too-tight = visible seam), lasso for organic shapes, rectangle for structured elements, avoid very thin selections
- Region prompt: describe the replacement specifically, reference surrounding visual register, don't re-describe the whole image
- Decision rule: 60-70%+ of image working → Vary (Region); multiple fundamental issues throughout → regenerate
- Honest limits: seams from lighting inconsistency, very small selections problematic, still generative (unexpected results possible)
- Mindset: from discard to repair — craftsmanship, not gambling

---

## ➡️ Next Lesson

**Lesson 39 — Pan, Zoom Out, and Tile: Extending and Repeating the Canvas**

*"Vary (Region) edits within an existing image. Lesson 39 covers three tools that extend beyond it: Pan (moving the camera direction in an upscaled image), Zoom Out (pulling back to reveal more context around the image), and the Tile parameter (creating seamless repeating patterns). Each solves a different canvas limitation — and together they make Midjourney's output usable in contexts the original generation couldn't serve."*
