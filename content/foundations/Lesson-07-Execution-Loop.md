# MastermindAI — AI University Foundations
## Level 3: Debugger — Lesson 7
### "The Execution Loop — Investigate, Don't Guess"

---

## 🎯 Goal

By the end of this lesson you'll be able to take something that's already built and already broken, and find out *why*, before touching anything — instead of guessing at a fix and hoping the symptom goes away. The core idea: everything up to now has been about describing what you want clearly enough. This is the first time clear description doesn't help, because the problem was never unclear communication. Something that already exists is doing something it shouldn't, and the only way out is investigating why.

---

## 📖 Lesson Text

**Something you built in Level 2 is broken. Your instinct says: ask the AI to fix it. So you do — "this isn't working, please fix it" — and the AI changes something. Maybe it helps. Maybe it doesn't. Maybe it breaks something else that was working before. That's not debugging. That's guessing with extra steps.**

---

**This is that moment**

Back in Lesson 1, you learned a loop — picture, ask, check, fix — and you were told you'd meet a more powerful version of it later, once you were fixing things more complicated than a single message. This is that moment. It has a name now: **the Execution Loop.**

---

**Why "describe it better" stops working here**

Every gap so far has been a specification gap — the picture in your head didn't fully make it into what you asked for, and the fix was describing more precisely. That stops being the problem now. The study group scheduler from Level 2's capstone already exists. You already know exactly what it's supposed to do. The gap isn't in what you asked for. It's in what the thing is actually *doing* when it runs, versus what it's supposed to do. No amount of clearer description touches that, because the problem was never unclear communication.

---

**The Execution Loop, in five steps**

**Run it.** Not read about it, not look at how it was built — actually use the broken thing, the way a real person using it would.

**Observe precisely.** Not "it doesn't work." Exactly what happens, under exactly what conditions. Vague observation produces vague hypotheses.

**Form a hypothesis.** Based on what you actually observed, your specific, testable guess about *why* this is happening. Not "something's wrong with the overlap part" — "the overlap calculation seems to be reading the wrong piece of saved data."

**Make a targeted fix.** A change that specifically tests your hypothesis — not a shotgun attempt at anything that might help.

**Rerun and observe again.** Did the specific thing you were investigating actually change? If yes, your hypothesis held. If no, it didn't — go back to observing more carefully. Don't just try a different random fix.

Nothing counts as actually fixed until you've run it, observed it, and confirmed the fix worked by rerunning it — at least twice through the loop, with a real, targeted change in between.

---

**Defect one: a problem reading about the system would never reveal**

The scheduler's "submit availability" piece has a real bug: submitting the same day twice doesn't show an error — it just silently fails to add the duplicate. The person submitting sees nothing wrong. Their data is quietly incomplete.

Reading how the piece was built wouldn't surface this. Only running it — specifically trying to submit a duplicate day, a test case you'd have to think to try — reveals it. This is the first half of "investigate, don't guess": you can't form a real hypothesis about something you haven't actually observed happening.

---

**Defect three: when your hypothesis is wrong, even though it's reasonable**

The combined overlap view is showing wrong results again — barely any overlap, when there obviously should be some. You've seen this exact symptom before, in Level 2's capstone. The cause then was a day-name mismatch — full names versus short forms. It would be completely reasonable to assume that's what's happening again.

It isn't. You check what piece one is actually saving, and what piece three is actually reading — the formats match this time. That bug is already fixed. The real cause is something else entirely: piece three is reading the wrong saved field, pulling from something that happens to be named almost identically to the one it should be reading.

Same symptom. Different cause. Someone who assumed "I've seen this before, I know what it is" without actually checking would apply the old fix — re-touch the day-name formatting — and the bug would persist, because that was never the actual problem this time. A reasonable-sounding hypothesis is still a guess until it's actually verified.

---

**A note on why this lesson works differently**

Every exercise so far asked you to practice on something real of your own. This one doesn't, and that's deliberate, not an oversight: Level 3's real graduation test is the one level explicitly built around a system someone *else* plants defects in, verified as genuinely findable and fixable — not something you bring yourself. Self-sourcing doesn't make sense here the way it did for Levels 1 and 2. So this lesson gives you a defect, the way the real test eventually will.

---

## 🎙️ Audio Script

*"Something you built in Level 2 is broken. Your instinct says ask the AI to fix it. You do, it changes something — maybe it helps, maybe it doesn't, maybe it breaks something else. That's not debugging. That's guessing with extra steps.*

*Back in Lesson 1, you learned a loop and were told you'd meet a more powerful version of it later. This is that moment. It has a name now: the Execution Loop.*

*Every gap so far has been a specification gap, fixed by describing more precisely. That stops working here. The scheduler already exists. You already know what it's supposed to do. The gap isn't in what you asked for — it's in what the thing is actually doing versus what it should do. Clearer description doesn't touch that.*

*Five steps. Run it — actually use the broken thing. Observe precisely — exactly what happens, under exactly what conditions, not a vague 'it doesn't work.' Form a hypothesis — a specific, testable guess about why, based on what you actually observed. Make a targeted fix — a change that tests that specific hypothesis. Rerun and observe again — did the thing you were investigating actually change.*

*Defect one: a duplicate-day submission silently fails, with no error. Reading about the system wouldn't reveal this. Only actually running it, with that specific test case, does.*

*Defect three: the same symptom as a bug you already fixed in Level 2 — wrong overlap results. Completely reasonable to assume it's the same cause. It isn't. The day-name formats actually match this time. The real cause is a different field being read entirely. Same symptom, different cause — a reasonable hypothesis is still a guess until it's actually verified.*

*This lesson doesn't ask you to practice on something of your own, and that's deliberate. Level 3's real test is the one level built around a system someone else plants defects in. This lesson gives you one the same way."*

---

## 🖥️ Visual Guide

**Screen 1:** The bad instinct — "fix it" sent straight to an AI, with an uncertain, possibly-worse result — labeled "guessing with extra steps."

**Screen 2:** The five-step Execution Loop, shown as a literal loop with an arrow back to Run.

**Screen 3:** Specification gap vs. behavior gap — two different kinds of problems, two different fixes, side by side.

**Screen 4:** Defect one — the duplicate-day submission, silently failing, only visible by actually running that specific test case.

**Screen 5:** Defect three — the reasonable but wrong hypothesis, shown next to the actual, different cause.

**Screen 6:** "Same symptom" and "different cause" shown as two separate facts that can both be true at once.

**Screen 7:** *"A reasonable-sounding hypothesis is still a guess."* Pause. *"Until it's actually verified."*

---

## 💪 Exercise — Do This Right Now

**If you have something real currently broken** — from Level 2 or anywhere else — use it. Real debugging practice beats a provided example every time it's available.

**If you don't, here's a defect to practice on:** the scheduler's overlap calculation works correctly with two people submitting availability, but produces wrong results once a third person submits. Investigate it.

**Part 1 — Run it.** Try it with two people first, then add a third. Don't guess yet.

**Part 2 — Observe precisely.** What exactly changes between the two-person case and the three-person case? Write the specific difference, not a general impression.

**Part 3 — Form a hypothesis.** Based on what you observed, your specific, testable guess about why three or more breaks something that works for two.

**Part 4 — Make a targeted fix.** A change that specifically tests that hypothesis.

**Part 5 — The Decision Moment:** Rerun it. Did the specific thing you were investigating actually change? If your hypothesis was wrong, that's not a failure — go back to Part 2 and observe more precisely. The loop existing for exactly this reason, not as a backup plan, is the actual lesson here.

---

## ✅ Quiz

**Question 1:** Why does the lesson describe "ask the AI to fix it" as guessing with extra steps, rather than debugging?

- A) Because AI tools are generally incapable of making correct fixes to broken systems
- B) Because making a change without first understanding why something is broken is still a guess, regardless of whether an AI or a person makes the change — the missing step is investigation, not the identity of who applies the fix ✅
- C) Because this approach takes longer than manually rewriting the broken piece from scratch
- D) Because AI tools require a specific debugging command that most users don't know to use

**Question 2:** What is the actual difference between the kind of gap Levels 1 and 2 dealt with and the kind Level 3 deals with?

- A) Level 3's gaps are simply larger and more complex versions of the same specification gaps from earlier levels
- B) Levels 1 and 2 were specification gaps, closed by describing intent more precisely; Level 3 deals with behavior gaps in something that already exists, where the problem was never unclear communication, so more precise description doesn't help at all ✅
- C) Level 3's gaps only occur in multi-part builds, while Levels 1 and 2's gaps only occur in single requests
- D) There is no real difference; Level 3 simply applies the same four-step framework from Lesson 1 to a new scenario

**Question 3:** In Defect 1 — the duplicate-day submission bug — why didn't reading about how the system was built reveal the problem?

- A) The system's documentation was incomplete
- B) The defect only appeared under actual use — submitting a duplicate day specifically — which required running the system with that particular test case; reading about the design wouldn't surface a behavior that only shows up when something specific is actually tried ✅
- C) The bug only existed in a version of the system that was never actually deployed
- D) Reading about the system actually would have revealed it, but this step was skipped in the example

**Question 4:** In Defect 3, why was assuming "this is the same day-name mismatch bug from before" a mistake, even though it was a reasonable assumption?

- A) Because reasonable assumptions are always wrong in debugging
- B) Because the same symptom — wrong overlap results — had a genuinely different cause this time; the day-name formats actually matched, and the real problem was a different field being read entirely, demonstrating that an untested assumption, however reasonable, is still a guess until it's actually verified against what's really happening ✅
- C) Because Level 2's day-name bug was never actually real to begin with
- D) Because assuming a bug has the same cause as a previous one is against the rules of this program

**Question 5:** What does "form a hypothesis" mean in the Execution Loop, and why is it genuinely new compared to what Levels 1 and 2 required?

- A) It means asking the AI what it thinks the problem might be, rather than investigating independently
- B) It means making a specific, testable guess about why something is happening, based on precise observation — this wasn't needed in Levels 1 and 2, since those were about specifying intent clearly from the start, not about diagnosing why an already-existing system is behaving unexpectedly ✅
- C) It means writing down every possible explanation for a bug before testing any of them
- D) It is functionally identical to "Picture It" from Lesson 1, just applied to a different kind of task

**Question 6:** Why is this lesson's exercise structured differently from every previous level's self-directed "pick your own real goal" exercise?

- A) Because Level 3 is more advanced and therefore requires stricter, more controlled practice conditions
- B) Because Level 3's real graduation test is explicitly bank-sourced, not self-sourced — the defects need to be planted and verified by someone other than the learner, since self-sourcing doesn't make sense for a level specifically testing diagnosis of a system someone else broke ✅
- C) Because not enough learners have a real broken system available to practice on at any given time
- D) Because self-directed exercises were found to be less effective for teaching debugging specifically

**Question 7:** What is the core mindset this lesson teaches?

- A) The fastest way to fix a broken system is to try several different changes quickly until one of them works
- B) Investigate before fixing — observe precisely, form a specific hypothesis about the cause based on that observation, test the hypothesis with a targeted change, and confirm the fix actually addressed what was investigated, rather than making a change and hoping the symptom happens to go away ✅
- C) Once you've successfully diagnosed one bug in a system, similar-looking symptoms in the same system can be safely assumed to share the same cause
- D) Reading thoroughly about how a system was built is generally sufficient to identify any defects within it

---

## 🔑 Key Takeaways

- A behavior gap (something existing doing the wrong thing) is fundamentally different from a specification gap (unclear description) — clearer description doesn't fix something that already exists and is misbehaving
- The Execution Loop: Run it, observe precisely, form a hypothesis, make a targeted fix, rerun and observe again — at least twice through, with a real fix in between
- Vague observation produces vague hypotheses; precision at the observation step is what makes the rest of the loop work
- A defect can be invisible by reading alone and only revealed by actually running the system with a specific test case
- The same symptom can have a different cause than a similar-looking bug seen before — a reasonable hypothesis is still a guess until actually verified
- This level's exercise differs from earlier ones on purpose: Level 3's real test is bank-sourced, not self-sourced, because defects need to be planted and verified by someone other than the learner

---

## ➡️ Next Lesson

**Lesson 8 — Level 3 Capstone: Three Defects, One Time Limit**

*"One defect found by running it, one found by testing a hypothesis instead of trusting it. Lesson 8 is the real shape of Level 3's graduation test — three planted defects, a time limit, and the full Execution Loop run start to finish on each one, the way the actual test will eventually ask for it."*
