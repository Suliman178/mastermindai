# MastermindAI — Midjourney Advanced
## Module 7 — Lesson 37
### "Character References (CREF) — Dedicated Character Consistency Across Generations"

---

## 🎯 Goal

By the end of this lesson you'll know how to use CREF — Midjourney's dedicated character consistency tool — to maintain a specific character's identity across multiple generations with different poses, settings, and styles. The core idea: CREF is purpose-built for the problem that causes the most frustration in multi-image projects — keeping a character recognizably the same person across many separate generations.

---

## 📖 Lesson Text

**Lessons 17, 19, and 20 covered character consistency using seeds, image prompts, and Omni Reference. This lesson adds CREF — Character Reference — a dedicated character consistency tool that works differently from Omni Reference and earns its place in specific situations where Omni Reference falls short.**

Understanding when to use which tool is the skill. CREF and Omni Reference are not interchangeable — they have different strengths and the right choice depends on what you're trying to accomplish.

---

**What CREF is and how it works**

CREF stands for Character Reference. The syntax is:

```
[your prompt] --cref [image URL]
```

Like SREF, you can use multiple character references:
```
[your prompt] --cref [URL1] [URL2]
```

When you add CREF, Midjourney analyzes the reference image for character-specific properties — the face, hair, body type, and physical features — and attempts to maintain those properties across whatever new generation you're creating. The character appears in the new pose, setting, expression, or style your text prompt describes, but retains the visual identity from the reference.

**The character weight parameter: --cw**

Like SREF's `--sw`, CREF has a companion parameter: `--cw` (character weight), controlling how strongly the character reference influences the output.

- **--cw 0:** only the face is referenced — body type, hair, and clothing are free to vary
- **--cw 100 (default):** face, hair, and basic physical features are referenced
- **--cw 200+:** maximum character influence — everything about the reference character carries over as strongly as possible

The `--cw 0` option is particularly useful: it extracts just the face for placing in a completely different body, outfit, or context while maintaining facial identity. This is the option that enables "same face, different scenario" generations.

---

**CREF vs Omni Reference — when to use which**

Both tools maintain character identity. They work differently and have different strengths:

**Omni Reference (`--oref`):**
- Maintains the character across different styles — if you want the same character as a watercolor, as a photograph, as a cartoon, Omni Reference handles style changes while preserving identity
- Extracts character identity at a deeper level, including the way the character is "rendered" in the reference style
- Better when style will change significantly between generations

**CREF (`--cref`):**
- Maintains the character across different poses, settings, and expressions within a similar visual register
- Faster to implement — takes any image as a reference without special processing
- Better when style stays consistent but pose, setting, and expression need to vary
- The `--cw 0` face-only option gives CREF a capability Omni Reference doesn't have in the same form

**The practical decision:**
- Style changes significantly between generations → Omni Reference
- Pose/setting/expression changes, style stays similar → CREF
- Face-only consistency, body free to vary → CREF with --cw 0
- Full character with style change → Omni Reference

---

**Building a CREF reference image**

The quality of the character reference image directly determines the quality of consistency. For a production CREF workflow:

**Reference image requirements:**
- Clear face, well-lit, not obscured by hair, shadows, or accessories
- Front-facing or slight three-quarter — extreme profiles provide less face information
- Neutral or simple expression — complex expressions can influence subsequent generations
- Minimal background — a busy background can interfere
- High enough resolution to clearly show facial features

**Generating a dedicated reference image in Midjourney:**
If you're creating a new character from scratch (not using a photograph), generate a dedicated "character sheet" image first — a clean, clear, front-facing portrait with good lighting and minimal background. Use this as your CREF source. This dedicated reference will outperform a reference extracted from an action scene or complex composition.

---

**The CREF + SREF combination: full consistency control**

When used together, CREF and SREF give you simultaneous control over both consistency dimensions:

```
a woman in a coffee shop, reading a book --cref [face URL] --sref [style URL] --cw 100 --sw 300
```

- `--cref` maintains the character's face
- `--sref` maintains the visual style
- The text prompt directs the scene

This combination is the most powerful consistency setup in Midjourney's toolkit. A series of images using both tools can maintain both a recognizable character and a cohesive visual style across unlimited generations.

**When to use the combination:** any multi-image project that requires a consistent character in a consistent style — illustrated books, brand characters across marketing materials, game character concepts across scenarios.

---

**Practical consistency workflow for a character series**

A production-grade character series workflow using CREF:

**Step 1:** Generate the character reference image — clean, front-facing, well-lit, clear face.

**Step 2:** Test CREF consistency at `--cw 100` with three different poses. Evaluate: does the face remain recognizable? Adjust the reference image or --cw if needed.

**Step 3:** If style consistency is also needed, identify or generate the style reference and test `--sref` alongside `--cref`.

**Step 4:** Generate the full series using the confirmed CREF (and SREF if applicable). Group prompt variations by scene type rather than generating randomly — images of the same scene type tend to maintain better consistency.

**Step 5:** Select the best take from each generation, using the four selection criteria from the AI Video Mastery module (or the equivalent judgment: does it serve the brief, does it match adjacent images, is the failure acceptable in context).

---

**Honest limits of CREF**

CREF improves character consistency significantly but doesn't achieve perfect consistency. The face will be recognizably similar across generations — but not pixel-identical. Several factors affect consistency quality:

- **Dramatic pose changes** reduce consistency more than subtle ones
- **Extreme style changes** reduce consistency — CREF works best when the visual register stays similar (use Omni Reference for major style changes)
- **Very young or very old characters** are harder to maintain consistently than adult characters in the middle age range
- **Non-human characters** (animals, fantasy creatures) have more variable results than human faces

When CREF consistency isn't sufficient: try a cleaner, more frontal reference image; try increasing `--cw`; or switch to Omni Reference for style-change-heavy scenarios.

---

**The mindset:**

CREF represents Midjourney's commitment to solving the character consistency problem — the frustration that held back multi-image storytelling and illustration work. It's not a perfect solution, but it's a significant one. Used well — with a quality reference image, appropriate `--cw` values, and paired with SREF when style consistency also matters — it makes illustrated series, brand characters, and character-based content reliably producible at a quality level that wasn't achievable before. The consistency problem went from a showstopper to a manageable production challenge.

---

## 🎙️ Audio Script

*"Lessons 17, 19, and 20 covered character consistency using seeds, image prompts, and Omni Reference. CREF is a dedicated character consistency tool that works differently from Omni Reference and earns its place in specific situations.*

*CREF syntax: prompt, then --cref, then image URL. The character weight parameter --cw controls the strength: 0 references only the face — body, hair, and clothing can vary freely; 100 references face, hair, and basic physical features; 200-plus gives maximum influence. The --cw 0 option is particularly valuable: same face, completely different body, outfit, or context.*

*CREF versus Omni Reference. Omni Reference maintains character across significant style changes — same character as watercolor, photograph, cartoon. CREF maintains character across pose, setting, and expression changes within a similar visual register. The decision: style changes significantly — Omni Reference. Pose and setting change, style stays similar — CREF. Face-only consistency, body free to vary — CREF with --cw 0.*

*The reference image quality determines consistency quality. Clear face, well-lit, not obscured, slight angle or front-facing, neutral expression, minimal background. Generate a dedicated character sheet image rather than extracting from a complex scene.*

*CREF plus SREF: --cref for the character's face, --sref for the visual style — simultaneous control over both consistency dimensions. The most powerful consistency setup in Midjourney's toolkit.*

*Honest limits: recognizably similar, not pixel-identical. Dramatic pose changes reduce consistency. Extreme style changes — use Omni Reference instead. Very young, very old, or non-human characters have more variable results.*

*CREF took the character consistency problem from a showstopper to a manageable production challenge. Used well, it makes illustrated series and brand character work reliably producible."*

---

## 🖥️ Visual Guide

**Screen 1:** The same character across five generations with CREF — different poses, settings, expressions, all recognizably the same face. *"The consistency problem as a production challenge, not a showstopper."*

**Screen 2:** CREF syntax and --cw values shown — 0 (face only), 100 (default), 200+ (maximum) with visual examples of each.

**Screen 3:** CREF vs Omni Reference decision table — style change (Omni), pose/setting change (CREF), face-only (CREF --cw 0).

**Screen 4:** Character reference image requirements — clear face, front-facing, neutral expression, minimal background, high resolution.

**Screen 5:** CREF + SREF combination prompt shown — character URL, style URL, scene description producing consistent character in consistent style.

**Screen 6:** Five-step production workflow — reference image → CREF test → SREF test → full series generation → selection.

**Screen 7:** *"Character consistency went from showstopper to manageable production challenge."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Create a Character Reference:** Generate a clean, front-facing character portrait with minimal background — your dedicated CREF reference. Note: neutral expression, clear face, good lighting.

**Part 2 — Test --cw Values:** Use your reference with the same scene prompt at --cw 0, --cw 100, and --cw 200. Compare: how does the face consistency and body freedom change at each value?

**Part 3 — Test Across Scenarios:** Use --cw 100 with your reference across three different scene types — indoor, outdoor, action. Which scenario type maintains the best face consistency?

**Part 4 — Combine CREF and SREF:** If you've completed Lesson 36, use your character reference (--cref) alongside a style reference (--sref). Generate three images. Does the combination maintain both character and style simultaneously?

**Part 5 — The Decision Moment:** For a multi-image project you're planning — a character-based illustration series, a brand character across marketing materials, a storyboard — which tool fits best: CREF (consistent style, varied pose) or Omni Reference (consistent character across different styles)? Name the specific use case and commit to the right tool for it.

---

## ✅ Quiz

**Question 1:** What does --cw 0 do, and why is it uniquely valuable?

- A) It references only the face while leaving body type, hair, and clothing free to vary — enabling "same face, different body/outfit/context" generations that Omni Reference doesn't support in the same form ✅
- B) It disables CREF entirely — --cw 0 turns off character reference processing while keeping the URL placeholder for later activation
- C) It applies the reference at minimum strength, producing subtle influence that blends the character's features with the generated subject's natural appearance
- D) It references only the clothing and accessories from the reference image while leaving the face free to vary — useful for maintaining costume consistency without face lock

**Question 2:** When should you use Omni Reference instead of CREF?

- A) When the visual style will change significantly between generations — Omni Reference maintains character identity across major style changes (photograph to cartoon, realistic to watercolor) ✅
- B) When the character has non-human features — Omni Reference produces better consistency for animals and fantasy creatures than CREF
- C) When you need faster generation — Omni Reference processes reference images more quickly than CREF, making it better for high-volume production workflows
- D) When multiple characters appear in the same image — Omni Reference handles ensemble consistency while CREF only works for single-character references

**Question 3:** What makes a good CREF reference image?

- A) Clear face, well-lit, slight angle or front-facing, neutral expression, minimal background — a dedicated character sheet outperforms a reference extracted from a complex scene ✅
- B) High drama and expressiveness — reference images with strong emotion produce more character depth and personality in subsequent generations
- C) Profile or three-quarter view — side angles provide more facial geometry data than front-facing images, producing better consistency results
- D) Busy background and full environment — context-rich reference images provide Midjourney with more information about the character's world, improving overall coherence

**Question 4:** What does the CREF + SREF combination enable?

- A) Simultaneous control over both character identity (--cref) and visual style (--sref) — the most powerful consistency setup for multi-image projects requiring both a recognizable character and a cohesive style ✅
- B) Faster generation by combining both references into a single processing step — the combination reduces generation time compared to using each reference separately
- C) Higher maximum resolution output — combining both reference types unlocks a higher-quality generation mode not available when using either alone
- D) Automatic sequence generation — the combination tells Midjourney to generate a series of images automatically rather than requiring individual prompts

**Question 5:** What scenario causes CREF consistency to degrade most significantly?

- A) Dramatic pose changes and extreme style changes — consistency holds better across subtle variations; for major style changes, Omni Reference is more appropriate ✅
- B) Indoor scenes — CREF performs significantly worse in interior settings than outdoor or studio environments
- C) Using --cw values above 100 — exceeding the default character weight causes the reference image to overwhelm the scene description
- D) Generating more than five images in a series — CREF consistency degrades progressively after five generations from the same reference

**Question 6:** Why should you generate a dedicated character sheet rather than using an action scene as a CREF reference?

- A) A clean, front-facing portrait with minimal background provides clearer face information — a complex scene or action pose introduces competing visual information that reduces consistency quality ✅
- B) Action scene references trigger a different processing pathway in Midjourney that doesn't support CREF functionality
- C) Character sheets are required by Midjourney's terms of service for commercial character creation — using scene images as references violates usage guidelines
- D) Action poses in reference images cause CREF to animate the output, which is only appropriate when video generation is intended

**Question 7:** What is the core mindset this lesson teaches about CREF?

- A) CREF changed the character consistency problem from a showstopper to a manageable production challenge — used well with quality references and appropriate --cw values, it makes character-based series reliably producible ✅
- B) CREF is a workaround that will become unnecessary once Midjourney's base models improve sufficiently to maintain character identity without any reference tool
- C) CREF is only useful for professional illustrators — casual Midjourney users rarely generate enough images to justify the setup time required for character reference workflows
- D) CREF produces perfect character consistency — the tool eliminates identity variation between generations when used with a high-quality reference image

---

## 🔑 Key Takeaways

- CREF is Midjourney's dedicated character consistency tool — maintains face, hair, and physical features across different poses, settings, and expressions
- Syntax: `[prompt] --cref [URL]`; --cw controls strength (0 = face only, 100 = default, 200+ = maximum)
- --cw 0 is uniquely valuable: same face, completely different body/outfit/context
- CREF vs Omni Reference: CREF for same-style variations; Omni Reference for cross-style character consistency (watercolor→photograph→cartoon)
- Reference image quality determines consistency quality — dedicate a clean, front-facing, neutral-expression portrait as the CREF source
- CREF + SREF = simultaneous character and style consistency — the most powerful combination for multi-image projects
- Honest limits: recognizably similar not pixel-identical; dramatic poses and extreme style changes reduce consistency
- Consistency problem moved from showstopper to manageable production challenge

---

## ➡️ Next Lesson

**Lesson 38 — Vary (Region) and Inpainting: Targeted Editing of Specific Areas**

*"SREF and CREF handle consistency across separate generations. Lesson 38 handles a different problem: editing a specific area within a single generated image without regenerating the whole thing. Vary (Region) — Midjourney's inpainting tool — lets you select a section of an image and regenerate just that part while keeping everything else intact."*
