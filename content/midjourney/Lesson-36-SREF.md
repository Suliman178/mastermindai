# MastermindAI — Midjourney Advanced
## Module 7 — Lesson 36
### "Style References (SREF) — Transferring a Visual Style Across Any Subject"

---

## 🎯 Goal

By the end of this lesson you'll know how to use Style References (SREF) to transfer a specific visual style from a reference image to any subject you want to generate — without that style bleeding into the subject's identity. The core idea: SREF is not an image prompt. It handles style separately from subject, which is the distinction that makes it one of Midjourney's most powerful consistency tools.

---

## 📖 Lesson Text

**Lesson 18 covered image prompts — using an existing image as a visual reference that influences the overall generation. SREF is a fundamentally different tool that does something image prompts can't do cleanly: it extracts just the style from a reference image and applies it to a completely different subject, without the reference image's content bleeding into what you're generating.**

The distinction matters enormously in practice. If you use an image prompt with a reference photo of a painting of a forest to get a "painterly style" for a portrait — Midjourney will often blend the forest into the portrait. With SREF, it takes the painting's rendering style, color palette, and texture approach and applies those to your portrait subject while leaving the subject itself untouched.

---

**What SREF actually does**

SREF stands for Style Reference. The syntax is:

```
[your prompt] --sref [image URL or uploaded image URL]
```

You can use multiple style references:
```
[your prompt] --sref [URL1] [URL2]
```

When you add SREF, Midjourney analyzes the reference image for its stylistic properties — the rendering technique (painterly, photographic, flat illustration, line art), the color palette and saturation, the textural approach, the lighting quality — and applies those properties to whatever your text prompt describes.

**What it extracts:** rendering style, color treatment, texture, lighting approach, overall visual register

**What it doesn't extract:** the subject matter, the composition, the specific elements in the reference image

This separation is what makes SREF distinct from an image prompt. An image prompt influences everything. SREF influences only the style layer.

---

**The style weight parameter: --sw**

SREF comes with a companion parameter: `--sw` (style weight), which controls how strongly the style reference influences the output. The range is 0-1000, with 100 as the default.

- **--sw 0:** the style reference has almost no effect — useful for testing
- **--sw 100 (default):** moderate style influence — usually the starting point
- **--sw 500:** strong style influence — the reference style becomes dominant
- **--sw 1000:** maximum style influence — the reference style saturates the output

The right `--sw` value depends on how distinctive the reference style is and how strongly you want it to come through. A subtle watercolor reference at `--sw 100` may need `--sw 400` to actually read as watercolor. A very distinctive style at `--sw 1000` may overwhelm everything else in the prompt.

**Practical workflow:** start at `--sw 100`, evaluate whether the style is coming through, increase in steps of 200 if it's not, decrease if it's overwhelming the subject.

---

**Three high-value SREF use cases**

**Use case 1 — Brand visual consistency across varied subjects**

You have a brand that uses a distinctive illustration style — flat design with a specific palette, or a particular editorial illustration aesthetic. You need to generate product images, lifestyle images, and icon-style images that all feel like they belong to the same brand.

With SREF: generate the first image in your target style, then use that generated image as the SREF for all subsequent images across different subjects. Every image inherits the visual language without you having to describe it each time.

**Use case 2 — Applying artist or era style to original subjects**

You want an image in the style of Art Nouveau, or in the rendering style of a specific illustrator, or with the color palette of a particular photographic era. Find a reference image that exemplifies that style, use it as SREF, and generate your own original subject in that visual language.

This is the "style transfer" capability — and SREF handles it more precisely than trying to describe the style in text, which produces approximations. An actual reference image contains more style information than any text description can convey.

**Use case 3 — Maintaining style coherence across a multi-image project**

You're building a series — ten images for a children's book, a set of product shots, a collection of character portraits. The challenge is keeping all ten images visually cohesive. Using the first approved image as the SREF for all subsequent images locks in the style across the entire series.

---

**SREF vs image prompt vs Omni Reference — the clear distinction**

These three tools are often confused because all three involve using a reference image. The distinction:

| Tool | What it references | Subject affected? |
|---|---|---|
| Image prompt | Everything in the image | Yes — subject bleeds in |
| Omni Reference (--cref) | Specific subject/character identity | The character, not the style |
| SREF (--sref) | Style, rendering, palette only | No — subject is independent |

SREF and Omni Reference can be used together: `--cref [character URL] --sref [style URL]` — this gives you a consistent character rendered in a consistent style, which is the most powerful consistency combination in Midjourney's toolkit.

---

**Finding good SREF references**

Not all images make useful SREF references. What makes a good style reference:

- **Distinctive and clear style:** a reference with a very identifiable visual approach transfers more cleanly than a photorealistic reference that could describe almost anything
- **Not too content-heavy:** if the reference image has very specific content (a specific recognizable face, a complex scene), that content sometimes bleeds through even with SREF
- **Consistent with your subject:** if you're generating portraits, a portrait-based style reference transfers more reliably than a landscape
- **Clean image, no text or watermarks:** text and watermarks can influence the output in unexpected ways

Generated Midjourney images often make excellent SREF references — they tend to be clean, distinctive, and free of the complications that can affect photos.

---

**The honest limits of SREF**

Style transfer is imperfect. Some styles transfer cleanly; others don't. Very subtle styles may not come through even at high `--sw` values. Very complex styles may not fully transfer if the reference image has too many competing visual elements. And SREF doesn't override the model's trained aesthetic entirely — there's always some Midjourney interpretation happening.

When SREF doesn't produce the style you want: try a different, cleaner reference that more purely exemplifies the style. Try increasing `--sw`. Try combining SREF with style description in the text prompt — both working together often outperforms either alone.

---

**The mindset:**

SREF is the tool that separates style from subject — which is the separation that makes visual consistency at scale actually achievable. Once you understand that style and content are separable inputs, you stop trying to describe style in text and start working with actual visual references that contain more style information than language can capture. That's the upgrade SREF represents: from style-as-description to style-as-reference.

---

## 🎙️ Audio Script

*"Lesson 18 covered image prompts — using an existing image to influence the overall generation. SREF is fundamentally different: it extracts just the style from a reference image and applies it to a completely different subject, without the reference image's content bleeding in. A painting of a forest as an image prompt might blend forest into your portrait. As SREF, it takes the painting's rendering style, palette, and texture — and applies those to your portrait while leaving the subject untouched.*

*The syntax: your prompt, then --sref, then the image URL. Multiple references are supported. The style weight parameter --sw controls how strongly the style comes through: 100 is default, 500 is strong, 1000 is maximum. Practical workflow: start at 100, evaluate, increase in steps of 200 if the style isn't reading.*

*Three high-value use cases. Brand visual consistency — use the first approved image as SREF for all subsequent brand images, every one inheriting the visual language automatically. Artist or era style transfer — an actual reference image contains more style information than any text description can convey. And multi-image project coherence — the first approved image as SREF locks style across the entire series.*

*The three-tool distinction. Image prompt references everything and subject bleeds in. Omni Reference targets the character identity. SREF targets style, rendering, palette only — subject is independent. Used together: --cref for the character, --sref for the style — the most powerful consistency combination.*

*Honest limits: style transfer is imperfect. Subtle styles may need higher --sw. Very complex references may not transfer cleanly. When it doesn't work: try a cleaner reference, increase --sw, or combine SREF with style description in the text prompt.*

*SREF is the tool that separates style from subject. Once you understand that separation, you stop describing style in text and start working with visual references that contain more information than language can capture."*

---

## 🖥️ Visual Guide

**Screen 1:** Image prompt result (subject bleeds in from reference) vs SREF result (style transfers, subject stays independent). *"Style without subject contamination."*

**Screen 2:** SREF syntax shown — `--sref [URL]`, multiple references, `--sw` range 0-1000.

**Screen 3:** The --sw spectrum — 0 (no effect), 100 (default), 500 (strong), 1000 (maximum) — same subject, same reference, four different values.

**Screen 4:** Three use cases — brand consistency, style transfer, multi-image series coherence.

**Screen 5:** The three-tool comparison table — image prompt vs Omni Reference vs SREF — what each references and whether subject is affected.

**Screen 6:** SREF + CREF combined — character reference plus style reference producing a consistent character in a consistent style.

**Screen 7:** *"Style as reference, not description."* Pause. *"More information than language can capture."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Find a Style Reference:** Find or generate an image with a distinctive visual style — a specific illustration style, a painterly approach, a particular photographic aesthetic. This is your SREF reference.

**Part 2 — Test Across Subjects:** Use that reference with `--sref` on three completely different subjects. Does the style transfer while the subjects remain distinct? Note which subjects transfer most cleanly.

**Part 3 — Test --sw Values:** Take one prompt + SREF combination and generate it at --sw 100, 300, and 600. Compare: at what value does the style come through most effectively without overwhelming the subject?

**Part 4 — Combine SREF with Text Style Description:** Generate the same subject with SREF only, then with SREF plus a text description of the style ("watercolor, loose brushwork, soft palette"). Does the combination produce stronger style transfer than either alone?

**Part 5 — The Decision Moment:** For your next multi-image project, identify the image that best represents the visual style you want across the series. Test it as an SREF for three different subjects in that series. If the style transfers cleanly, you've found your series style anchor.

---

## ✅ Quiz

**Question 1:** What is the fundamental difference between an image prompt and SREF?

- A) An image prompt influences everything including the subject; SREF extracts only the style (rendering, palette, texture) and applies it independently — the subject is not affected by SREF ✅
- B) Image prompts are for photographs and SREF is for illustrations — the two tools are designed for different types of reference images
- C) An image prompt is placed at the start of the prompt and SREF is placed at the end — the difference is positional rather than functional
- D) Image prompts require uploading images to Midjourney while SREF only accepts external URLs — the difference is about how the reference image is provided

**Question 2:** What does the --sw parameter control?

- A) The strength of the style reference's influence on the output — from 0 (no effect) to 1000 (maximum influence), with 100 as the default starting point ✅
- B) The image resolution of the style reference — higher values produce higher-quality style extraction from the reference image
- C) The speed of generation when using SREF — higher values prioritize faster output over more accurate style transfer
- D) The number of style reference images that can be included — each increment of 100 allows one additional SREF image to be referenced

**Question 3:** How does SREF combine with Omni Reference (--cref)?

- A) They can be used together — --cref maintains the character's identity while --sref applies a consistent visual style, producing a consistent character in a consistent style ✅
- B) They cannot be used in the same prompt — SREF and Omni Reference are mutually exclusive and using both causes the generation to fail
- C) They produce identical results — SREF and Omni Reference are different names for the same tool with identical functionality
- D) --cref overrides --sref when both are present — character identity takes precedence over style transfer in Midjourney's processing order

**Question 4:** What makes a good SREF reference image?

- A) Distinctive and clear style, not too content-heavy, consistent with the subject type being generated, clean with no text or watermarks
- B) High resolution and photographic realism — the clearest, most detailed reference images produce the most accurate style transfer
- C) Simplicity with minimal detail — images with fewer visual elements transfer style more cleanly than complex compositions
- D) Official Midjourney-generated images only — photographs and external images don't contain sufficient style metadata for SREF to process effectively ✅

**Question 5:** When should you combine SREF with text style description in the prompt?

- A) When SREF alone isn't fully transferring the style — combining both often outperforms either alone, with text reinforcing what the visual reference is showing ✅
- B) Always — SREF without accompanying text description produces lower quality output than the combination of both inputs
- C) Never — text style description and SREF send conflicting signals that produce inconsistent and unpredictable output
- D) Only when using --sw values above 500 — at lower style weights, text description is sufficient and SREF adds nothing

**Question 6:** What is the practical workflow recommended for --sw values?

- A) Start at 100, evaluate whether the style is reading, increase in steps of 200 if not, decrease if the style is overwhelming the subject ✅
- B) Always use 1000 for maximum style transfer and then regenerate at lower values if the subject is obscured
- C) Use the same --sw value as the number of style references — one reference at 100, two at 200, and so on
- D) Start at 500 and adjust based on whether the reference style is subtle or distinctive — subtle styles need lower values

**Question 7:** What is the core mindset this lesson teaches about SREF?

- A) SREF separates style from subject — once you understand that separation, you stop describing style in text and work with visual references that contain more style information than language can capture ✅
- B) SREF replaces the need for detailed text prompting — with a good style reference, the text prompt becomes secondary and can be minimal
- C) SREF is primarily for professional designers — casual Midjourney users rarely need style transfer consistency and should use image prompts instead
- D) SREF is a workaround for Midjourney's limitations — it compensates for the model's inability to follow text-based style descriptions accurately

---

## 🔑 Key Takeaways

- SREF extracts style (rendering, palette, texture, lighting approach) from a reference image without subject contamination — fundamentally different from image prompts
- Syntax: `[prompt] --sref [URL]` — multiple references supported
- --sw controls style strength: 100 (default), 500 (strong), 1000 (maximum); start at 100, increase in steps of 200 if style isn't reading
- Three use cases: brand visual consistency, artist/era style transfer, multi-image series coherence
- Tool distinction: image prompt (everything bleeds in), Omni Reference (character identity), SREF (style only, subject independent)
- Combined power: `--cref [character] --sref [style]` = consistent character in consistent style
- Good SREF references: distinctive style, not too content-heavy, consistent with subject type, clean (no text/watermarks)
- When SREF doesn't work: cleaner reference, higher --sw, or combine with text style description

---

## ➡️ Next Lesson

**Lesson 37 — Character References (CREF): Dedicated Character Consistency**

*"SREF handles style. Lesson 37 handles the other half of the consistency problem: character identity. CREF (Character Reference) is Midjourney's dedicated tool for keeping a specific character recognizable across multiple generations — distinct from Omni Reference in how it works and when it's the better choice. Together, SREF and CREF give you full creative control over both dimensions of visual consistency."*
