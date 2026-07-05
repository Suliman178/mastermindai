# MastermindAI — Cursor Mastery
## Module 2 — Lesson 9
### "Debugging Without Burning Premium Requests"

---

## 🎯 Goal

By the end of this lesson you'll understand why a vague bug report costs more than an annoying back-and-forth — it costs real, limited premium requests, and a poorly diagnosed problem can burn through weeks of allowance in a single afternoon. The core idea: Cursor's premium requests are a real, finite resource. The single biggest lever for using them efficiently isn't using Agent Mode less. It's diagnosing more precisely before reaching for it at all.

---

## 📖 Lesson Text

**A vague bug report sent to Agent Mode — "the checkout page is broken" — doesn't get fixed in one pass. It gets fixed after four or five autonomous iterations, each one a guess refined by the last, each one consuming another premium request. A precise report — the exact page, the exact input, the exact wrong behavior — often gets fixed in one.**

---

**The real cost structure**

Cursor's Pro plan includes a limited monthly pool of premium model requests — a real, finite resource, not an abstraction. Heavy Agent Mode use can burn through weeks of that allowance in days if requests are consistently vague enough to require multiple iterations to converge on a real fix. This isn't a hypothetical concern — it's the single most common way builders discover their premium allowance is gone sooner than expected.

---

**Why vague bug reports specifically cost more**

Agent Mode's autonomy means it iterates when a fix doesn't immediately work — try something, check the result, adjust, try again. Each of those cycles is a request. A vague starting point — "it's broken" without specifics — gives the agent nothing precise to diagnose from, so it has to spend early iterations just narrowing down what's actually wrong, before it can spend any effort on an actual fix.

**A precise report skips that narrowing phase entirely.** It hands over the diagnosis already done, leaving Agent Mode to focus its iterations on the fix itself, not on rediscovering what you already know.

---

**What a precise bug report actually contains**

The same discipline that's mattered in every AI tool this catalog has covered, now with a direct, calculable cost attached:

**The exact location.** Which file, which function — using Lesson 4's @ mentions to point directly, not describing it in words Cursor has to search for.

**The exact input.** What specifically triggers the problem — not "sometimes it breaks," but the specific action or data that reproduces it.

**The exact wrong behavior.** What actually happens, compared to what should happen — not "it's broken," the specific, observable difference.

**What's already been ruled out**, if anything — preventing Agent Mode from spending an iteration rediscovering something you've already checked.

---

**Reaching for Chat before Agent Mode**

Lesson 2's decision rule already said this, and it's worth restating here with the cost dimension made explicit: when you don't yet understand *why* something is broken, using Chat to investigate first — free of the iterative cost Agent Mode's autonomous cycles carry — is often the cheaper path to a precise bug report, which then makes the eventual Agent Mode fix converge faster once you do reach for it.

---

**The real tradeoff, stated honestly**

A precise bug report takes more of your own time upfront to write. A vague one is faster to type and slower — and more expensive — to actually resolve. This isn't a claim that precision is free; it's a claim that the cost moves from your time to your premium request allowance, and that's usually the wrong trade, since your time doesn't run out on a monthly cycle.

---

## 🎙️ Audio Script

*"A vague bug report sent to Agent Mode — the checkout page is broken — doesn't get fixed in one pass. It gets fixed after four or five iterations, each one a guess refined by the last, each one a premium request. A precise report — the exact page, the exact input, the exact wrong behavior — often gets fixed in one.*

*Cursor's Pro plan includes a limited monthly pool of premium requests — real and finite. Heavy Agent Mode use can burn through weeks of that allowance in days if requests are consistently vague enough to need multiple iterations to converge.*

*Agent Mode's autonomy means it iterates when a fix doesn't immediately work. Each cycle is a request. A vague starting point gives it nothing precise to diagnose from, so early iterations get spent just narrowing down what's wrong, before any effort goes to the actual fix. A precise report skips that narrowing phase entirely.*

*What a precise report contains: the exact location, using @ mentions to point directly. The exact input that triggers the problem. The exact wrong behavior, compared to what should happen. And what's already been ruled out, so Agent Mode doesn't spend a cycle rediscovering something you already checked.*

*Lesson 2's decision rule already said this, worth restating with the cost made explicit: when you don't understand why something's broken, using Chat to investigate first — free of Agent Mode's iterative cost — is often the cheaper path to a precise report, which makes the eventual fix converge faster once you do reach for Agent Mode.*

*The real tradeoff, stated honestly: precision takes more of your own time upfront. Vague is faster to type and slower, and more expensive, to actually resolve. The cost moves from your time to your premium request allowance — and that's usually the wrong trade, since your time doesn't run out on a monthly cycle."*

---

## 🖥️ Visual Guide

**Screen 1:** A vague bug report next to a precise one, with the resulting iteration count for each shown directly.

**Screen 2:** A monthly premium request pool, visibly draining faster under vague-report usage than precise-report usage.

**Screen 3:** Agent Mode's iteration cycle — try, check, adjust, try again — with each cycle labeled as a real cost.

**Screen 4:** The four elements of a precise bug report: exact location, exact input, exact wrong behavior, what's already ruled out.

**Screen 5:** Chat used for free investigation before Agent Mode is engaged for the fix — the cheaper path to precision.

**Screen 6:** Time cost versus premium-request cost, shown as two different currencies, with the actual tradeoff named directly.

**Screen 7:** *"The cost moves from your time to your premium request allowance."* Pause. *"That's usually the wrong trade."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Find a real bug** in a real or practice project.

**Part 2 — Write the vague version of the report** you might naturally have sent — brief, general, not yet diagnosed.

**Part 3 — Use Chat to investigate the actual cause**, without touching Agent Mode yet.

**Part 4 — Write the precise version**, including the exact location, input, wrong behavior, and anything you've already ruled out.

**Part 5 — The Decision Moment:** If you'd sent the vague version to Agent Mode, honestly estimate how many iterations it likely would have taken to converge on the actual fix. Compare that to what the precise version would realistically need. That difference is the real cost this lesson is about — not hypothetical, calculable in actual premium requests.

---

## ✅ Quiz

**Question 1:** Why does the lesson describe Cursor's premium request pool as "a real, finite resource, not an abstraction"?

- A) Because premium requests are technically unlimited but processed more slowly once a certain threshold is reached
- B) Because heavy Agent Mode use, especially with vague requests requiring multiple iterations, can genuinely exhaust weeks of a monthly allowance in a matter of days — this is described as the single most common way builders discover their allowance is gone sooner than expected, making it a concrete, measurable constraint rather than a theoretical concern ✅
- C) Because this resource only applies to users on Cursor's free tier
- D) Because premium requests reset automatically every time a new file is opened

**Question 2:** Why does a vague bug report specifically require more Agent Mode iterations than a precise one?

- A) Because Agent Mode's autonomous iteration cycle (try, check, adjust, try again) has to spend its early cycles narrowing down what's actually wrong when given a vague starting point, before any effort can go toward an actual fix — a precise report skips that narrowing phase entirely, handing over the diagnosis already done ✅
- B) Because vague reports are technically rejected by Agent Mode and must be resubmitted in a specific format
- C) Because vague reports are only processed by a slower, non-premium model
- D) Because Agent Mode always requires a minimum of five iterations regardless of report precision

**Question 3:** What four specific elements does the lesson identify as making up a precise bug report?

- A) The programmer's name, the date the bug was discovered, the file's total line count, and the project's version number
- B) The total number of files in the project, the programming language used, the AI model selected, and the time of day the bug occurred
- C) The exact location (using @ mentions), the exact input that triggers the problem, the exact wrong behavior compared to expected behavior, and what's already been ruled out ✅
- D) A screenshot of the error, a video recording of the bug occurring, a written summary, and a priority ranking

**Question 4:** Why does the lesson recommend using Chat to investigate a bug before reaching for Agent Mode, specifically framing this in terms of cost?

- A) Because Chat is technically faster at processing requests than Agent Mode regardless of the task
- B) Because Chat and Agent Mode draw from separate, unrelated premium request pools
- C) Because this recommendation only applies to bugs found in files larger than 500 lines
- D) Because Chat investigation is free of Agent Mode's iterative cost, making it often the cheaper path to arriving at a precise bug report — which then allows the eventual Agent Mode fix to converge faster once genuinely reached for, rather than using Agent Mode's costly iteration cycles to also do the diagnostic work Chat could have done first ✅

**Question 5:** What is "the real tradeoff" the lesson identifies between writing a precise bug report and a vague one?

- A) Precise reports are always factually more accurate than vague ones, regardless of any cost consideration
- B) A precise report takes more of your own time upfront to write, while a vague one is faster to type but slower and more expensive to actually resolve — the cost shifts from your own time to your premium request allowance, which is generally the wrong trade since personal time doesn't reset on a monthly cycle the way premium requests do ✅
- C) Vague reports are always resolved faster than precise ones, making them the more time-efficient choice overall
- D) There is no genuine tradeoff; precise reports are strictly better with no additional time cost involved

**Question 6:** How does this lesson's guidance connect to Lesson 2's original decision rule, rather than introducing an entirely separate principle?

- A) Lesson 2 already established that Chat is for understanding, without the intention of changing code — this lesson restates that same guidance with the cost dimension made explicit, showing that the original decision rule wasn't just about capability fit, but also carries a real, calculable cost implication once premium requests are considered ✅
- B) It doesn't connect; this lesson introduces a completely new framework unrelated to Lesson 2's decision rule
- C) This lesson replaces Lesson 2's decision rule entirely with a cost-based framework that supersedes capability-based selection
- D) The connection only applies to bugs discovered during Design Mode usage specifically

**Question 7:** What is the core mindset this lesson teaches?

- A) Agent Mode should be avoided entirely for debugging tasks, in favor of manual fixes without AI assistance
- B) Premium request costs are negligible enough that bug report precision is primarily a matter of politeness rather than genuine cost efficiency
- C) The single biggest lever for using premium requests efficiently isn't using Agent Mode less — it's diagnosing more precisely before reaching for it, since a vague starting point forces the autonomous iteration cycle to spend early cycles on diagnosis rather than the actual fix, turning a real cost into something directly reducible through better upfront specification ✅
- D) Every bug report should be written using Agent Mode itself, since it can generate its own precise diagnostic report before beginning the fix

---

## 🔑 Key Takeaways

- Cursor's premium request pool is a real, finite resource — heavy, imprecise Agent Mode use can exhaust weeks of allowance in days
- A vague bug report forces Agent Mode's iteration cycle to spend early cycles on diagnosis before any effort goes toward the actual fix; a precise report skips that phase
- A precise bug report contains four elements: exact location (via @ mentions), exact triggering input, exact wrong behavior, and what's already been ruled out
- Using Chat to investigate before engaging Agent Mode is often the cheaper path to precision, extending Lesson 2's decision rule with a real cost dimension
- The real tradeoff is time versus premium requests — precision costs more personal time upfront but saves the finite, monthly-resetting resource, which is usually the right trade

---

## ➡️ Next Lesson

**Lesson 10 — Module 2 Capstone**

*"Agent Mode's depth, the Agents Window, Design Mode, and premium-request-conscious debugging — four separate skills. Lesson 10 combines them on one real task, the same integration discipline Module 1's capstone already established."*
