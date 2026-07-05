# MastermindAI — Midjourney Advanced
## Module 7 — Lesson 43
### "Model Versions — V6, V6.1, Raw Mode, and Choosing the Right Model"

---

## 🎯 Goal

By the end of this lesson you'll understand what differs between Midjourney's model versions, what Raw mode does and when to use it, and how to make a deliberate model choice rather than always defaulting to whatever is newest. The core idea: newer isn't always better for every use case — different versions have different aesthetic defaults and different strengths, and knowing this lets you choose the right model for the specific output you're trying to achieve.

---

## 📖 Lesson Text

**Every time Midjourney releases a new model version, it changes what the default outputs look like. Most users don't notice these differences consciously — they just find that prompts that worked before "feel different" now. Understanding what actually changes between versions, and what Raw mode does to the model's defaults, is what gives you deliberate control over which version you're working with and why.**

---

**How to specify a model version**

Add `--v [version number]` to any prompt:

```
[your prompt] --v 6
[your prompt] --v 6.1
```

Without specifying a version, Midjourney uses whatever it has set as the current default — which changes as new versions are released. Explicitly specifying a version ensures your prompt uses the model you intend, even as defaults evolve.

---

**What changes between model versions**

Model versions differ in several meaningful ways:

**Default aesthetic:** each version has a different default visual interpretation. V6 tends toward a slightly more artistic, painterly quality in ambiguous prompts. V6.1 tends toward sharper detail, more photographic quality, and stronger prompt adherence — it's generally better at following specific instructions.

**Prompt adherence:** newer versions tend to follow prompts more literally and precisely. If you write a specific scene description, newer versions are more likely to produce something that matches that description versus interpreting it more freely.

**Detail resolution:** newer versions generally produce finer detail, sharper edges, and more resolved textures.

**Coherence:** object and scene coherence (objects existing in consistent spatial relationships, lighting remaining consistent across the scene) tends to improve with newer versions.

**Default style bias:** each version has implicit stylistic preferences — the way it renders faces, the way it handles backgrounds, the color palette it defaults to in ambiguous prompts. These biases differ between versions.

---

**The practical implication: when to use an older version**

Newer is not always better. Specific situations where an older version may serve better:

**When you want more painterly, impressionistic quality:** older versions tend to have more "artistic" default interpretation — the outputs feel more like paintings and less like photographs or highly polished illustrations. If your creative intent is artistic over photographic, test older versions.

**When you want looser prompt interpretation:** if you're exploring and want the model to take more creative liberty with your prompt, older versions interpret more freely. Newer versions follow more precisely — which is great when you know exactly what you want, but can feel stiff when you want to discover what the model will do with your concept.

**When a specific version produced a style you've been unable to reproduce:** if you generated something you loved in an earlier period and subsequent generations don't match, specifying the older version the original used may help reproduce the aesthetic.

---

**Raw mode: `--style raw`**

Raw mode is applied with `--style raw` or accessed through the settings:

```
[your prompt] --style raw
```

Raw mode reduces Midjourney's own aesthetic processing — its opinionated visual interpretation of your prompt — and produces output that more literally follows the prompt without Midjourney's aesthetic personality layered on top.

**What Raw mode does:**
- Reduces the model's default "Midjourney look" — the characteristic visual polish and aesthetic bias the model applies by default
- Produces output that's closer to the "base model" output — more neutral, more literal, less processed
- Makes the output more responsive to your specific aesthetic direction rather than the model's own

**When Raw mode earns its place:**

*When Midjourney's aesthetic is competing with yours:* if you have a very specific visual direction and Midjourney's default style keeps pulling the output toward its own aesthetic instead of yours — Raw mode removes that pull.

*For photorealistic work:* Raw mode tends to produce more neutral, photographic output rather than Midjourney's characteristic slightly-artistic rendering. For product photography, architectural visualization, or portrait work where realism is the goal, Raw mode often produces cleaner results.

*When working with SREF:* applying Raw mode with a Style Reference can produce cleaner style transfer — the SREF aesthetic comes through more purely when Midjourney's own aesthetic isn't competing with it.

*For fine-tuned control:* if you're combining SREF, CREF, weighting, and specific prompting, Raw mode ensures the model isn't adding its own interpretation on top of your layered direction.

**What Raw mode doesn't do:**
- It doesn't make Midjourney output neutral in an absolute sense — there's still model processing, just less of the model's aesthetic personality
- It doesn't improve technical quality — sharpness, coherence, and detail are version-dependent, not affected by Raw mode
- It's not always better — for many prompts, Midjourney's default aesthetic is exactly what you want, and Raw mode would remove a beneficial quality

---

**The model selection decision framework**

| Situation | Best approach |
|---|---|
| Anime, manga, East Asian illustration | `--niji 6` |
| Photorealistic or architectural work | `--v 6.1 --style raw` |
| Precise prompt execution | `--v 6.1` (or latest) |
| Artistic, painterly quality | `--v 6` or test older versions |
| Creative exploration with free interpretation | Older version, no Raw |
| SREF style transfer, clean | `--style raw` with SREF |
| Standard generation with Midjourney's aesthetic | Default (no version or style specification) |

---

**Keeping up with model evolution**

Midjourney releases new model versions periodically, and each release changes these defaults. The lesson's specific version comparisons (V6 vs V6.1) will eventually describe older models — what won't change is the framework for thinking about version differences:

- Newer versions: more precise prompt adherence, finer detail, stronger coherence, different aesthetic defaults
- Older versions: more interpretive freedom, more "artistic" default bias for many subjects
- Raw mode: reduces model aesthetic processing regardless of version

These patterns hold across version generations even as the specific versions change. The framework is durable; the specific version numbers will evolve.

---

**The mindset:**

Understanding model versions and Raw mode is understanding that Midjourney is not a neutral tool — every version has aesthetic opinions, preferences, and default interpretations baked into it. Knowing those opinions, and knowing how to reduce or work with them, is what gives you actual creative control rather than just accepting whatever the model defaults to. The model's aesthetic is not your aesthetic. Knowing how to separate them is what makes the difference.

---

## 🎙️ Audio Script

*"Every time Midjourney releases a new model version, it changes what the default outputs look like. Most users notice that prompts feel different but don't understand why. Understanding what changes between versions is what gives you deliberate control.*

*How to specify a version: --v 6 or --v 6.1 added to any prompt. Without specifying, Midjourney uses its current default — which changes as versions release. Explicitly specifying ensures you're using the model you intend.*

*What changes between versions. Default aesthetic: V6 tends more painterly and artistic in ambiguous prompts; V6.1 tends sharper, more photographic, stronger prompt adherence. Prompt adherence improves with newer versions — they follow specific descriptions more literally. Detail resolution and coherence also improve. Each version has different stylistic biases — how it handles faces, backgrounds, default color palette.*

*When to use an older version. For more painterly, impressionistic quality — older versions have more artistic default interpretation. For looser prompt interpretation when you want creative exploration rather than precise execution. And when a specific version produced a style you loved and can't reproduce with the current default.*

*Raw mode: --style raw reduces Midjourney's own aesthetic processing — its opinionated visual interpretation. More neutral, more literal, less processed output. When it earns its place: when Midjourney's aesthetic is competing with yours, for photorealistic work where its slight artistic rendering isn't wanted, when working with SREF so the style reference comes through more purely, and for fine-tuned control with multiple layered inputs.*

*The pattern across versions: newer means more precise adherence, finer detail, different aesthetic defaults. Older means more interpretive freedom, more artistic bias. Raw mode reduces aesthetic processing regardless of version. These patterns hold even as specific version numbers evolve.*

*Midjourney is not a neutral tool. Every version has aesthetic opinions baked in. Knowing how to work with or reduce those opinions is what gives you actual creative control."*

---

## 🖥️ Visual Guide

**Screen 1:** Same prompt across V6 and V6.1 — the aesthetic difference visible: V6 slightly more painterly, V6.1 sharper and more photographic.

**Screen 2:** Raw mode vs default — same prompt, same version, different aesthetic: default (Midjourney aesthetic applied), Raw (more neutral, literal output).

**Screen 3:** The "what changes" breakdown — default aesthetic, prompt adherence, detail resolution, coherence, stylistic biases — shown as a comparison.

**Screen 4:** When to use older versions — three scenarios with visual examples.

**Screen 5:** The model selection decision framework as a table.

**Screen 6:** The durable pattern — newer (precision, detail, different aesthetic), older (interpretive freedom, artistic bias), Raw (reduced aesthetic processing).

**Screen 7:** *"Midjourney is not a neutral tool."* Pause. *"Its aesthetic opinions are in every default."* Pause. *"Knowing how to work with them is creative control."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Version Comparison:** Take a prompt you use regularly and generate it with `--v 6` and `--v 6.1`. Note the specific visual differences. Which version better serves what you're trying to achieve?

**Part 2 — Test Raw Mode:** Generate the same prompt with and without `--style raw`. Compare: does Raw mode remove something you wanted (Midjourney's aesthetic appeal) or something that was competing with your intent?

**Part 3 — Raw + SREF:** Take an SREF combination you've used and add `--style raw`. Does the style transfer come through more cleanly without Midjourney's default aesthetic competing?

**Part 4 — Find Your Version:** If you've been generating for a while, think back to a period when your results felt better. What were you generating then, and what default version was probably active? Test that version explicitly now and see if the aesthetic returns.

**Part 5 — The Decision Moment:** For your current project, explicitly decide which version and Raw mode setting to use — and why. Don't just accept the default. The difference between "it generates" and "it generates what I want" is often a version and Raw mode decision you didn't make deliberately.

---

## ✅ Quiz

**Question 1:** What does specifying `--v 6.1` accomplish compared to using the default?

- A) It ensures you're using that specific model version regardless of what Midjourney has set as the current default — as new versions release, the default changes and explicit specification gives you consistent control ✅
- B) It unlocks higher resolution output — specifying a version number enables generation at resolutions not available in the default model
- C) It makes the generation faster — specific version specification bypasses the model selection processing step and produces output more quickly
- D) It applies a preset that combines the best qualities of all previous versions — the version number triggers a composite model rather than a specific version

**Question 2:** How does V6.1 generally differ from V6 in its default output?

- A) V6.1 tends toward sharper detail, more photographic quality, and stronger prompt adherence; V6 tends toward a slightly more painterly, artistic quality with more interpretive freedom ✅
- B) V6.1 is optimized for anime content while V6 handles photorealistic content — the versions are specialized for different content types
- C) V6.1 produces larger file sizes at the same resolution — the version difference is primarily about output quality settings rather than aesthetic differences
- D) V6.1 requires more detailed prompts to function well while V6 works better with minimal prompts — the versions have different optimal prompt length requirements

**Question 3:** What does `--style raw` do?

- A) It reduces Midjourney's own aesthetic processing — producing output that more literally follows the prompt without the model's characteristic visual personality layered on top ✅
- B) It converts the generation to unprocessed pixel data — producing a raw image file rather than a processed JPEG or PNG
- C) It applies a gritty, unpolished visual style — adding grain, texture, and imperfections to create a deliberately rough aesthetic
- D) It removes all color processing — producing a grayscale output that represents the pure compositional values before color is applied

**Question 4:** When does Raw mode earn its place over the default aesthetic?

- A) When Midjourney's aesthetic competes with your specific direction, for photorealistic work, when using SREF for cleaner style transfer, and for fine-tuned control with multiple layered inputs ✅
- B) Always — Raw mode produces objectively better output than the default aesthetic processing for all types of content
- C) Only for professional commercial work — Raw mode is reserved for production contexts where Midjourney's artistic bias would be inappropriate
- D) When generating text within images — Raw mode improves Midjourney's ability to produce accurate text by reducing the aesthetic processing that corrupts letterforms

**Question 5:** When might an older model version serve better than the latest?

- A) When you want more painterly or impressionistic quality, when you want looser creative interpretation rather than precise execution, or when a specific older version produced a style you can't reproduce with the current default ✅
- B) Older versions never serve better — the newer model always outperforms older versions across all content types and use cases
- C) When generating very large images — older models are optimized for higher resolutions while newer models trade resolution for aesthetic quality
- D) When using SREF — older versions process style references more accurately because they were designed before style transfer tools were added

**Question 6:** What is the durable pattern across model version generations?

- A) Newer versions offer more precision, finer detail, and different aesthetic defaults; older versions offer more interpretive freedom and more "artistic" bias; Raw mode reduces aesthetic processing regardless of version ✅
- B) Newer versions are always strictly better — quality increases monotonically and older versions should never be used once newer ones are available
- C) Versions alternate between photorealistic and artistic aesthetics — even-numbered versions are photographic and odd-numbered versions are painterly
- D) The differences between versions are minimal — model version selection is primarily a technical preference with negligible impact on creative output

**Question 7:** What is the core mindset this lesson teaches about model versions and Raw mode?

- A) Midjourney is not a neutral tool — every version has aesthetic opinions baked in, and understanding how to work with or reduce those opinions is what gives you actual creative control ✅
- B) Always use the newest version and default settings — the model's default aesthetic represents the highest quality option and should not be overridden
- C) Version selection is a technical concern for advanced users only — casual users achieve equally good results regardless of which version they use
- D) The goal is to remove Midjourney's aesthetic entirely through Raw mode — the model's default processing is always an obstacle to genuine creative expression

---

## 🔑 Key Takeaways

- Specify version explicitly with `--v 6` or `--v 6.1` — without specification, the default changes as new versions release, making your prompt behavior unpredictable over time
- V6.1 vs V6: V6.1 = sharper detail, more photographic, stronger prompt adherence; V6 = more painterly, more interpretive, slightly more artistic default
- Use older versions when: you want painterly quality, creative interpretation over precise execution, or need to reproduce a style from an earlier generation
- `--style raw` reduces Midjourney's aesthetic personality — more literal, more neutral, useful for photorealism, SREF clarity, and precise control with layered inputs
- Raw mode doesn't improve technical quality — it reduces aesthetic processing; sharpness and detail remain version-dependent
- Decision framework: newer versions for precision; older for artistic freedom; Raw for removing model aesthetic when it competes with yours
- Durable pattern across version generations: newer = precision + different aesthetic; older = freedom + artistic bias; Raw = reduced processing
- Midjourney's aesthetic opinions are not your aesthetic — knowing how to work with or around them is creative control

---

## ➡️ Next Lesson

**Lesson 44 — Building a Professional Design Workflow: Multi-Tool, Multi-Stage Production**

*"Module 7's final lesson pulls everything together — SREF, CREF, Vary Region, Pan/Zoom, Weighting, Niji, model versions — into a coherent production workflow for a professional multi-image project. Not each tool in isolation, but the sequence and decision logic for combining them toward a specific creative goal."*
