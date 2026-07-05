# MastermindAI — Midjourney Advanced
## Module 7 — Lesson 39
### "Pan, Zoom Out, and Tile — Extending and Repeating the Canvas"

---

## 🎯 Goal

By the end of this lesson you'll know how to use Pan, Zoom Out, and Tile to extend Midjourney's canvas beyond the original image boundaries — revealing more scene context, adjusting framing after generation, and creating seamless repeating patterns for backgrounds and textures. The core idea: these three tools solve the problem of the original generation not having quite the right framing, and make Midjourney's output usable in canvas sizes and contexts it couldn't serve directly.

---

## 📖 Lesson Text

**You generate a strong image, but the subject is too tightly framed and you need to see more of the environment. Or you need the image to extend horizontally for a banner. Or you need a seamless texture that tiles across a surface. Vary (Region) edits within an existing image; Pan, Zoom Out, and Tile extend beyond it — each solving a different version of the "I need more canvas" problem.**

---

**Zoom Out: revealing more context around the image**

Zoom Out is accessed through the action buttons on an upscaled image. It pulls back the virtual camera, revealing more of the scene that would have been outside the original frame.

**Zoom Out options:**
- **Zoom Out 1.5x:** pulls back modestly — shows roughly 50% more scene around the original
- **Zoom Out 2x:** pulls back significantly — the original image becomes roughly half the canvas, with newly generated scene filling the border

**What Zoom Out generates:** Midjourney uses the existing image's content and style to generate what would plausibly exist beyond the original frame. A portrait in a room generates more of the room. A landscape generates more of the terrain. The generation is contextually informed — it continues the visual world, not a random different scene.

**Custom Zoom:** clicking the zoom option and entering a custom multiplier (1.0-2.0) gives you precise control over how much to pull back.

**The most valuable Zoom Out use cases:**

*Adjusting composition after generation:* you generated a portrait and the subject is too centered, or you need negative space to the left for text overlay. Zoom Out then crop to the composition you actually want.

*Revealing the wider environment:* a product shot where you want to see more context, an architectural image where you want more of the surrounding landscape, a character portrait where you want to establish the setting.

*Making a square image fill a wide format:* generate in square format (often best for subjects), zoom out 2x, then crop to 16:9 — you've created a wide-format version without generating in wide format from scratch.

**Zoom Out honest limits:** the generated border content maintains the style and atmosphere but won't perfectly continue complex elements (a specific architectural detail, a complex pattern). For simple environments (sky, natural landscapes, generic rooms), Zoom Out works beautifully. For complex, precise environments, results vary.

---

**Pan: extending the canvas in a specific direction**

Pan is also accessed on upscaled images. It extends the canvas in one of four directions — left, right, up, or down — generating new content that continues the image in that direction.

**Pan directions:** ← Left | → Right | ↑ Up | ↓ Down

When you click a Pan direction, Midjourney generates a new section of image that continues from the edge in that direction, maintaining the style, lighting, and atmosphere of the original.

**The most valuable Pan use cases:**

*Creating wide panoramic scenes:* generate an image, pan right, then pan right again — you're building a horizontal panorama that could never have been generated as a single image within Midjourney's standard aspect ratios.

*Making an image fit a banner or header format:* you need a landscape orientation image for a web banner, but your best generation came out square. Pan right (and possibly left) to extend it horizontally.

*Continuing a scene:* an interior scene needs to show what's to the left of the original frame. Pan left to generate the continuation.

**Pan + prompt:** when panning, you can add a prompt describing what should appear in the new section. Without a prompt, Midjourney continues the scene based on context. With a prompt, you can direct what appears in the extended area: "pan left, open doorway leading to a bright kitchen."

**Pan honest limits:** the seam between the original image and the panned extension is usually invisible for atmospheric content (sky, natural environments, simple interiors), but can show for complex or precise elements. Very dramatic content transitions between the original and the panned direction can produce inconsistent results.

---

**Tile: creating seamless repeating patterns**

The `--tile` parameter is added to any prompt (not accessed as a button — it's a generation parameter):

```
[your prompt] --tile
```

When `--tile` is added, Midjourney generates an image specifically designed to tile seamlessly — the edges of the image match so that when multiple copies are placed side by side, no seam is visible.

**What --tile produces:** the same type of image you requested, but with pattern-seamless edges. A watercolor texture becomes a tileable watercolor texture. A floral pattern becomes a repeating floral pattern. A marble texture becomes a seamless marble tile.

**The most valuable --tile use cases:**

*Background textures:* website backgrounds, presentation slide backgrounds, app UI backgrounds — any context where a repeating texture is needed at arbitrary size.

*Pattern design:* fabric patterns, wallpaper designs, wrapping paper — any surface pattern application.

*Game and 3D assets:* tileable textures for game environments, product mockups, architectural visualization.

**--tile works best with:** abstract textures, natural materials (wood, marble, fabric, stone), repeating patterns, botanical and decorative motifs. It works less well with photorealistic scenes or any content with a strong focal point — a tileable portrait makes little sense.

**Testing tile output:** to verify seamlessness, open the generated image in any editing tool and tile it 2x2 or 3x3. If the seam is invisible, the tile works. If a visible grid appears, the tile has edge inconsistencies. Regenerate with the same prompt for another attempt.

---

**Combining Pan, Zoom Out, and Vary (Region) in a workflow**

These tools are most powerful when combined:

*Workflow example — wide-format brand image:*
1. Generate the core subject in square format (best quality)
2. Zoom Out 1.5x to reveal more context
3. Pan right and left to extend to banner width
4. Vary (Region) on any areas in the extended sections that need improvement
5. Crop to final aspect ratio

This workflow builds a complex, wide-format composition that would be impossible to generate directly — assembled from a high-quality original through a sequence of strategic extensions.

---

**The honest limits of Pan and Tile together**

None of these tools is perfect for every situation:
- Pan and Zoom Out work best for atmospheric content and simple environments; complex precise content shows more inconsistency
- Tile requires content that naturally repeats; not all subjects tile meaningfully
- Multiple Pan passes in the same direction can accumulate visual drift — each extension is informed by the previous, but small variations compound

When these tools don't work: accept the limitation, adjust the original generation to better fit the needed format, or use external editing tools (Photoshop, Canva) for the canvas extension.

---

**The mindset:**

Pan, Zoom Out, and Tile transform Midjourney from a tool that generates images in fixed formats into a tool that can serve flexible production requirements. A generated image is not a final artifact — it's the seed of a composition that can be extended, reframed, and adapted. These tools are what enable that adaptation, and knowing them is what lets you meet the production requirement rather than forcing the production requirement to meet what Midjourney generated.

---

## 🎙️ Audio Script

*"Vary Region edits within an existing image. Pan, Zoom Out, and Tile extend beyond it — each solving a different version of the I-need-more-canvas problem.*

*Zoom Out. Accessed on an upscaled image — 1.5x pulls back modestly, 2x makes the original roughly half the canvas with generated scene filling the border. The generation continues the visual world using the existing image's context. Most valuable uses: adjusting composition after generation — the subject is too centered, zoom out and crop to the right composition. Revealing wider environment. And making a square image fill a wide format — generate square, zoom out 2x, crop to 16:9. Honest limit: works beautifully for simple environments; complex precise architectural details are less reliable.*

*Pan. Extends the canvas in a specific direction — left, right, up, or down. You can add a prompt to direct what appears in the new section. Most valuable: creating wide panoramic scenes through multiple right pans. Making an image fit a banner format. Continuing a scene in a specific direction. Pan plus prompt gives you directional control: pan left, open doorway leading to a bright kitchen. Honest limit: seams usually invisible for atmospheric content, can show for complex precise elements.*

*Tile. Added as a parameter — --tile — at generation, not as a button. Generates an image specifically designed to tile seamlessly. Most valuable for background textures, pattern design, and game or 3D assets. Works best with abstract textures, natural materials, repeating patterns. To verify: tile the output 2x2 in an editing tool — if the grid is invisible, it works.*

*Combining them: generate core subject square, zoom out to reveal context, pan to extend to banner width, vary region on problem areas, crop to final ratio. A complex wide-format composition assembled from a high-quality original through strategic extension.*

*A generated image is not a final artifact — it's the seed of a composition. These tools are what let you meet the production requirement rather than forcing the requirement to meet what Midjourney generated."*

---

## 🖥️ Visual Guide

**Screen 1:** Three tools shown side by side — Zoom Out (camera pulls back), Pan (canvas extends in direction), Tile (edge-seamless pattern). *"Three versions of the more-canvas problem."*

**Screen 2:** Zoom Out shown as before/after — original image, then 1.5x, then 2x — with the newly generated context visible.

**Screen 3:** Pan shown as a sequence — original image, pan right, pan right again — building a horizontal panorama.

**Screen 4:** Tile shown as a 2x2 grid — generated tile on the left, tiled output on the right, seam invisible.

**Screen 5:** The combined workflow — square generation → Zoom Out → Pan → Vary Region → crop to final format.

**Screen 6:** Honest limits for each tool — what works well and what doesn't for Pan, Zoom Out, and Tile.

**Screen 7:** *"A generated image is the seed, not the final artifact."* Pause. *"Meet the production requirement."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Test Zoom Out:** Take any upscaled image and try both 1.5x and 2x Zoom Out. Compare: which reveals a more useful amount of additional scene? Does the generated context feel consistent with the original?

**Part 2 — Build a Panorama:** Generate a landscape or interior scene in square format. Pan right twice. Do you have a credible panoramic composition? Note where seams appear and where they don't.

**Part 3 — Generate a Tile:** Try `--tile` on a texture or pattern prompt: "watercolor floral pattern," "marble texture," "wood grain." Test the output by tiling it 2x2 in any image editor or online tile preview tool. Is the seam invisible?

**Part 4 — Run the Combined Workflow:** Generate a subject in square format, zoom out 1.5x to reveal context, pan to extend the composition, and crop to your final needed format. Compare the final result to what you could have generated directly in that format.

**Part 5 — The Decision Moment:** For your next project with a specific format requirement (banner, wide background, pattern), identify which tool applies: Zoom Out and Pan for format extension, Tile for seamless repeating content. Plan the workflow before generating — knowing which tool you'll need after generation affects how you should generate the initial image.

---

## ✅ Quiz

**Question 1:** What is the difference between Zoom Out 1.5x and Zoom Out 2x?

- A) 1.5x pulls back modestly showing roughly 50% more scene; 2x pulls back significantly making the original roughly half the canvas with newly generated scene filling the wider border ✅
- B) 1.5x is for portrait orientation and 2x is for landscape — the zoom levels correspond to different aspect ratios rather than different amounts of canvas expansion
- C) 1.5x maintains the original resolution while 2x upscales the full image — the numbers refer to resolution multipliers rather than zoom levels
- D) 1.5x uses the surrounding context to generate the border while 2x generates the border randomly — higher zoom levels have less contextual coherence

**Question 2:** What is the most effective way to create a wide-format image from a square Midjourney generation?

- A) Generate in square format (best quality for subjects), then Pan right and left to extend the width, then crop to the final aspect ratio
- B) Always generate directly in the target aspect ratio using --ar — converting square images to wide format always produces lower quality than direct generation ✅
- C) Use Zoom Out 2x and then crop the top and bottom — vertical canvas reduction after zoom-out produces the same result as horizontal extension through panning
- D) Generate multiple square images and composite them in editing software — Midjourney's extension tools don't maintain consistent lighting across extensions

**Question 3:** What does adding a prompt when using Pan accomplish?

- A) It directs what content appears in the new extended section — without a prompt, context continues naturally; with a prompt, you can specify what should appear in that direction ✅
- B) It increases the resolution of the panned extension — prompted pans generate at higher quality than unprompted context continuations
- C) It activates a different Pan mode that generates a complete new scene rather than continuing from the edge
- D) Adding a prompt to Pan is not supported — the Pan tool only accepts direction input and ignores any text provided during the pan action

**Question 4:** What does --tile do, and when does it work best?

- A) It generates an image specifically designed with edge-matching seamless properties for tiling — works best for abstract textures, natural materials, and repeating patterns rather than focal-point subjects ✅
- B) It automatically generates multiple copies of the same image arranged in a grid — useful for creating image sheets rather than seamless tileable content
- C) It increases the canvas size to the nearest power of two — useful for preparing images for web or game engine use where power-of-two dimensions are required
- D) It applies a repeating pattern from the image's center outward — the center element tiles, while the edges adapt to produce a seamless border

**Question 5:** How do you verify that a --tile generation is actually seamless?

- A) Open the image in an editing tool and tile it 2x2 or 3x3 — if no grid lines appear, the seam is invisible and the tile works; if a visible grid appears, regenerate ✅
- B) Midjourney automatically confirms tile seamlessness with a "TILE OK" indicator in the generation output — no manual verification is needed
- C) Download the image and look at the edges — if the left and right edges look similar in color and content, the tile will be seamless
- D) Generate the same prompt with --tile twice and compare — if both generations are similar, the tile is reliably seamless across regenerations

**Question 6:** What is the combined workflow for creating a wide-format brand image?

- A) Generate core subject in square format → Zoom Out to reveal context → Pan to extend to banner width → Vary (Region) on problem areas → crop to final ratio
- B) Generate directly in wide format → Pan up and down for additional height → Zoom In to increase detail → Vary (Region) for polish → export at maximum resolution
- C) Generate multiple square images of different scene elements → use --tile to make them seamless → combine in editing software → crop to the final banner dimensions ✅
- D) Start with Zoom Out at 2x → Pan three times in each direction → Vary (Region) on the entire extended canvas → generate the subject last as the focal point

**Question 7:** What is the core mindset this lesson teaches?

- A) A generated image is the seed of a composition, not the final artifact — Pan, Zoom Out, and Tile let you meet production requirements rather than forcing requirements to fit what Midjourney generated ✅
- B) All format requirements should be specified before generation — these tools are workarounds for planning failures that good upfront specification would eliminate
- C) Midjourney should only be used for its native aspect ratios — canvas extension tools always reduce quality compared to direct generation in the target format
- D) These tools replace the need for external editing software — a full production workflow can now be completed entirely within Midjourney without any post-processing

---

## 🔑 Key Takeaways

- Zoom Out (1.5x or 2x): pulls back the virtual camera, revealing more scene around the original — best for simple atmospheric environments; complex details less reliable
- Pan (left/right/up/down): extends the canvas in one direction, continuing the scene — add a prompt to direct what appears in the new section; use multiple pans for panoramas
- --tile parameter: generates edge-seamless images for repeating — best for textures, patterns, natural materials; verify by tiling 2x2 in editing software
- Combined workflow: generate square → Zoom Out → Pan to format → Vary Region on problems → crop
- Wide-format from square: generate subject square (best quality), Zoom Out 2x, Pan left/right, crop to 16:9
- Honest limits: seams appear on complex precise elements; dramatic content transitions produce inconsistency; multiple pans can accumulate visual drift
- Mindset: the generated image is a seed — these tools adapt it to production requirements rather than forcing requirements to fit what generated

---

## ➡️ Next Lesson

**Lesson 40 — Prompt Weighting, Negative Prompting, and the Blend Command**

*"Pan, Zoom Out, and Tile handle the canvas. Lesson 40 handles the prompt — three advanced techniques for controlling exactly what goes into a generation and how much: prompt weighting with the :: syntax (controlling relative emphasis between elements), negative prompting with --no (excluding specific elements), and the /blend command (combining multiple images into a single generation without text). Together these give you precise control over what appears and what doesn't."*
