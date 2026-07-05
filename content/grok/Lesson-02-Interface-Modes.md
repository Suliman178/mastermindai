# MastermindAI — Grok Mastery
## Module 1 — Lesson 2
### "The Interface, The Modes, and How to Choose — Your Grok Control Layer"

---

## 🎯 Goal

By the end of this lesson you'll know every significant control in Grok's interface, understand what each mode actually does under the hood, and have a clear decision framework for choosing the right mode for any question. The core idea: Grok's interface is built around mode selection — and most users leave everything on Standard, which means they're leaving most of Grok's capability unused.

---

## 📖 Lesson Text

**Most AI tools have one mode. You type, it answers. Grok has five distinct operational modes — each activating different layers of the five-layer architecture from Lesson 1. Choosing the wrong mode for a question is like searching the web when you should be asking someone who was there in person. The same interface, dramatically different results.**

---

**The interface: what matters and what doesn't**

Grok's interface is deliberately clean. Most of what you see on screen is standard: text input, conversation history, a microphone for voice. Two elements are not standard and require specific attention:

**The mode selector** — the control that determines how Grok processes your question. This is the most important element in the interface. Everything else is secondary.

**The X integration controls** — when accessed through the X app, these appear as options to reference your timeline, analyze posts you're reading, or search X directly. These are where Grok's Layer 4 (social intelligence) is activated.

Everything else — fonts, themes, conversation management — follows standard AI interface conventions.

---

**The five modes: what each actually does**

**Standard mode**
The base model (Layer 1) responds directly to your query without invoking extended reasoning, live retrieval, or social data. Fast, low-latency, suitable for the majority of questions.

*When to use:* conversational questions, explanations, writing tasks, creative work, anything where the answer doesn't require current data or complex multi-step reasoning.

*What it does NOT do:* search the web, access X, apply extended thinking. The response comes from trained weights alone.

**Think mode (also called Reason mode)**
Activates Layer 2 — the reasoning engine. Before producing a response, the model works through the problem in an intermediate reasoning step. You may see a "Thinking..." indicator before the response appears. The final output incorporates the conclusions of that reasoning process.

*When to use:* complex problems with multiple interacting factors, decisions with trade-offs, math and logic, step-by-step analysis, anything where the right answer requires holding many considerations simultaneously.

*What changes:* the intermediate reasoning often surfaces considerations that Standard mode would miss. The output is typically longer and more structured. Latency is higher — you're paying in time for better reasoning.

*What it does NOT do:* Think mode does not search the web or access X. It reasons more carefully about what it already knows.

**DeepSearch mode**
Activates Layer 3 (web retrieval) and Layer 4 (X social data). Grok issues live search queries to the open web and to X, retrieves current content, synthesizes across sources, and produces a cited response.

*When to use:* questions requiring current information, research on fast-moving topics, anything where "as of training data" is insufficient, competitive intelligence, news comprehension.

*What changes:* responses are longer, include source citations, and reflect information from the last hours or days rather than the training cutoff. You'll see Grok searching in real time before the response appears.

*What it does NOT do:* DeepSearch is not more thorough on topics where the training data is already comprehensive. For historical facts, well-documented topics, or conceptual questions, Standard mode is faster and equally accurate.

**Big Brain mode**
Maximum reasoning effort — extends the Think mode reasoning to its upper limit. This is the highest-compute mode, available on SuperGrok tier.

*When to use:* the hardest problems that Think mode hasn't fully resolved, novel analytical challenges with no obvious approach, problems where you've already tried Think mode and want deeper analysis.

*What changes:* the reasoning phase is substantially longer and more exhaustive. Latency can be significant. The output often includes more caveats, more alternative framings, and more acknowledgment of uncertainty — all features, not bugs, on genuinely hard problems.

*What it does NOT do:* Big Brain does not search the web or access X. It is maximum reasoning, not maximum retrieval.

**DeepSearch + Think (combined)**
On SuperGrok, you can combine live retrieval with extended reasoning — Grok searches current sources and then reasons carefully about what it found. This is the highest-effort mode for complex research questions where both current data and careful analysis matter.

*When to use:* research questions that are both time-sensitive and analytically complex. Market analysis, evolving scientific topics, competitive intelligence requiring interpretation.

---

**X integration: activating Layer 4**

When using Grok through the X app (not grok.com), additional controls appear:

**Timeline reference:** asks Grok to consider recent posts from accounts you follow. Useful for questions about topics your network is actively discussing.

**Post analysis:** when reading a specific post or thread, you can ask Grok to analyze it directly. Grok can fact-check claims, provide context, identify sentiment, or summarize complex threads.

**X search:** direct search of public X posts on a topic. This is distinct from DeepSearch — it targets X specifically rather than the full web.

These controls are where the social intelligence layer is most directly accessible. On grok.com, X data is integrated into DeepSearch; on the X app, it can be targeted more specifically.

---

**Model selection: which Grok to use**

Beyond mode, you can select between Grok models (where the interface exposes this):

**Grok-4 (or current flagship):** maximum capability. Use for complex reasoning, important analysis, anything where quality is the priority. Slower and more expensive via API.

**Grok-4 Fast / grok-code-fast-1:** optimized for speed and cost. Use for high-volume tasks, quick questions, coding tasks where the problem is well-specified. Quality is slightly lower than the flagship; for most everyday tasks the difference is marginal.

**The model selection principle:** use the fastest model that is reliably capable for your task. Defaulting to the most powerful model for every task wastes latency and (via API) cost. Defaulting to the fastest model for complex tasks wastes quality. Match model to task.

---

**Personality controls**

Grok offers limited tone adjustment in settings — the range typically moves between more formal and more casual/direct. The key thing to understand: even at its most formal setting, Grok is more direct than most other AI tools. The personality controls adjust the degree, not the character.

**When to adjust:** use the more formal setting for professional drafting or when you need output that won't require significant tone cleanup. Use the default or casual setting when you want Grok's characteristic directness. Don't fight the default — Grok's personality is a feature; if you consistently want something more neutral, consider whether another tool is better suited for that task.

---

**The mode decision framework**

Before every non-trivial Grok query, apply this sequence mentally (it takes two seconds once internalized):

1. **Does this require current information?** → Yes: DeepSearch. No: continue.
2. **Does this require complex multi-step reasoning?** → Yes: Think mode. Very hard: Big Brain. No: continue.
3. **Is current information AND careful reasoning both needed?** → Yes: DeepSearch + Think (SuperGrok).
4. **None of the above:** → Standard mode.

Default to Standard. Switch deliberately. The overhead of Think mode and DeepSearch is real — latency, and for API users, cost. Apply them when they earn their keep.

---

**The mindset:**

Mode selection is the meta-skill that unlocks Grok's architecture. The five layers described in Lesson 1 — base model, reasoning engine, web retrieval, social intelligence, tool execution — are each activated by specific modes. Using Standard mode for everything is like having a car with four gears and always driving in first. The car will get you there, but much more slowly than if you shifted. Learn the modes; develop the habit of choosing deliberately.

---

## 🎙️ Audio Script

*"Grok has five operational modes — each activating different layers of the five-layer architecture from Lesson 1. Most users leave everything on Standard. That means most of Grok's capability sits unused.*

*Standard mode: the base model responds directly. Fast, low-latency, suitable for most questions. What it doesn't do: search the web, access X, apply extended thinking.*

*Think mode: activates the reasoning engine. The model works through the problem in an intermediate reasoning step before producing a response. When to use: complex problems with multiple factors, decisions with trade-offs, math and logic, step-by-step analysis. What it doesn't do: Think mode doesn't search or access X. It reasons more carefully about what it already knows.*

*DeepSearch: activates live web retrieval and X social data. Grok searches the open web and X, retrieves current content, produces a cited response. When to use: questions requiring current information, fast-moving topics, research where training data is insufficient. What it doesn't do: DeepSearch is not more thorough on topics where training data is comprehensive.*

*Big Brain: maximum reasoning effort. Available on SuperGrok. Use for the hardest problems that Think mode hasn't resolved. Much higher latency. Does not search or access X.*

*DeepSearch plus Think combined: live retrieval and extended reasoning together. The highest-effort mode for research questions that are both time-sensitive and analytically complex.*

*The mode decision framework: two seconds before any non-trivial query. Does this require current information? DeepSearch. Complex multi-step reasoning? Think or Big Brain. Both? DeepSearch plus Think. None of the above? Standard.*

*On the X app, additional controls appear: timeline reference, post analysis, and targeted X search. These are where the social intelligence layer is most directly accessible.*

*Mode selection is the meta-skill that unlocks Grok's architecture. Develop the habit of choosing deliberately. Standard mode for everything is driving in first gear."*

---

## 🖥️ Visual Guide

**Screen 1:** The five modes mapped to the five architecture layers — Standard (Layer 1), Think (Layer 2), DeepSearch (Layers 3+4), Big Brain (Layer 2 max), Combined (Layers 2+3+4).

**Screen 2:** The mode decision framework — the four-question sequence as a decision tree.

**Screen 3:** X integration controls — timeline reference, post analysis, X search — shown in context within the X app.

**Screen 4:** Model selection — flagship vs fast models, the match-model-to-task principle.

**Screen 5:** Think mode vs Standard on the same complex question — what the reasoning step adds.

**Screen 6:** Personality controls — what they adjust (degree) vs what they don't (character).

**Screen 7:** *"Standard mode for everything is driving in first gear."* Pause. *"Learn the modes. Choose deliberately."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Mode Mapping:** Take the same question and run it through Standard mode and Think mode. Compare: does the reasoning step produce meaningfully different output? What did Think mode surface that Standard missed?

**Part 2 — DeepSearch Test:** Take a question about something from the last week that you know has current developments. Run it in Standard mode, then DeepSearch. What did DeepSearch add that Standard couldn't?

**Part 3 — X Integration (if on X app):** Find a post or thread on X about a current topic you care about. Ask Grok to analyze it directly using the post analysis control. How does having the actual post in context change the response?

**Part 4 — Model Switch:** Run a complex reasoning question through Grok-4 and Grok-4 Fast. For this specific question, was the quality difference worth the latency difference? That comparison calibrates your model selection instincts.

**Part 5 — The Decision Moment:** After this lesson, name your default mode choice for each of your three most common Grok task types. Write them down. That's the start of your personal mode decision habit.

---

## ✅ Quiz

**Question 1:** What does Think mode activate in Grok's architecture, and what does it specifically NOT do?

- A) Think mode activates live X search — it gives Grok access to current social discourse; it does not improve reasoning quality compared to Standard mode
- B) Think mode activates the reasoning engine (Layer 2), allowing the model to work through problems in an intermediate step before responding — it does NOT search the web or access X; it reasons more carefully about what it already knows ✅
- C) Think mode activates both the reasoning engine and DeepSearch simultaneously — it is a combined mode that includes web retrieval
- D) Think mode activates a faster processing pipeline — it produces responses more quickly by skipping the language generation overhead

**Question 2:** When should you use DeepSearch instead of Standard mode?

- A) Always — DeepSearch produces better responses on all question types by grounding answers in current sources
- B) When the question requires current information (recent events, fast-moving topics, competitive intelligence) — for historical facts, well-documented topics, or conceptual questions, Standard mode is faster and equally accurate ✅
- C) Only for questions about X posts and social media — DeepSearch is designed exclusively for social intelligence tasks
- D) When you want longer responses — DeepSearch produces more comprehensive output for all question types regardless of whether current data is needed

**Question 3:** What is the difference between Big Brain mode and Think mode?

- A) Big Brain accesses the web while Think mode does not — they are the same reasoning approach but differ in data access
- B) Big Brain mode extends the reasoning effort to its maximum, available on SuperGrok — Think mode applies extended reasoning at a standard level; both reason without searching; Big Brain is for the hardest problems where Think mode's analysis is insufficient ✅
- C) Big Brain mode produces shorter, more decisive responses while Think mode produces longer, more exploratory ones
- D) Big Brain mode is available on all Grok plans while Think mode requires SuperGrok subscription

**Question 4:** What does the "model selection principle" recommend?

- A) Always use the most powerful model available — maximum capability ensures the highest quality output for all tasks
- B) Use the fastest model that is reliably capable for the task — defaulting to the most powerful model for simple tasks wastes latency and cost; defaulting to the fastest for complex tasks wastes quality; match model to task ✅
- C) Always use the fastest model — latency is always more important than quality for professional use
- D) Use the same model consistently across all tasks — switching models between tasks produces inconsistent output that's harder to evaluate

**Question 5:** How does X integration within the X app differ from DeepSearch on grok.com?

- A) X app integration is less capable — the X app provides only basic Grok functionality compared to grok.com
- B) The X app exposes targeted controls — timeline reference, post analysis, and direct X search — allowing you to specifically target X data; on grok.com, X data is integrated into DeepSearch alongside web content rather than being separately targetable ✅
- C) They are identical — DeepSearch on grok.com and X integration in the X app use exactly the same underlying process
- D) X app integration only works on mobile — desktop access to X does not include the social intelligence controls

**Question 6:** What do the personality controls in Grok's settings actually change?

- A) They change the character of Grok's responses — formal settings produce neutral AI-style responses while casual settings activate the distinctive Grok personality
- B) They adjust the degree of directness within Grok's characteristic personality — even at the most formal setting, Grok is more direct than most other AI tools; the controls adjust degree, not character ✅
- C) They change the model used — formal settings route to more conservative models while casual settings route to the full Grok personality
- D) They control the response length — formal settings produce shorter, more concise responses while casual settings allow longer elaboration

**Question 7:** What is the core mindset this lesson teaches about mode selection?

- A) Use DeepSearch for all questions — real-time grounding always improves accuracy regardless of question type
- B) Mode selection is the meta-skill that unlocks Grok's architecture — each mode activates specific layers; using Standard mode for everything is like driving in first gear with a four-speed car; develop the habit of choosing deliberately with the four-question framework ✅
- C) Standard mode is the best mode for most professional work — the other modes are for niche use cases that rarely arise in practice
- D) Mode selection doesn't matter much — the quality differences between modes are marginal for most questions

---

## 🔑 Key Takeaways

- Grok has five operational modes — most users leave everything on Standard, leaving most capability unused
- Standard: base model only, fast, for general questions — does NOT search or reason beyond training data
- Think mode: activates reasoning engine (Layer 2), intermediate reasoning step, for complex multi-factor problems — does NOT search
- DeepSearch: activates web retrieval (Layer 3) + X social data (Layer 4), cited sources, for questions requiring current information — not more accurate than Standard on well-documented topics
- Big Brain: maximum reasoning effort (Layer 2 max), SuperGrok only, for hardest problems Think mode didn't resolve — does NOT search
- DeepSearch + Think combined: live retrieval plus extended reasoning, for research that's both time-sensitive and analytically complex
- Mode decision framework: current info needed? → DeepSearch. Complex reasoning? → Think/Big Brain. Both? → Combined. Neither? → Standard
- Model selection: fastest model reliably capable for the task — don't default to most powerful or fastest uniformly
- X integration on X app: timeline reference, post analysis, direct X search — more targeted than DeepSearch's web+X integration
- Personality controls: adjust degree of directness, not character — Grok remains more direct than most tools at any setting

---

## ➡️ Next Lesson

**Lesson 3 — Think Mode and Big Brain: Extended Reasoning in Practice**

*"Mode framework learned. Lesson 3 goes deep on Think mode and Big Brain — the specific question types where extended reasoning produces the biggest quality jump, how to frame questions to get the most from the reasoning layer, and the honest cases where Standard mode is better despite the added compute."*
