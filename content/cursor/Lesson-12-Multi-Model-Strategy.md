# MastermindAI — Cursor Mastery
## Module 3 — Lesson 12
### "Multi-Model Selection — Matching the Model to What's Actually at Stake"

---

## 🎯 Goal

By the end of this lesson you'll be able to choose deliberately between Cursor's available models, rather than defaulting to whatever's already selected. The core idea: Lesson 9 taught you that a precise bug report reduces premium request cost after the fact, by needing fewer iterations. Model choice is the same economic lever, applied earlier — before a single request is even sent, not in response to one that went poorly.

---

## 📖 Lesson Text

**A genuinely hard architectural decision — how to restructure a data layer touching a dozen files — gets sent to a fast, lightweight model because it happened to be selected already. The answer comes back quickly, confidently, and misses a real constraint a stronger model would likely have caught. A routine, simple completion gets sent to the most expensive available model, for no particular reason. Neither choice was wrong because of the model itself. Both were wrong because the model wasn't matched to what the task actually needed.**

---

**Why model choice is a real decision, not a default setting**

Cursor offers a choice between different underlying AI models, and they genuinely differ — in reasoning depth, in speed, and in cost against your premium request allowance from Lesson 9. Leaving the selection on whatever's already chosen, regardless of the task in front of you, means the model is never actually matched to the work — sometimes overpaying for simple work, sometimes underpowering something that genuinely needed more reasoning depth.

---

**The real decision rule**

**For genuinely hard, high-stakes decisions** — architecture choices, complex multi-file refactors, anything where getting it wrong is expensive to unwind — a stronger, more capable model is worth its higher cost. This is exactly the kind of task where Lesson 9's diagnosis-first discipline and a more capable model work together: a precise problem statement, handed to a model actually equipped to reason through it.

**For routine, well-understood work** — simple completions, small bounded edits, tasks where the pattern is already clear — a faster, lighter model is not a compromise. Using a heavier model here doesn't produce a better result; it spends more of a limited resource for no real gain.

---

**This connects directly to Lesson 9, not as a separate cost lever**

Lesson 9 established that premium requests are finite, and that precise diagnosis reduces how many iterations a fix requires. Model choice is the same economic principle, positioned earlier in the process: **a precise bug report reduces cost after a request is sent by needing fewer follow-up iterations; the right model choice reduces cost before a request is sent, by matching capability to the task instead of defaulting.** Both are the same underlying discipline — deliberate allocation of a limited resource — applied at two different points in the same workflow.

---

**A genuinely bad pattern to watch for: reaching for the strongest model out of uncertainty**

When a task feels ambiguous, the instinct can be to reach for the most capable available model as a hedge — as if raw capability compensates for an unclear request. It doesn't, reliably. **A stronger model given a vague request still produces an under-specified result**, just a more expensive one to arrive at. The fix for ambiguity is the same as it's been since Lesson 4: clarify the request. Model strength is not a substitute for precision — it's a multiplier on precision that's already there.

---

## 🎙️ Audio Script

*"A genuinely hard architectural decision gets sent to a fast, lightweight model because it happened to be selected already. The answer comes back quickly, confidently, and misses a real constraint a stronger model would likely have caught. A routine completion gets sent to the most expensive model available, for no particular reason. Neither choice was wrong because of the model itself. Both were wrong because the model wasn't matched to what the task actually needed.*

*Cursor's models genuinely differ — reasoning depth, speed, cost against your premium allowance. Leaving the selection on default regardless of the task means it's never actually matched to the work.*

*The real decision rule: for genuinely hard, high-stakes decisions, a stronger model is worth its higher cost — exactly where Lesson 9's diagnosis-first discipline and real reasoning depth work together. For routine, well-understood work, a lighter model isn't a compromise — using something heavier here spends more of a limited resource for no real gain.*

*This connects directly to Lesson 9. A precise bug report reduces cost after a request is sent, needing fewer iterations. The right model choice reduces cost before a request is sent, matching capability to the task instead of defaulting. Both are the same underlying discipline — deliberate allocation of a limited resource — at two different points in the same workflow.*

*A genuinely bad pattern: reaching for the strongest model as a hedge against an ambiguous task. It doesn't reliably help — a stronger model given a vague request still produces an under-specified result, just a more expensive one to arrive at. The fix for ambiguity is still clarifying the request. Model strength isn't a substitute for precision. It's a multiplier on precision that's already there."*

---

## 🖥️ Visual Guide

**Screen 1:** A hard architectural decision sent to the wrong (too-light) model, and a routine completion sent to the wrong (too-heavy) model — both mismatches shown directly.

**Screen 2:** Cursor's available models, differing in reasoning depth, speed, and premium-request cost.

**Screen 3:** The real decision rule — hard/high-stakes tasks toward stronger models, routine/well-understood tasks toward lighter ones.

**Screen 4:** Lesson 9's precision-reduces-iterations principle next to this lesson's model-choice-reduces-cost principle — the same discipline, two points in the workflow.

**Screen 5:** A vague request sent to the strongest available model, still producing an under-specified result — the hedge that doesn't work.

**Screen 6:** "Model strength" and "precision" shown as separate dials, with strength only amplifying precision that already exists.

**Screen 7:** *"Model strength is not a substitute for precision."* Pause. *"It's a multiplier on precision that's already there."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Identify a genuinely hard, high-stakes task** you're facing, and confirm you're using an appropriately capable model for it.

**Part 2 — Identify a routine task** you'd normally send without thinking, and check whether you're using more model than it actually needs.

**Part 3 — Deliberately test the "hedge" pattern**: send a genuinely vague request to your strongest available model, and observe whether the result is actually well-specified, or just confidently under-specified.

**Part 4 — Rewrite that same request precisely**, per Lesson 4's discipline, and resend it — to the same model, or a lighter one if the task's actual difficulty doesn't warrant the strongest option.

**Part 5 — The Decision Moment:** Think about your last week of real Cursor use. Estimate honestly: how often was your model choice actually deliberate, matched to the task, versus just whatever was already selected? That honest estimate is the actual starting point for this lesson's discipline becoming a habit.

---

## ✅ Quiz

**Question 1:** Why does the lesson argue that leaving model selection on whatever's already chosen, regardless of the task, is a real problem rather than a harmless default?

- A) Because Cursor technically requires manual model selection before any request can be submitted
- B) Because models genuinely differ in reasoning depth, speed, and cost against a limited premium request allowance — a task never actually gets matched to appropriate capability this way, sometimes overpaying for simple work and sometimes underpowering something that needed more reasoning depth ✅
- C) Because default model selection is only available on Cursor's free tier
- D) Because this problem only affects tasks that also involve the Agents Window

**Question 2:** According to the lesson's decision rule, what specifically determines whether a stronger, more expensive model is worth using for a given task?

- A) Whether the task is genuinely hard and high-stakes — where getting it wrong is expensive to unwind, like an architecture choice or complex refactor — versus routine, well-understood work where a faster, lighter model produces an equally good result without spending more of a limited resource for no real gain ✅
- B) The total number of files the task involves, regardless of the decision's actual complexity or stakes
- C) Whether the task is being completed through Composer or Agent Mode specifically
- D) The time of day the request is being made, since model availability varies by time

**Question 3:** How does this lesson's model-choice discipline connect directly to Lesson 9, rather than introducing a separate cost consideration?

- A) It doesn't connect; model selection and bug-report precision are unrelated cost factors
- B) This lesson replaces Lesson 9's diagnosis-first principle entirely with a model-selection-only approach
- C) Lesson 9 established that premium requests are finite and that precise diagnosis reduces iteration count after a request is sent; this lesson applies the same underlying discipline — deliberate allocation of a limited resource — earlier in the process, matching model capability to task difficulty before a request is ever sent, rather than reacting to a poorly-matched result afterward ✅
- D) The connection only applies to tasks that also involve the Agents Window or Design Mode

**Question 4:** Why does the lesson describe "reaching for the strongest model out of uncertainty" as "a genuinely bad pattern"?

- A) Because the strongest available model is technically incapable of processing ambiguous requests at all
- B) Because the strongest model is only available to users on a specific paid tier
- C) Because this pattern only occurs when combined with the Agents Window specifically
- D) Because a stronger model given a vague request still produces an under-specified result — raw model capability doesn't reliably compensate for an unclear request, it just makes arriving at that same under-specified result more expensive; the actual fix for ambiguity remains clarifying the request itself, per Lesson 4 ✅

**Question 5:** What does the lesson mean by describing model strength as "a multiplier on precision that's already there," rather than a substitute for it?

- A) That model strength and precision are actually the same thing, measured differently
- B) That a precise, well-specified request benefits meaningfully from a more capable model's greater reasoning depth, while an imprecise request doesn't get meaningfully better just because a stronger model processes it — the model amplifies the quality of what's already been specified, rather than compensating for what wasn't ✅
- C) That model strength should always be maximized regardless of how precise a given request is
- D) That this principle only applies to tasks involving genuinely hard architectural decisions, not routine work

**Question 6:** Why does the lesson recommend testing "the hedge pattern" directly — sending a vague request to the strongest model and observing the result — rather than simply asserting that it doesn't work?

- A) Because directly observing that a stronger model still produces an under-specified result from a vague request makes the lesson's claim concrete and verifiable firsthand, rather than something to take on faith — consistent with this course's broader emphasis on checking claims directly rather than assuming them ✅
- B) Because this test is required before Cursor will allow access to its most capable model
- C) Because this test only produces meaningful results for tasks involving more than five files
- D) Because the hedge pattern only fails when tested using Chat rather than Agent Mode

**Question 7:** What is the core mindset this lesson teaches?

- A) The strongest available model should always be used by default, since it produces objectively better results regardless of task complexity
- B) Model choice has no meaningful impact on either result quality or premium request cost, making deliberate selection unnecessary
- C) Model selection is a real, deliberate decision — matching capability to a task's actual difficulty and stakes, extending the same limited-resource discipline from Lesson 9 to an earlier point in the workflow — and model strength amplifies precision that already exists in a request rather than compensating for its absence ✅
- D) Lighter, faster models should always be preferred regardless of task difficulty, since they conserve premium requests most effectively

---

## 🔑 Key Takeaways

- Model selection is a real decision with quality and cost consequences, not a setting to leave on default regardless of the task
- The decision rule: stronger models for genuinely hard, high-stakes work; lighter models for routine, well-understood tasks where extra capability adds cost without adding value
- This directly extends Lesson 9's premium-request economics — precise diagnosis reduces cost after a request is sent; deliberate model choice reduces cost before one is sent
- Reaching for the strongest model as a hedge against an ambiguous request doesn't work reliably — it produces an equally under-specified result, just a more expensive one
- Model strength is a multiplier on precision that already exists in a request, not a substitute for the precision itself

---

## ➡️ Next Lesson

**Lesson 13 — .cursorrules and Team Conventions**

*"Model choice was a per-request decision. Lesson 13 covers something set once and applied automatically to every request going forward — team conventions encoded in a file, and the specific way that file can quietly drift out of date with a team's actual practices."*
