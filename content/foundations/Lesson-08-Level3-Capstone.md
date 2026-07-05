# MastermindAI — AI University Foundations
## Level 3: Debugger — Lesson 8
### "Level 3 Capstone — Three Defects, One Time Limit"

---

## 🎯 Goal

By the end of this lesson you'll have found and fixed three real defects in a system you've never seen before, working against an actual time limit — the real shape of Level 3's graduation test, not a walkthrough of it. The core idea: Lesson 7 explained the Execution Loop using a system that was already familiar. This one isn't. That's the actual test — not whether you can follow an investigation someone else already did, but whether you can run one yourself, cold.

---

## 📖 Lesson Text

**A new system this time — not the scheduler. If the Execution Loop only works on bugs that were already explained to you, it isn't actually a skill yet.**

---

**The system**

A shared chore list for a household. Add a chore. Mark a chore done. See who's done the most chores this week.

Somewhere in this system are exactly three real defects. Not described to you in advance. Find them the way Level 3's real test will eventually ask you to: by running the system, observing precisely, forming hypotheses, testing them with targeted fixes, and confirming each fix actually worked.

**Time limit: 30 minutes for all three.** Not because the clock is the point — because working without time pressure lets you investigate everything thoroughly and slowly, which the real test won't allow, and which most real debugging situations won't allow either.

---

**How to actually use the time well**

Don't commit to fixing the first thing you notice. Run the whole system once, fully, before touching anything — add a few chores, mark some done, check the leaderboard, try it with different numbers of people. Notice everything that feels off, even before you understand why.

Don't assume one defect explains everything you noticed. Three separate defects can produce overlapping symptoms. Treat each odd thing you observed as its own investigation, with its own hypothesis, until you've specifically confirmed which defect actually explains it.

Don't trust a fix until you've reconfirmed it. The Execution Loop doesn't end at "I changed something." It ends at rerunning and observing that the specific thing you were investigating actually changed.

---

**Stop here if you want the real challenge**

Everything below explains the three defects. If you want this to actually test what it's supposed to test, go run the system and attempt the Exercise now, before reading further.

---

**The three defects, explained**

**Defect A:** marking a chore done adds a "done" label, but the chore still counts toward "what's left to do." The household sees more undone chores than actually exist. Reading the setup wouldn't reveal this — only running the full flow, adding a chore, marking it done, then checking the undone count, surfaces it.

**Defect B:** the "who's done the most" leaderboard works correctly with two people logging chores, but shows a wrong total for one specific person once a third person joins. Testing with only two people, even thoroughly, would never reveal this — only testing with different numbers of people, and noticing the pattern in when it breaks, does.

**Defect C:** one person's leaderboard count is far too high. The tempting hypothesis: something's being double-counted, the same flavor of problem as a duplicate-saving bug. It's reasonable to suspect that first. It's wrong. The real cause: chores that get added by mistake and then deleted never get subtracted from the count — the count only ever goes up, never down, even when a chore is removed. Same kind of "count is wrong" symptom as a duplication bug. Different actual cause. Verifying instead of assuming is what catches it.

---

## 🎙️ Audio Script

*"A new system this time — not the scheduler. If the Execution Loop only works on bugs already explained to you, it isn't actually a skill yet.*

*A shared household chore list. Add a chore, mark one done, see who's done the most this week. Three real defects somewhere inside it, not described in advance. Thirty minutes for all three — not because the clock matters for its own sake, but because working without time pressure lets you investigate slowly in a way the real test, and most real debugging, won't allow.*

*Run the whole system once before touching anything. Notice everything that feels off, even before you understand why. Don't assume one defect explains every symptom you noticed — three separate defects can overlap. And don't trust a fix until you've reconfirmed it by rerunning and observing.*

*If you want the real challenge, go attempt it now before hearing the answers.*

*Defect A: marking a chore done doesn't remove it from the undone count. Only running the full flow reveals it. Defect B: the leaderboard works for two people, breaks for a third — only testing different group sizes surfaces the pattern. Defect C: one person's count is too high. The tempting hypothesis is duplicate counting, the same flavor as a bug you've seen before. It's wrong. The real cause is deleted chores never getting subtracted. Same symptom shape, different actual cause — exactly what verifying instead of assuming is for."*

---

## 🖥️ Visual Guide

**Screen 1:** The chore list system, shown plainly — add, mark done, leaderboard — with no defects highlighted yet.

**Screen 2:** The 30-minute time box, shown as a real constraint, not decoration.

**Screen 3:** "Run the whole system once before touching anything" — shown as the first, mandatory step.

**Screen 4:** Defect A revealed — the undone count not decreasing after marking done.

**Screen 5:** Defect B revealed — the leaderboard breaking specifically at three people, not two.

**Screen 6:** Defect C revealed — the tempting wrong hypothesis (duplication) next to the actual cause (deletions never subtracted).

**Screen 7:** *"Not whether you can follow an investigation someone else did."* Pause. *"Whether you can run one yourself, cold."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Set a real 30-minute timer.** Before reading the defects above if you haven't already, or treating this as a fresh attempt if you have.

**Part 2 — Run the whole system once, fully.** Add chores, mark some done, check the leaderboard with two people, then three. Note everything that feels off.

**Part 3 — Investigate each odd thing as its own hypothesis.** Use the Execution Loop on each: observe precisely, form a specific hypothesis, make a targeted fix, rerun and confirm.

**Part 4 — Don't stop at the first explanation that feels right.** Especially for anything that resembles a bug you've seen before — verify it specifically before trusting it.

**Part 5 — The Decision Moment:** When the timer ends, write down, for each of the three defects: what you observed, what your hypothesis was, and whether you confirmed it by rerunning. If you only found one or two within the time limit, that's honest, useful information about where your investigation discipline is right now — not a failure to hide.

---

**What this capstone is, and isn't.** This is the actual shape of Level 3's real graduation test — three defects, a time limit, the full loop run on each. Running it here, well, means genuine readiness. It still isn't the test itself. That stays separate, live, with a reviewer, the same honest line as every level before this one.

---

## ✅ Quiz

**Question 1:** Why does this capstone use a chore list system instead of continuing the scheduler from Lesson 7?

- A) Because the scheduler system was found to contain unrelated technical problems
- B) To test whether the Execution Loop actually transfers to an unfamiliar system, rather than testing whether the learner can recall defects that were already explained on a system they'd already seen ✅
- C) Because chore lists are inherently simpler to build than scheduling tools
- D) Because Level 3's graduation test specifically requires household-related examples

**Question 2:** Why does the lesson instruct running the whole system once, fully, before investigating any single defect?

- A) Because the building tool requires a complete run-through before any testing can begin
- B) Because three separate defects can produce overlapping or confusing symptoms, and noticing everything that feels off before committing to investigating any one thing prevents tunnel vision on the first odd thing noticed ✅
- C) Because running the system once automatically reveals exactly where each defect is located
- D) Because this step is required to reset the system before timed testing can officially begin

**Question 3:** Why couldn't testing with only two people reveal Defect B?

- A) Because the system doesn't function at all with fewer than three people
- B) The defect only appeared specifically when a third person joined — testing exclusively with two people, no matter how thoroughly, would never expose a problem that only manifests under a different condition; only testing across different group sizes and noticing the pattern surfaces it ✅
- C) Because two-person testing is technically impossible in this system
- D) Because the leaderboard feature is disabled until three people have joined

**Question 4:** Why was assuming Defect C was caused by duplicate counting a reasonable but incorrect hypothesis?

- A) Because duplicate counting is never a real cause of inflated totals in any system
- B) Because the symptom — a count that's too high — has the same shape as a duplication bug seen before, making it a reasonable first guess; but the actual cause was different: deleted chores never being subtracted from the count, demonstrating that a plausible, familiar-looking explanation still needs to be verified rather than assumed ✅
- C) Because the chore list system doesn't allow chores to be deleted at all
- D) Because Defect C and the earlier duplication-style bug were actually caused by the exact same underlying issue

**Question 5:** Why does the lesson include a 30-minute time limit rather than leaving the investigation open-ended?

- A) Because the building tool used automatically resets after 30 minutes regardless of progress
- B) Because working without time pressure allows for slow, thorough investigation of everything, which doesn't match the real graduation test's actual constraint, or most real debugging situations, where time pressure is a genuine factor that has to be managed, not avoided ✅
- C) Because defects become permanently unfixable if not addressed within 30 minutes
- D) Because the time limit is the only thing that distinguishes this lesson from Lesson 7

**Question 6:** What does the Decision Moment's instruction — to honestly record even partial progress — actually accomplish?

- A) It ensures every learner can claim to have passed regardless of how many defects were actually found
- B) It treats finding only one or two defects within the time limit as honest, useful information about current investigation discipline rather than something to hide or disguise as full success — consistent with this course's broader principle that a precisely named gap is more valuable than a vague claim of completion ✅
- C) It is purely a formality with no actual bearing on whether the exercise was completed correctly
- D) It determines which Level 4 lesson the learner should start with next

**Question 7:** What is the core mindset this capstone teaches?

- A) Once a learner has successfully diagnosed a few bugs, debugging becomes a fast, mostly automatic process requiring little further discipline
- B) Genuine readiness means running the full Execution Loop independently, under real time pressure, on something unfamiliar — not recalling an investigation that was already explained; resisting a familiar-looking but wrong hypothesis under time pressure is a harder, more realistic test than recognizing a bug that's already been walked through ✅
- C) Time limits are the single most important factor in determining whether a debugging attempt was successful
- D) Defects that resemble previously-seen bugs should always be assumed to share the same cause, to save investigation time

---

## 🔑 Key Takeaways

- A capstone needs an unfamiliar system, not a repeat of what was already explained — that's the actual difference between recall and genuine skill
- Run the whole system once, fully, before investigating any single defect — overlapping symptoms from multiple defects can cause tunnel vision on the first odd thing noticed
- A defect invisible at one scale (two people) can appear specifically at another (three people) — only varying the conditions tested reveals this kind of pattern
- A symptom resembling a familiar bug still needs verification — the same "count too high" shape had genuinely different causes in two separate defects across this course
- Real time pressure is part of the actual graduation test's shape, not an arbitrary addition to this exercise
- Honestly recording partial progress is more valuable than a vague claim of full success — naming exactly what was and wasn't found is itself the skill this course has trained from Lesson 1 onward

---

## ➡️ Next Lesson

**Level 4 begins: The System Builder**

*"Level 3 was about fixing something already broken. Level 4 is about something that already works — and making it provably better, using evidence the system itself produces, not just a feeling that a change probably helped."*
