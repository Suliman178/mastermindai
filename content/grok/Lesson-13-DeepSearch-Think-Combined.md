# MastermindAI — Grok Mastery
## Module 3 — Lesson 13
### "DeepSearch + Think Combined — Research That Requires Both Retrieval and Analysis"

---

## 🎯 Goal

By the end of this lesson you'll have a structured workflow for the combined DeepSearch + Think mode — the highest-effort research approach for questions that are both time-sensitive and analytically complex. The core idea: retrieval and reasoning are different capabilities addressing different gaps. Questions that need both require a deliberate two-phase workflow to get the most from each.

---

## 📖 Lesson Text

**DeepSearch retrieves what's current. Think Mode reasons carefully about what's known. Most questions need one or the other. Some questions genuinely need both — and the combination is not simply DeepSearch + latency. It's a structured workflow where retrieval outputs become reasoning inputs, and the quality of the reasoning depends on the quality of the retrieval.**

---

**The two gaps the combination addresses**

**Gap 1 — Think Mode on stale data:** Think Mode reasons carefully about what's in training data. For topics where the relevant facts have changed since the training cutoff — markets, regulations, technology developments, competitive landscapes — careful reasoning about stale facts produces carefully wrong conclusions. Think Mode without retrieval is only as current as the training data.

**Gap 2 — DeepSearch without analytical depth:** DeepSearch synthesizes current sources into a coherent answer. For analytically complex questions — ones requiring trade-off analysis, multi-factor reasoning, or strategic interpretation of current facts — the synthesis is grounded in current data but may not produce the structured analytical reasoning the question requires. DeepSearch without thinking is current but shallow.

The combination addresses both gaps: current facts from retrieval, careful analysis of those facts from the reasoning layer.

---

**Questions that genuinely need both**

Not every question benefits from the full combination. The combination is warranted when a question is both:

**Time-sensitive:** the relevant facts have changed recently or are changing. The question cannot be answered adequately from training data alone.

**Analytically complex:** the answer requires reasoning through trade-offs, dependencies, or implications of the current facts. It's not enough to know the current state — you need to reason about what it means.

**Examples of questions that need both:**
- "Given the current state of [rapidly evolving technology], what are the strategic implications for companies in [adjacent industry]?" — current state from DeepSearch, strategic analysis from Think
- "How should a company with [specific constraints] respond to the [recent regulatory change]?" — current regulatory facts from DeepSearch, strategic response reasoning from Think
- "Based on the current competitive landscape in [market], what's the most defensible positioning for a new entrant?" — current competitive facts from DeepSearch, positioning analysis from Think

**Examples that DON'T need both:**
- "What is the current state of [fast-moving topic]?" — DeepSearch only, no complex analysis needed
- "Given [these constraints], what's the best approach to [complex decision]?" — Think Mode only if the constraints are current and the facts are known

---

**The structured two-phase workflow**

The combined approach works best as a deliberate two-phase process rather than a single combined-mode query:

**Phase 1 — Targeted retrieval (DeepSearch)**

Run DeepSearch with the retrieval framing from Lesson 4:
- Time window specified
- Source types explicit (web + X, where relevant)
- What constitutes a complete retrieval defined
- Output structured for use as reasoning input

Key framing addition for the combination: tell DeepSearch to structure its output for subsequent analysis.

*"Search current sources for [topic] from [time window]. Structure your findings as: (1) established facts that are well-documented, (2) contested or uncertain developments, (3) key gaps in what's currently known. I'll be using this as input for analytical reasoning — prioritize clarity and structure over narrative synthesis."*

The "prioritize clarity and structure" instruction produces output that's easier to reason from rather than easier to read as a standalone answer.

**Phase 2 — Analytical reasoning (Think Mode)**

Present the DeepSearch output as context to Think Mode. This is the critical handoff: you're not asking Think Mode to search again, you're asking it to reason about what you've already retrieved.

*"Here is what current sources show about [topic]: [DeepSearch output or summary].

Given this current state, reason through [analytical question]. Specifically: [apply framing patterns from Lesson 11 — constraints, steelman, dependencies, failure modes as appropriate].

Use the retrieved information as ground truth for current facts, and apply careful reasoning to the analytical question that the retrieval alone doesn't answer."*

The "use the retrieved information as ground truth" instruction anchors the reasoning in current facts rather than training data for the factual elements.

---

**On SuperGrok: the native combined mode**

SuperGrok's combined DeepSearch + Think mode (when available) performs the two phases in a single query. The workflow described above is the manual version that replicates this behavior on any plan — and the manual version has an advantage: you review the retrieval output before passing it to the reasoning phase. This review catches retrieval errors before they contaminate the analysis.

The manual two-phase approach is recommended even for SuperGrok users because the retrieval review step produces better-grounded analysis than automatically passing retrieval output directly to the reasoning phase.

---

**Structuring the analytical question for the combination**

The Think Mode framing patterns from Lesson 11 apply to the second phase. Which pattern to apply depends on the nature of the analytical question:

**Constraint declaration** for strategic questions where the analysis must operate within specific constraints:
*"Given the current state retrieved above, reason through [strategic question] within these specific constraints: [constraints]. What are the strongest options given both the current landscape and our specific situation?"*

**Dependency chain** for complex decisions where the right answer depends on sequencing:
*"Given the current state retrieved above, what decisions need to be made in what sequence? What does each decision depend on? Start from the most fundamental question."*

**Failure mode analysis** for risk assessment of current plans:
*"Given the current state retrieved above and our plan to [specific action], what are the five most likely failure modes given this specific current context? Include the current-state factors that increase or decrease each risk."*

**Steelman** when the current facts create tension with your existing view:
*"The current state retrieved above [summarize the tension]. Given this, steelman the case for [position I'm skeptical of]. What in the current evidence most strongly supports it?"*

---

**The combination for different professional contexts**

**Market entry analysis:** DeepSearch retrieves current competitive landscape, regulatory environment, recent entrants and their reception. Think Mode reasons through the strategic analysis of what those facts mean for a specific entry decision.

**Investment or acquisition research:** DeepSearch retrieves current company performance indicators, recent developments, market position signals. Think Mode reasons through valuation implications, strategic fit analysis, risk factors.

**Policy or regulatory response:** DeepSearch retrieves the current regulatory development, early implementation signals, stakeholder reactions. Think Mode reasons through implications and response options for a specific organizational context.

**Technology adoption decisions:** DeepSearch retrieves current maturity state, adoption patterns, practitioner reports, known failure modes. Think Mode reasons through adoption timing, implementation approach, and risk-benefit analysis for specific constraints.

---

**The mindset:**

Retrieval and reasoning are two different tools for two different gaps. Questions that need current facts need DeepSearch. Questions that need careful analysis of known facts need Think Mode. Questions that need both require both — not just activating both modes, but structuring the workflow so retrieval outputs become clean reasoning inputs. The quality of the combined output depends on the quality of each phase and the quality of the handoff between them.

---

## 🎙️ Audio Script

*"DeepSearch retrieves what's current. Think Mode reasons carefully about what's known. Most questions need one or the other. Questions that genuinely need both require a structured two-phase workflow — not simply both modes activated.*

*Two gaps the combination addresses. Think Mode on stale data: careful reasoning about training data produces carefully wrong conclusions when facts have changed. DeepSearch without analytical depth: synthesizes current sources into an answer that's current but may not reason through the implications. The combination is current facts plus careful analysis.*

*When both are warranted: time-sensitive — facts have changed recently and training data is insufficient. AND analytically complex — knowing the current state isn't enough; you need to reason about what it means. Both conditions required.*

*Two-phase workflow. Phase 1: targeted retrieval in DeepSearch. Specify the time window, source types, what constitutes complete retrieval. Key addition: ask DeepSearch to structure output as established facts, contested developments, and known gaps — formatted for reasoning input, not standalone reading. Phase 2: analytical reasoning in Think Mode. Present DeepSearch output as context. Tell Think Mode to use it as ground truth for current facts and apply careful reasoning to the analytical question. This anchors the reasoning in what you actually retrieved.*

*Review the retrieval output between phases. This catches errors before they contaminate the analysis — this is the manual two-phase advantage over the automatic combined mode.*

*Apply the Lesson 11 framing patterns in Phase 2: constraint declaration for strategic questions, dependency chain for sequencing decisions, failure mode analysis for risk assessment, steelman when current facts create tension with your existing view.*

*Retrieval and reasoning are two different tools for two different gaps. The quality of the combined output depends on the quality of each phase and the quality of the handoff between them."*

---

## 🖥️ Visual Guide

**Screen 1:** Two gaps — Think Mode on stale data, DeepSearch without analytical depth — and how the combination addresses each.

**Screen 2:** When both are warranted — time-sensitive AND analytically complex — with examples.

**Screen 3:** Two-phase workflow — Phase 1 (DeepSearch with structured retrieval output) → handoff review → Phase 2 (Think Mode with retrieved context).

**Screen 4:** The Phase 1 framing addition — "prioritize clarity and structure over narrative synthesis" — and why it matters for Phase 2.

**Screen 5:** Phase 2 framing patterns — applying Lesson 11 patterns to the analytical question.

**Screen 6:** Four professional contexts — market entry, investment research, regulatory response, technology adoption.

**Screen 7:** *"The quality of the combined output depends on the quality of each phase and the handoff between them."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Identify a Combination Question:** Find a question in your work that is both time-sensitive and analytically complex. Write out why it needs both — what the current facts are that matter, and what the analytical question is that those facts inform.

**Part 2 — Phase 1 Retrieval:** Run the structured DeepSearch with the "prioritize clarity and structure" instruction. Review the output: what did it retrieve? Are the established facts, contested developments, and gaps clearly distinguished?

**Part 3 — Review and Evaluate:** Before moving to Phase 2, evaluate the retrieval. Is there anything in it that seems uncertain or from a single source? Is there a gap in what was retrieved that would affect the analysis?

**Part 4 — Phase 2 Analysis:** Present the retrieval output to Think Mode with the "use this as ground truth for current facts" instruction. Apply one of the Lesson 11 framing patterns. Does the analysis feel grounded in the current facts from Phase 1?

**Part 5 — The Decision Moment:** Compare this two-phase combination output to what you'd have gotten from either DeepSearch alone or Think Mode alone on the same question. What did the combination produce that neither alone would have?

---

## ✅ Quiz

**Question 1:** What are the two conditions that make a question genuinely suited for the DeepSearch + Think combination?

- A) The question is long and complex, requiring both broad coverage and depth
- B) The question is time-sensitive (current facts matter and training data is insufficient) AND analytically complex (knowing the current state isn't enough — the facts need to be reasoned through); both conditions must hold, not just one ✅
- C) The question involves both web sources and X data — the combination is required whenever both streams need to be accessed
- D) The question is strategic (requiring Think Mode) and international (requiring DeepSearch for non-English sources)

**Question 2:** Why is asking DeepSearch to "prioritize clarity and structure over narrative synthesis" valuable in the combination workflow?

- A) This instruction reduces DeepSearch's output length, making it easier to paste into Think Mode
- B) Output structured as established facts, contested developments, and known gaps is easier to reason from — Think Mode's analysis quality depends on the clarity and structure of the retrieval input; narrative synthesis optimized for reading is harder for the reasoning phase to build on precisely ✅
- C) This instruction activates a specialized retrieval mode that produces more accurate results
- D) Clear structure helps Grok remember the retrieval during the Think Mode phase

**Question 3:** What is the critical review step between Phase 1 and Phase 2, and why does it matter?

- A) The review confirms that the word count of Phase 1 is sufficient for Phase 2 to work with
- B) Reviewing the retrieval output before presenting it to Think Mode catches errors before they contaminate the analysis — a retrieval error that passes unreviewed becomes a factual error in the reasoning; the manual two-phase approach gives this review opportunity that automatic combined-mode does not ✅
- C) The review step is when you select which Grok model to use for Phase 2
- D) The critical review is when you decide whether to escalate from Think Mode to Big Brain for Phase 2

**Question 4:** What does "use the retrieved information as ground truth for current facts" accomplish in the Phase 2 prompt?

- A) It instructs Grok to cite the retrieved sources in the analysis — citations are required for the reasoning to be valid
- B) It anchors Think Mode's reasoning in what was actually retrieved rather than training data for the factual elements — without this instruction, Think Mode may reason from training data (potentially stale) rather than the current facts you specifically retrieved; the instruction makes the retrieval authoritative for the factual layer ✅
- C) It activates a verification mode that cross-checks Think Mode's reasoning against the retrieved content
- D) It prevents Think Mode from adding information beyond what was retrieved — the instruction creates a closed reasoning environment

**Question 5:** Which Think Mode framing pattern is most appropriate when current facts from DeepSearch create tension with your existing analytical view?

- A) The dependency chain — tension signals that the decision sequence needs to be restructured
- B) The steelman — presenting current evidence that challenges your view and asking Think Mode to steelman the position you're skeptical of forces engagement with the specific evidence that contradicts your existing analysis, which is where the most valuable recalibration happens ✅
- C) The failure mode request — tension between current facts and existing views signals that your existing plan has failure modes to identify
- D) The constraint declaration — tension is resolved by declaring which constraints take priority

**Question 6:** What is the disadvantage of relying solely on the native combined mode (DeepSearch + Think on SuperGrok) rather than the manual two-phase approach?

- A) The native combined mode is less accurate — it uses different models for retrieval and reasoning than the separate modes
- B) The native combined mode passes retrieval output directly to the reasoning phase without a review step — errors in retrieval contaminate the analysis without the opportunity to catch them; the manual approach includes the retrieval review that produces better-grounded analysis ✅
- C) The native combined mode costs significantly more per query than the manual two-phase approach
- D) The native combined mode is slower than the manual approach — the automatic handoff introduces additional latency

**Question 7:** What is the core mindset this lesson teaches about combining retrieval and reasoning?

- A) Combined mode should replace both DeepSearch and Think Mode for all research — the combination is always superior
- B) Retrieval and reasoning are two different tools for two different gaps — the combination requires structuring the workflow so retrieval outputs become clean reasoning inputs; both phases matter and the handoff between them determines the quality of the combined output ✅
- C) The combination is primarily a cost optimization — combining the modes reduces the total number of queries needed
- D) The combination should always use Big Brain rather than Think Mode — the maximum reasoning tier is required to make use of retrieved information effectively

---

## 🔑 Key Takeaways

- Two gaps the combination addresses: Think Mode on stale data (careful reasoning, wrong facts), DeepSearch without analytical depth (current facts, shallow analysis)
- Both conditions required: time-sensitive (current facts matter) AND analytically complex (facts need to be reasoned through)
- Two-phase workflow: Phase 1 (DeepSearch with structured retrieval output — established facts, contested developments, gaps) → review handoff → Phase 2 (Think Mode with retrieved context as ground truth)
- Key Phase 1 instruction: "prioritize clarity and structure over narrative synthesis" — optimizes output for reasoning input
- Key Phase 2 instruction: "use retrieved information as ground truth for current facts" — anchors reasoning in what was retrieved
- Review between phases catches retrieval errors before they contaminate analysis — manual advantage over automatic combined mode
- Apply Lesson 11 framing patterns in Phase 2: constraint declaration, dependency chain, failure mode, steelman — based on the analytical question type
- Quality of combined output = quality of Phase 1 + quality of Phase 2 + quality of handoff

---

## ➡️ Next Lesson

**Lesson 14 — Grok for Complex Analysis: Structured Analytical Workflows**

*"The core reasoning modes covered. Lesson 14 applies them to a specific high-value professional capability: structured analytical work. The frameworks that produce professional-grade analysis from Grok — competitor analysis, market sizing, strategic assessment — built around the reasoning patterns from this module."*
