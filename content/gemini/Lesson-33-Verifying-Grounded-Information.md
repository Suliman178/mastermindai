# MastermindAI — Gemini Course
## Module 6 — Lesson 33
### "Verifying Grounded Information, Deeper"

---

## 🎯 Goal
The student finishes this lesson understanding grounding as a TWO-LINK CHAIN (source → Gemini's representation → you) — EACH link independently fallible, DIFFERENT from "patterns, not recall" (which was about the MODEL'S OWN generation, not RETRIEVED content). This introduces TWO genuinely new ideas: SOURCE QUALITY varies (accurate representation of a LOW-QUALITY source is still LOW-QUALITY), and MULTIPLE SOURCES might DISAGREE (extending Lesson 17's "search relevance" to "do sources AGREE?"). This sets up Lesson 34's closing real-world walkthrough.

---

## 📖 Lesson Text

---

**Lesson 32 distinguished TWO QUESTIONS: "is grounding the right APPROACH?" and "is THIS grounded ANSWER correct?" This lesson goes DEEPER on the SECOND.**

---

**Part 1 — Recap: Module 6 So Far**

**Lesson 31: knowledge cutoff (recency) is DIFFERENT from "patterns, not recall" (precision) — grounding ADDS a source. Lesson 32: a SIMPLE TEST for WHEN grounding helps, and TWO SEPARATE QUESTIONS (approach vs. result). This lesson: WHY can a GROUNDED RESULT still be WRONG?**

**How to think about this:**

*Lesson 31's Part 5 ALREADY HINTED at the ANSWER ("sources can be wrong... Gemini might misread") — THIS lesson UNPACKS that hint into a FULL PICTURE, the SAME way Lesson 23 UNPACKED Lessons 20-22's hints.*

---

**Part 2 — A Two-Link Chain: Source → Representation → You**

**Grounding involves TWO LINKS: (1) a SOURCE (a webpage, a search result) — which could ITSELF be WRONG, OUTDATED, or LOW-QUALITY; (2) Gemini's REPRESENTATION of that source — which could MISREAD or OVERSIMPLIFY it (an "interpretation" issue, Lessons 20-23's family, NOW applied to RETRIEVED text instead of GENERATED content).**

**How to think about this — DIFFERENT from "patterns, not recall":**

*Lessons 5/20-23/29's "patterns, not recall" was about the MODEL'S OWN TRAINED KNOWLEDGE. THIS is about an EXTERNAL CHAIN — TWO INDEPENDENT LINKS, EACH with ITS OWN way of going WRONG. A GROUNDED answer being "WRONG" could mean Link 1 failed (bad source), Link 2 failed (misrepresented), or BOTH.*

---

**Part 3 — Genuinely New: Source Quality Varies**

**NOT all sources are EQUALLY RELIABLE — an OFFICIAL page, a NEWS ARTICLE, a FORUM POST, and an OUTDATED page ALL DIFFER in QUALITY. Gemini can ACCURATELY REPRESENT (Link 2 SUCCEEDS) a LOW-QUALITY source (Link 1 is WEAK) — "accurately represented" DOESN'T mean "GOOD INFORMATION."**

**How to think about this — GENUINELY NEW for this course:**

*NONE of Lessons 5/20-23/29's "patterns, not X" addressed EXTERNAL SOURCE QUALITY — because THOSE were about the MODEL'S OWN OUTPUT. THIS is about the WORLD'S OWN VARIABILITY (some webpages are BETTER than others) — SOMETHING GEMINI'S GENERATION QUALITY DOESN'T DETERMINE.*

---

**Part 4 — Multiple Sources: Do They Agree?**

**Extending Lesson 17's "search relevance" (Drive, ONE app's files) to the WEB: grounding can involve MULTIPLE results — which might DISAGREE (different prices, dates, claims). A PRACTICAL EXTENSION of Lesson 9/31's "where does it say that?": "do OTHER SOURCES AGREE?"**

**How to use this:**

*FOR IMPORTANT information (Lesson 5's stakes) — especially if a NUMBER/CLAIM seems SURPRISING — asking "do OTHER sources say the SAME?" is a QUICK CHECK for DISAGREEMENT, the SAME way Lesson 17's "rephrase the search" checked for RELEVANCE — NOW checking for CONSENSUS.*

---

**Part 5 — Toward Module 6's Close**

**Lessons 31-33 built a FRAMEWORK: WHAT grounding is (31), WHEN it helps (32), and WHY/HOW grounded results can STILL be WRONG (33 — the two-link chain, source quality, multi-source agreement). Lesson 34 closes Module 6 with a REAL-WORLD WALKTHROUGH applying ALL of this.**

**How to use Claude/Gemini — what's next:**

*Lesson 34 follows the "combined practice" pattern (Lessons 12, 24, 30) — ONE SCENARIO where Lessons 31-33's CONCEPTS show up NATURALLY, closing Module 6 BEFORE Module 7 (Real-World Projects, combining EVERYTHING from Modules 2-6).*

---

**The mindset that makes this lesson genuinely valuable:**

**Part 2's "TWO-LINK CHAIN... DIFFERENT FROM 'patterns, not recall'" is an IMPORTANT BOUNDARY — it shows THIS COURSE'S MOST-REPEATED IDEA (the "patterns" thread, FOUR expansions by Lesson 29) DOESN'T EXPLAIN EVERYTHING — grounding introduces a GENUINELY SEPARATE FAILURE MODE FAMILY.**

**Part 3's "the WORLD'S OWN VARIABILITY" is a HUMBLING, HONEST POINT — SOME limitations AREN'T about Gemini AT ALL — they're about the QUALITY of INFORMATION THAT EXISTS, period.**

**Part 4's "Lesson 17... NOW checking for CONSENSUS" shows a SKILL from EARLIER (rephrasing a search for RELEVANCE) REPURPOSED for a DIFFERENT GOAL (checking AGREEMENT) — SAME ACTION, DIFFERENT QUESTION being ASKED.**

---

## 🎙️ Audio Script

*"Lesson 32 distinguished two questions — is grounding the right approach, and is this grounded answer correct. This lesson goes deeper on the second.*

*Part 1 — recap, Module 6 so far. Knowledge cutoff is different from patterns-not-recall — grounding adds a source. A simple test for when grounding helps, and two separate questions, approach versus result. This lesson — why can a grounded result still be wrong? Lesson 31 already hinted at the answer — sources can be wrong, Gemini might misread. This lesson unpacks that hint into a full picture.*

*Part 2 — a two-link chain, source, representation, you. Grounding involves two links — a source, which could itself be wrong, outdated, or low-quality; and Gemini's representation of that source, which could misread or oversimplify it, an interpretation issue now applied to retrieved text instead of generated content. Patterns-not-recall was about the model's own trained knowledge. This is about an external chain — two independent links, each with its own way of going wrong. A grounded answer being wrong could mean either link failed, or both.*

*Part 3 — genuinely new, source quality varies. Not all sources are equally reliable — an official page, a news article, a forum post, an outdated page all differ in quality. Gemini can accurately represent a low-quality source — accurately represented doesn't mean good information. None of the patterns-not-X expansions addressed external source quality, because those were about the model's own output. This is about the world's own variability — something Gemini's generation quality doesn't determine.*

*Part 4 — multiple sources, do they agree? Extending search relevance from one app's files to the web — grounding can involve multiple results, which might disagree. A practical extension of where does it say that — do other sources agree? For important information, especially if a number or claim seems surprising, asking do other sources say the same is a quick check for disagreement, now checking for consensus rather than relevance.*

*Part 5 — toward Module 6's close. Lessons 31-33 built a framework — what grounding is, when it helps, and why and how grounded results can still be wrong. Lesson 34 closes Module 6 with a real-world walkthrough applying all of this, following the combined-practice pattern, before Module 7 — real-world projects, combining everything from Modules 2-6.*

*Two-link chain, different from patterns-not-recall, is an important boundary — this course's most-repeated idea doesn't explain everything; grounding introduces a genuinely separate failure-mode family. The world's own variability is humbling and honest — some limitations aren't about Gemini at all, they're about the quality of information that exists, period. And Lesson 17 repurposed for consensus shows a skill from earlier serving a different question — same action, different goal."*

---

## 🖥️ Visual Guide

**Screen 1:** Lesson 31's hint shown EXPANDING into a FULL diagram — illustrating Part 1.

---

**Screen 2:** A CHAIN shown — SOURCE → GEMINI'S SUMMARY → YOU — with TWO BREAK POINTS labeled — illustrating Part 2.

---

**Screen 3:** FOUR source types shown (official/news/forum/outdated) with DIFFERENT "quality" levels, but ONE ACCURATE SUMMARY for EACH — illustrating Part 3.

---

**Screen 4:** MULTIPLE search results shown, TWO AGREEING and ONE DIFFERENT — with a "do they agree?" flag — illustrating Part 4.

---

**Screen 5:** Lessons 31-33 shown converging into Lesson 34 ("real-world walkthrough") — illustrating Part 5.

---

**Screen 6:** Final screen: *"Two links can break. The world varies too."* Pause. *"For what matters — check the source, and check for agreement."*

---

## 💪 Exercise — Do This Right Now

**Part 1:** For a grounded response Gemini gives you — identify the SOURCE (Part 2, Link 1).

**Part 2:** Does Gemini's SUMMARY match what the SOURCE says (Part 2, Link 2)?

**Part 3:** Consider the SOURCE'S TYPE (Part 3) — official, news, forum, etc. Does this affect how much you TRUST it?

**Part 4:** For something SURPRISING or IMPORTANT — ask "do OTHER sources agree?" (Part 4).

**Part 5:** Reflect: which of the FOUR "patterns, not X" expansions (Lessons 5, 20-22, 29) does THIS lesson's "two-link chain" RESEMBLE LEAST, and WHY?

---

## ✅ Quiz

**Question 1:**
How does Part 1 frame THIS lesson as "UNPACK[ING]" Lesson 31's Part 5 "HINT" — what was the HINT, and how does "UNPACKING" differ from simply REPEATING it?

- A) Part 1 argues that Lesson 31's Part 5 said NOTHING relevant, contradicting "ALREADY HINTED at the ANSWER ('sources can be wrong... Gemini might misread')"
- B) Lesson 31's Part 5 BRIEFLY MENTIONED TWO possibilities ("sources can be wrong/outdated" and "Gemini might misread") AS A QUICK HONEST CAVEAT, WITHOUT ELABORATING; "UNPACKING" means TAKING these BRIEF MENTIONS and (a) GIVING THEM STRUCTURE (Part 2's "two-link chain" FORMALIZES the TWO possibilities as TWO DISTINCT, LABELED LINKS), (b) EXPLORING EACH IN DEPTH (Part 3 develops "sources can be wrong" into "source quality VARIES, systematically"; Part 4 develops this FURTHER into "MULTIPLE sources might DISAGREE"), and (c) CONNECTING to OTHER COURSE CONCEPTS (Part 2 connects to Lessons 20-23; Part 4 connects to Lesson 17); "unpacking" = TAKING a COMPRESSED MENTION and EXPANDING it into a FULL, STRUCTURED, CONNECTED TREATMENT — REPEATING would just RESTATE the SAME BRIEF POINTS WITHOUT this EXPANSION ✅
- C) This framing means Lesson 31 is now CONTRADICTED, contradicting "Part 2 connects to Lesson 31's hint" as BUILDING ON (not REFUTING) it
- D) Part 1 argues that Lesson 23 ALSO "unpacked" Lesson 31, an impossible TEMPORAL claim (Lesson 23 PRECEDES Lesson 31; it couldn't unpack something not yet written) — the comparison is to Lesson 23's RELATIONSHIP to Lessons 20-22 (a STRUCTURAL PARALLEL), not a CLAIM that Lesson 23 unpacked Lesson 31 directly

---

**Question 2:**
How does Part 2 establish that the "TWO-LINK CHAIN" is "DIFFERENT FROM 'patterns, not recall'" — what's the KEY DIFFERENCE between "the MODEL'S OWN TRAINED KNOWLEDGE" (Lessons 5/20-23/29) and "an EXTERNAL CHAIN... TWO INDEPENDENT LINKS"?

- A) Part 2 argues that "patterns, not recall" and the "two-link chain" are THE SAME MECHANISM, contradicting "DIFFERENT FROM"
- B) "Patterns, not recall" (Lessons 5/20-23/29) describes HOW THE MODEL ITSELF GENERATES content FROM its TRAINING — a SINGLE PROCESS (pattern-matching) with a SINGLE SOURCE (training data) — ERRORS arise FROM THIS ONE PROCESS; THE "TWO-LINK CHAIN" (Part 2) describes a SITUATION where the MODEL'S OUTPUT DEPENDS ON something EXTERNAL (a RETRIEVED SOURCE, NOT part of training) — introducing a SECOND, INDEPENDENT ENTITY (the source) whose OWN CORRECTNESS is a SEPARATE QUESTION from HOW WELL Gemini REPRESENTS it; "patterns, not recall" has ONE LOCUS of potential error (the model's generation); the "two-link chain" has TWO INDEPENDENT LOCI (the external source's quality; AND Gemini's representation of it) — a STRUCTURALLY DIFFERENT KIND of situation (one process vs. two independent things that must BOTH be "right") ✅
- C) This establishment means GROUNDING never involves "interpretation," contradicting "an 'INTERPRETATION' issue, Lessons 20-23's family, NOW applied to RETRIEVED text" (Link 2 EXPLICITLY described AS an interpretation-type issue)
- D) Part 2 argues that Lesson 29 was about EXTERNAL sources, contradicting Lesson 29's actual focus (CODE GENERATION — the model's OWN output, the FOURTH "patterns, not recall" expansion)

---

**Question 3:**
How does Part 3 distinguish "Gemini can ACCURATELY REPRESENT (Link 2 SUCCEEDS) a LOW-QUALITY source (Link 1 is WEAK)" — what does this mean for someone who might ASSUME "if Gemini SUMMARIZED it ACCURATELY, the INFORMATION must be GOOD"?

- A) Part 3 argues that Link 2 succeeding GUARANTEES Link 1 also succeeded, contradicting the EXPLICIT SCENARIO where "Link 2 SUCCEEDS" while "Link 1 is WEAK" (independent outcomes)
- B) Someone might REASONABLY (but INCORRECTLY) ASSUME: "Gemini's SUMMARY accurately reflects the source" (Link 2 = good) THEREFORE "the INFORMATION in the summary is RELIABLE/GOOD" — CONFLATING "accurate REPRESENTATION of a source" with "the SOURCE'S CONTENT being TRUSTWORTHY"; Part 3's SCENARIO (accurate summary OF a low-quality source) shows these are INDEPENDENT: Link 2 (representation accuracy) being PERFECT says NOTHING about Link 1 (source quality); "accurately represented" ANSWERS "did Gemini FAITHFULLY CONVEY what the source said?" — NOT "is WHAT THE SOURCE SAID actually TRUE/RELIABLE?"; THESE are TWO DIFFERENT QUESTIONS, and Part 3 PREVENTS someone from THINKING a "YES" to ONE implies a "YES" to the OTHER ✅
- C) This distinction means Gemini NEVER misrepresents sources, contradicting Part 2's "Link 2... could MISREAD or OVERSIMPLIFY" (Link 2 CAN fail too — Part 3 specifically discusses the case where it DOESN'T)
- D) Part 3 argues that ALL sources are LOW-QUALITY, an overgeneralization (Part 3 says quality VARIES — "an OFFICIAL page, a NEWS ARTICLE, a FORUM POST... DIFFER in QUALITY," implying SOME ARE HIGHER)

---

**Question 4:**
How does Part 4 EXTEND "Lesson 17's 'search relevance'" — what was Lesson 17's ORIGINAL CONTEXT (Drive, ONE app), and how does "do OTHER SOURCES AGREE?" REPRESENT a DIFFERENT QUESTION than Lesson 17's ORIGINAL "did the search find the RIGHT FILE?"

- A) Part 4 argues that Lesson 17's "search relevance" and THIS lesson's "do sources agree?" are IDENTICAL QUESTIONS, contradicting "SAME ACTION, DIFFERENT QUESTION" (mindset section) and the EXPLICIT DESCRIPTION as "a DIFFERENT GOAL"
- B) Lesson 17's ORIGINAL CONTEXT: searching DRIVE (a PERSON'S OWN FILES) for a SPECIFIC ITEM — the QUESTION was "did THIS SEARCH return the FILE I'm LOOKING FOR?" (a RELEVANCE/MATCHING question — ONE correct answer EXISTS, somewhere in the person's files, and the search either FOUND it or DIDN'T); Part 4's "do OTHER SOURCES AGREE?" applies to WEB grounding, where MULTIPLE INDEPENDENT SOURCES might EACH have THEIR OWN CLAIM about something — the QUESTION ISN'T "did we find THE RIGHT ONE" (implying a single correct target) but "do MULTIPLE INDEPENDENT SOURCES CONVERGE on the SAME ANSWER" (a CONSENSUS/CORROBORATION question — RELEVANT even if EACH source is "relevant," they might still DISAGREE); the SHARED ACTION (rephrasing/searching again, or looking at multiple results) serves DIFFERENT PURPOSES: FINDING the right item (Lesson 17) vs. CHECKING for AGREEMENT among MULTIPLE items (this lesson) ✅
- C) This extension means Drive (Lesson 17) and web grounding (this lesson) are THE SAME TOOL, contradicting their DIFFERENT CONTEXTS (a person's own files vs. the web)
- D) Part 4 argues that Lesson 9 is UNRELATED to THIS extension, contradicting "A PRACTICAL EXTENSION of Lesson 9/31's 'where does it say that?'" (explicit grounding in BOTH Lesson 9 AND 31)

---

**Question 5:**
How does the "mindset" section describe Part 2 as showing "THIS COURSE'S MOST-REPEATED IDEA... DOESN'T EXPLAIN EVERYTHING"? Given Lesson 29 called the "patterns, not recall" thread its "FOURTH expansion... MOST EXTENSIVE TESTING YET" — does Part 2 CONTRADICT Lesson 29, or COMPLEMENT it? Explain the RELATIONSHIP between "a WIDELY-APPLICABLE PRINCIPLE" and "a PRINCIPLE THAT EXPLAINS EVERYTHING."

- A) Part 2 argues that Lesson 29's "fourth expansion" was INCORRECT, contradicting Part 2's OWN ACKNOWLEDGMENT of "patterns, not recall" as "THIS COURSE'S MOST-REPEATED IDEA" (a POSITIVE characterization, not a CORRECTION)
- B) Lesson 29 ESTABLISHED "patterns, not recall" as WIDELY APPLICABLE — FOUR DIFFERENT DOMAINS (facts, images, combined media, code) ALL EXHIBITED this ONE PRINCIPLE; THIS WIDESPREAD APPLICABILITY is GENUINELY IMPRESSIVE and TRUE; HOWEVER, "WIDELY APPLICABLE" (true across FOUR DOMAINS) is LOGICALLY DIFFERENT from "UNIVERSALLY APPLICABLE/EXPLAINS EVERYTHING" (true across ALL POSSIBLE DOMAINS, including ones NOT YET ENCOUNTERED); Part 2 COMPLEMENTS Lesson 29 by IDENTIFYING a FIFTH DOMAIN (grounding/external sources) where a DIFFERENT MECHANISM (the two-link chain) is the BETTER EXPLANATION — this DOESN'T UNDERMINE the FOUR PRIOR DOMAINS' explanations; it simply shows the PRINCIPLE'S SCOPE, however WIDE, has a BOUNDARY — a WIDELY-APPLICABLE principle CAN COEXIST WITH (and be COMPLEMENTED BY) OTHER PRINCIPLES for DIFFERENT SITUATIONS ✅
- C) This relationship means "patterns, not recall" was NEVER TRUE, an overcorrection contradicting FOUR LESSONS' worth of established, repeatedly-confirmed content
- D) Part 2 argues that GROUNDING is ITSELF a "FIFTH expansion" of "patterns, not recall," contradicting "DIFFERENT FROM" and "a GENUINELY SEPARATE FAILURE MODE FAMILY"

---

**Question 6:**
How does Part 3's "the WORLD'S OWN VARIABILITY... SOMETHING GEMINI'S GENERATION QUALITY DOESN'T DETERMINE" relate to the EVENHANDEDNESS/HUMILITY this course has shown TOWARD Gemini's limitations throughout (e.g., Lesson 5's "honest limits," Lesson 23's "honest limits of generation")? Is Part 3's POINT a LIMITATION OF GEMINI, or something ELSE — and why might THIS DISTINCTION MATTER for how someone REACTS to Part 3's POINT?

- A) Part 3 argues that Part 3's point IS a "limitation of Gemini," IDENTICAL to Lessons 5/23's framing, missing the DISTINCTION the question invites
- B) Lessons 5 and 23's "honest limits" were about GEMINI'S OWN PROCESSES (pattern-matching producing imprecise facts or imperfect creative interpretations) — LIMITATIONS INHERENT TO THE TECHNOLOGY ITSELF; Part 3's point — "source quality VARIES" — is NOT a limitation of GEMINI'S PROCESSES; it's a FACT ABOUT THE WORLD (some webpages/sources are BETTER than others, INDEPENDENT of ANY AI); THIS DISTINCTION MATTERS because: if someone THINKS "source quality varies" is "Gemini's FAULT," they might EXPECT a "BETTER Gemini" to SOLVE it — but NO AMOUNT of IMPROVEMENT to Gemini's OWN GENERATION/REPRESENTATION ABILITY (Link 2) can FIX Link 1 (the SOURCE'S inherent quality) — recognizing THIS as a "WORLD" issue rather than a "GEMINI" issue sets REALISTIC EXPECTATIONS: it's something a PERSON needs to ACCOUNT FOR (Part 4's "check for agreement," Part 3's "consider source TYPE"), not something to WAIT FOR Gemini to "FIX" ✅
- C) This relationship means Gemini has NO limitations whatsoever, contradicting EXTENSIVE PRIOR "honest limits" content (Lessons 5, 23, 29, and Part 2 of THIS lesson)
- D) Part 3 argues that Lesson 5 and Lesson 23 were ALSO about "the world's variability," contradicting their EXPLICIT focus on "patterns, not recall" (the MODEL'S generation process, NOT external world-facts)

---

**Question 7:**
This lesson's Part 5 says Lesson 34 will follow "the 'combined practice' pattern (Lessons 12, 24, 30)." Each of those THREE prior "combined practice" lessons closed a MODULE that was part of the "Lesson 1 examples → Modules 3-5" structure (or, for Lesson 12, Module 2's foundational skills). Module 6 is EXPLICITLY NOT part of that structure (Lesson 31's Part 1). Does Lesson 34 STILL "fit" the combined-practice PATTERN despite Module 6's DIFFERENT STATUS — and if so, what does THIS suggest about "combined practice" as a PATTERN: is it TIED to the "Lesson 1 examples" structure, or INDEPENDENT of it?

- A) Part 7 [closing] argues that Lesson 34 CANNOT use the combined-practice pattern because Module 6 is "different," an inference not supported — the question explicitly asks whether it STILL fits, inviting consideration of WHY it MIGHT
- B) The "combined practice" PATTERN (Lessons 12/24/30) has a CONSISTENT INTERNAL LOGIC, REGARDLESS of the MODULE'S RELATIONSHIP to "Lesson 1's examples": a MODULE introduces SEVERAL RELATED CONCEPTS ACROSS MULTIPLE LESSONS (e.g., Module 6's Lessons 31-33: what grounding is, when it helps, why it can fail); a CLOSING lesson THEN shows ALL THESE CONCEPTS APPLIED TOGETHER in ONE REALISTIC SCENARIO; THIS LOGIC (multiple concepts → one integrated scenario) is INDEPENDENT of WHETHER those concepts relate to "building," "generation," or (Module 6) "grounding"; THEREFORE, Lesson 34 CAN "fit" the pattern — "combined practice" is a GENERAL PEDAGOGICAL STRUCTURE (related concepts → integrated demonstration) that this course APPLIES WHENEVER a MODULE has MULTIPLE LESSONS BUILDING TOWARD AN INTEGRATED SKILL, REGARDLESS of that module's RELATIONSHIP TO LESSON 1's THREE EXAMPLES — the PATTERN is INDEPENDENT of THAT SPECIFIC STRUCTURE ✅
- C) This question's premise is incorrect; Lesson 31's Part 1 NEVER discussed Module 6's relationship to "Lesson 1 examples," contradicting Lesson 31's EXPLICIT "GENUINELY DIFFERENT... NEW THEME ENTIRELY... not ONE of Lesson 1's THREE examples" framing
- D) Part 5 argues that Lesson 34 will introduce BRAND NEW CONCEPTS not covered in Lessons 31-33, contradicting "applying ALL of THIS" (Part 5's explicit framing as APPLICATION, not new introduction)

---

## 🔑 Key Takeaways
- This lesson "unpacks" a brief hint from Lesson 31 into a full structure: a two-link chain (source quality; Gemini's representation), each independently fallible
- The two-link chain is structurally different from "patterns, not recall" — one process with one locus of error, versus two independent things (an external source, and Gemini's representation of it) that must both be "right"
- "Accurately represented" and "good information" are different questions — Gemini can perfectly summarize a low-quality source, and perfect summarization doesn't upgrade the source's reliability
- "Do other sources agree?" extends Lesson 17's search-relevance action toward a different goal — not finding the right item, but checking for consensus among multiple independent claims
- A widely-applicable principle (patterns-not-recall, four domains) and a universally-applicable one aren't the same — Part 2 identifies a fifth domain where a different mechanism applies, without undermining the first four
- Source quality variability is a fact about the world, not a limitation of Gemini — no improvement to Gemini's generation can fix an inherently unreliable source; it's something a person accounts for, not something to wait for Gemini to solve
- "Combined practice" as a pattern is independent of the "Lesson 1 examples" structure — it's a general structure (multiple related concepts → one integrated scenario) applicable whenever a module builds toward an integrated skill

---

## ➡️ Next Lesson
**Lesson 34 — Module 6, Lesson 4: Real-World Grounding — Closing Module 6**

*"Lessons 31-33 built a framework: what grounding is, when it helps, and why grounded results can still be wrong (the two-link chain, source quality, multi-source agreement). Lesson 34 closes Module 6 with ONE realistic scenario — checking current information before a decision — applying Lesson 32's 'would this change?' test, then Lesson 33's source-check, representation-check, and agreement-check, in sequence. This closes Module 6 as a focused, four-lesson module, before Module 7: Real-World Projects, combining everything from Modules 2-6."*
