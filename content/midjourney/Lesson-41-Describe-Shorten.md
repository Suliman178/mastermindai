# MastermindAI — Midjourney Advanced
## Module 7 — Lesson 41
### "/describe and /shorten — Reverse-Engineering Images and Analyzing Prompt Efficiency"

---

## 🎯 Goal

By the end of this lesson you'll know how to use `/describe` to extract prompts from any image and `/shorten` to analyze which parts of your prompt are doing real work. The core idea: `/describe` closes the gap between "I see an image I love but don't know how to describe it" — and `/shorten` closes the gap between "my prompt is long but I'm not sure which words actually matter."

---

## 📖 Lesson Text

**The previous lessons gave you tools that control the generation. This lesson gives you two tools that illuminate it — helping you understand the relationship between the words you write and the images they produce. These are learning tools as much as production tools, and using them consistently is one of the fastest ways to develop genuine prompting fluency.**

---

**`/describe` — extracting prompts from any image**

`/describe` takes an image you upload and generates four different prompt suggestions that would produce images similar to that image. It's Midjourney's attempt to reverse-engineer its own visual language from a visual result.

**How to use it:**
1. Type `/describe` in the Discord interface or web app
2. Upload the image you want to analyze
3. Midjourney returns four different prompt variations for that image

**What `/describe` is genuinely useful for:**

*Learning Midjourney's vocabulary:* when you see an image you love and don't know the terminology that would produce it — describe gives you the words. The specific art style names, the photography terms, the rendering descriptors. This is prompt vocabulary acquisition from visual examples rather than from studying terms abstractly.

*Capturing a style you want to reproduce:* you have a reference image — a painting, a photograph, an illustration — and you want to generate images in that aesthetic. `/describe` gives you the vocabulary that captures that aesthetic in Midjourney's language.

*Breaking the blank-prompt problem:* sometimes you know what you want visually but can't find the starting words. `/describe` on a reference image you're drawn to gives you four starting points to iterate from.

*Understanding why an existing image looks the way it does:* if you generated an image that you like but don't fully understand why, `/describe` on that image reveals which visual properties Midjourney identified as central to it.

**The important limitation:** `/describe` generates prompts that would produce similar images — not identical images. The described prompts are Midjourney's interpretation of the image's visual language, filtered through what its prompt system can express. Some visual qualities don't have good language equivalents; those will be approximated or missed.

**How to use `/describe` results effectively:**

Don't use the returned prompts verbatim. Use them as vocabulary sources — extract the terms and descriptors that seem to capture the quality you're after, and build your own prompt around them. The four variations often use different approaches to the same image; reading across all four reveals which vocabulary consistently appears (probably important) versus which varies (probably less central).

---

**`/shorten` — analyzing which words in your prompt actually matter**

`/shorten` takes a prompt you provide and analyzes it — returning a shortened version that keeps only the words with significant influence, while identifying which words had minimal impact.

**How to use it:**
1. Type `/shorten` followed by your full prompt
2. Midjourney returns: a shortened version of the prompt, highlighted words showing which had most influence, and 5 shortened prompt variations to try

**What `/shorten` reveals:**

*Which words are doing work:* the highlighted words in the analysis show which parts of your prompt are actually influencing the generation. Surprisingly often, words you thought were important are highlighted as low-influence.

*Which words are redundant:* filler phrases ("beautiful," "stunning," "amazing," "gorgeous"), redundant descriptors ("the," "a"), and over-specified details that Midjourney handles by default — these often show as minimal influence.

*Where your prompt is inefficient:* a 50-word prompt might have only 12-15 words doing real work. `/shorten` shows you which 12-15 those are, which is more informative than guessing.

**The specific patterns `/shorten` typically reveals:**

*Aesthetic filler terms get low influence:* words like "beautiful," "stunning," "breathtaking," "gorgeous," and "amazing" consistently have low influence — Midjourney already optimizes for aesthetic quality by default, so these add noise rather than signal.

*Technical descriptors have high influence:* specific lighting terms (golden hour, rembrandt lighting, bioluminescent), rendering styles (octane render, ray tracing), and medium specifics (oil on canvas, watercolor, charcoal) consistently have high influence.

*Subject-specific adjectives have high influence:* "ancient," "weathered," "ethereal," "intricate" applied specifically to the subject matter have more influence than general aesthetic praise.

*Redundant modifiers get low influence:* "very detailed," "extremely realistic," "highly realistic" — when you've already specified a style that implies detail and realism, the modifiers add little.

**The learning use of `/shorten`:**

After several uses of `/shorten`, patterns emerge. You start to understand which types of words have power in Midjourney's vocabulary and which are filler. This understanding transfers to every future prompt you write — you stop adding aesthetic filler and start adding specific descriptors that actually steer the generation.

---

**Using `/describe` and `/shorten` together in a workflow**

The two tools work best as a learning loop:

**Step 1:** Use `/describe` on an image you love to extract vocabulary
**Step 2:** Build a prompt using that vocabulary
**Step 3:** Generate several images
**Step 4:** Use `/shorten` on the prompt you used — identify which words had high influence vs low
**Step 5:** Refine the prompt keeping the high-influence words, replacing or removing the low-influence ones
**Step 6:** Generate again and compare

This loop — vocabulary acquisition, prompt building, efficiency analysis, refinement — is what builds genuine prompting intuition. After running it 10-15 times across different image types and aesthetics, you develop a sense for which words work that no tutorial can directly teach.

---

**The honest limits of both tools**

**`/describe` limitations:**
- The extracted prompts may use different vocabulary than you'd naturally write — and that vocabulary may or may not transfer well to your intended subjects
- Some visual qualities genuinely don't have good language equivalents; `/describe` approximates or misses them
- The four returned variations describe the same image differently — none is "the right answer," all are valid approaches

**`/shorten` limitations:**
- The influence analysis reflects the model's weighting, which doesn't always match what matters most to you artistically
- Shortening removes words — some "low-influence" words may still matter for the precise effect you want, even if the model treats them as minimal
- The analysis is prompt-specific — the same word may have high influence in one prompt context and low influence in another

Both tools are most valuable as learning instruments rather than as definitive answers. Use them to build understanding, not to outsource judgment.

---

**The mindset:**

`/describe` and `/shorten` are metacognitive tools — they help you think about the thinking that goes into prompting. `/describe` teaches vocabulary from visual examples; `/shorten` teaches which vocabulary actually does work. Together they accelerate the development of prompting intuition by making the relationship between words and visual outcomes visible rather than mysterious. The goal is not to use these tools forever — it's to internalize what they teach so that eventually you don't need them.

---

## 🎙️ Audio Script

*"Two tools that illuminate the relationship between words and images — learning tools as much as production tools.*

*`/describe` takes an image and returns four different prompt suggestions that would produce similar images. Four genuine uses. Learning Midjourney's vocabulary: when you see an image you love and don't know the terminology, describe gives you the words — art style names, photography terms, rendering descriptors. Capturing a style you want to reproduce: describe a reference image and you have the vocabulary for that aesthetic. Breaking the blank-prompt problem: a reference image you're drawn to gives you four starting points. And understanding why an image you generated looks the way it does.*

*How to use the results: don't use them verbatim. Extract terms that capture the quality you're after and build your own prompt from them. Read across all four variations — vocabulary that consistently appears is probably central; vocabulary that varies is less essential.*

*`/shorten` takes a prompt and analyzes it — returning a shorter version, highlighted words showing which had most influence, and five shortened variations to try. What it reveals: aesthetic filler terms like beautiful, stunning, breathtaking get consistently low influence — Midjourney already optimizes for quality by default. Technical descriptors like golden hour, rembrandt lighting, octane render get high influence. Subject-specific adjectives like ancient, weathered, ethereal applied to the specific subject get high influence. Redundant modifiers like very detailed or highly realistic get low influence when the style already implies them.*

*Used together as a learning loop: describe to extract vocabulary, build a prompt, generate, shorten to identify high-influence words, refine, regenerate, compare. Run this loop ten to fifteen times across different aesthetics and prompting intuition builds in a way no tutorial directly teaches.*

*The goal is to internalize what these tools teach — so eventually you don't need them."*

---

## 🖥️ Visual Guide

**Screen 1:** `/describe` in action — one reference image in, four prompt variations out — vocabulary extracted from visual example.

**Screen 2:** Reading the four `/describe` variations — terms that appear in multiple variations highlighted as central; unique terms shown as optional approaches.

**Screen 3:** `/shorten` output — original 45-word prompt on the left, shortened 12-word version on the right, high-influence words highlighted, low-influence words shown as removed.

**Screen 4:** The influence pattern — aesthetic filler (low influence) vs technical descriptors and subject-specific adjectives (high influence) shown as a comparison.

**Screen 5:** The learning loop — /describe → build prompt → generate → /shorten → refine → regenerate — shown as a cycle.

**Screen 6:** Honest limits — /describe approximates, /shorten reflects the model's weighting not your artistic intent.

**Screen 7:** *"Not tools to use forever."* Pause. *"Tools that teach what to internalize."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Run /describe on an Image You Love:** Find an image — from Midjourney, from your reference collection, from anywhere — whose aesthetic you want to understand. Run `/describe` on it. Read all four prompt variations. What vocabulary appears consistently across multiple variations?

**Part 2 — Build a Prompt from /describe Results:** Extract the high-frequency vocabulary from Part 1 and build your own prompt around it. Generate 2-3 images. How close is the aesthetic to the original reference?

**Part 3 — Run /shorten on Your Longest Prompt:** Take the most complex prompt you've written recently and run `/shorten` on it. Which words are highlighted as high-influence? Which are identified as minimal? Are you surprised by any findings?

**Part 4 — Prompt Efficiency Test:** Take the shortened version from Part 3 and generate images from it. Compare with images from the full original prompt. Is there a meaningful quality difference — or does the shorter version produce equivalent results?

**Part 5 — The Decision Moment:** After running the learning loop at least once, what is the most surprising thing you learned about which words have high versus low influence in Midjourney? That insight — whatever it is — is the thing to carry into every future prompt you write.

---

## ✅ Quiz

**Question 1:** What does `/describe` return, and how should the output be used?

- A) Four different prompt variations that would produce similar images — use them as vocabulary sources to extract relevant terms, not as prompts to use verbatim ✅
- B) A single definitive prompt that exactly reproduces the image — this prompt can be used directly to recreate the reference image with high fidelity
- C) A technical analysis of the image's color values and composition ratios — used to specify exact parameters rather than vocabulary terms
- D) One prompt variation and a confidence score — the score indicates how accurately the returned prompt would reproduce the reference image

**Question 2:** What does consistently appearing vocabulary across multiple `/describe` variations indicate?

- A) Those terms are probably central to the image's aesthetic — vocabulary that appears in multiple variations is more essential than terms that appear in only one
- B) Those terms are the most common words in Midjourney's training data — frequency across variations reflects training data prevalence, not visual importance
- C) Those terms should be avoided — consistent appearance means the terms are overused and will produce generic results
- D) Those terms are incompatible with other prompt elements — repeated appearance indicates the terms need to be isolated rather than combined with other vocabulary ✅

**Question 3:** What type of words does `/shorten` consistently identify as low-influence?

- A) Aesthetic filler terms like "beautiful," "stunning," and "breathtaking" — Midjourney optimizes for aesthetic quality by default, so these add noise rather than meaningful signal ✅
- B) Technical rendering terms like "octane render" and "ray tracing" — these are too specialized for the model to process reliably
- C) Color descriptors — colors are handled by the model's default palette preferences and explicit color terms have minimal influence
- D) Subject nouns — the model focuses on adjectives and style terms, making the main subject noun the least influential part of any prompt

**Question 4:** What type of words does `/shorten` consistently identify as high-influence?

- A) Specific technical descriptors (golden hour, rembrandt lighting) and subject-specific adjectives (ancient, weathered, ethereal) applied directly to the subject ✅
- B) General aesthetic terms (beautiful, stunning) and emotional descriptors (joyful, melancholic) that set the overall mood
- C) Grammatical connectors (and, with, in, of) that establish relationships between elements in the prompt
- D) Length and quantity modifiers (very, extremely, highly) that amplify the strength of other descriptors

**Question 5:** What is the learning loop that combines `/describe` and `/shorten`?

- A) /describe to extract vocabulary → build a prompt → generate → /shorten to identify high-influence words → refine → regenerate and compare
- B) /shorten to establish a minimal prompt → generate → /describe on the output → expand the prompt using the described vocabulary → regenerate ✅
- C) Generate → /describe to understand the output → /shorten to find the minimum viable prompt → generate again for confirmation
- D) /describe and /shorten are used simultaneously on the same prompt → combined output guides the final refined generation

**Question 6:** What is the honest limit of `/shorten`'s influence analysis?

- A) The analysis reflects the model's weighting, which doesn't always match what matters most to you artistically — some "low-influence" words may still matter for your specific intended effect ✅
- B) /shorten is only accurate for prompts under 20 words — longer prompts produce unreliable influence rankings
- C) The shortened prompts never reproduce the same aesthetic as the original — shortening always changes the visual output in ways that cannot be predicted
- D) /shorten cannot analyze prompts that contain parameter values — prompts with --ar, --stylize, or other parameters must have those removed before analysis

**Question 7:** What is the core mindset this lesson teaches?

- A) These are learning tools, not permanent workflow tools — the goal is to internalize what they teach about vocabulary and influence so you eventually don't need them
- B) These tools should be used on every prompt — the efficiency gains from systematic analysis outweigh the time investment for all generation workflows
- C) These tools replace the need to develop prompting intuition — with /describe and /shorten, analytical understanding substitutes for experiential learning
- D) These tools reveal Midjourney's absolute truth about what prompts work — the influence rankings they produce should always override the user's own aesthetic judgment ✅

---

## 🔑 Key Takeaways

- `/describe`: takes an image, returns four prompt variations — use as vocabulary sources, not verbatim prompts; terms appearing across multiple variations are probably central
- Four uses: vocabulary acquisition, style capture, blank-prompt starting points, understanding why a generation looks the way it does
- `/shorten`: analyzes a prompt, returns shortened version with high-influence words highlighted and five variations to try
- High-influence: specific technical descriptors (lighting terms, rendering styles), subject-specific adjectives (ancient, weathered, ethereal)
- Low-influence: aesthetic filler (beautiful, stunning), redundant modifiers (very detailed when style implies detail), general mood terms
- Learning loop: /describe → build prompt → generate → /shorten → refine → regenerate
- Honest limits: /describe approximates; /shorten reflects model weighting not artistic intent; both vary by context
- Goal: internalize what these tools teach — use them until you don't need them

---

## ➡️ Next Lesson

**Lesson 42 — Niji Mode: Anime, Illustration, and East Asian Visual Styles**

*"Lessons 36-41 covered tools that work across all Midjourney generation. Lesson 42 covers a specialized mode: Niji — Midjourney's dedicated model for anime, manga, and East Asian illustration styles. Niji is not a parameter applied to the standard model — it's a separate model optimized for a specific visual tradition, with its own style parameters and its own strengths and limits."*
