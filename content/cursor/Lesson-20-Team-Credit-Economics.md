# MastermindAI — Cursor Mastery
## Module 4 — Lesson 20
### "Team Credit Economics — When Your Waste Is Someone Else's Cost"

---

## 🎯 Goal

By the end of this lesson you'll understand what genuinely changes about credit economics once Cursor runs across a real team, not a single builder — and you'll see how everything Module 4 built converges on one real cost picture. The core idea: Lesson 9 taught that a vague bug report burns your own premium requests. On a team plan with pooled credits, that same vague request burns a shared resource, and the person paying for the waste isn't necessarily the person who caused it.

---

## 📖 Lesson Text

**A developer sends a vague, underspecified request to Agent Mode. It takes six iterations to converge on a fix — the same wasteful pattern Lesson 9 warned against. On an individual plan, that developer alone absorbs the cost. On a team plan with pooled credits, those six iterations came out of a shared allowance every teammate draws from — and a colleague who wrote a precise, efficient request an hour later finds the team's monthly allowance already strained, through no inefficiency of their own.**

---

**What genuinely changes about credit economics at team scale**

Team plans often pool credit allocation across multiple seats rather than giving each person an individual, separate allowance. Lesson 9's core lesson — precise diagnosis reduces iterations, reducing cost — doesn't change at all. What changes is who bears the consequence of skipping it: on an individual plan, imprecision costs you. On a pooled team plan, imprecision costs everyone drawing from the same pool.

---

**How this connects, and doesn't just repeat, Lesson 9**

The underlying discipline is identical — a precise bug report, using Chat to investigate before delegating to Agent Mode, deliberate model choice matched to task difficulty. Nothing about the actual technique changes. **What changes is the stakes of skipping it**: an individual habit that's occasionally wasteful affects one person's own allowance. The same habit, unaddressed, on a shared pool, affects every teammate's ability to do their own work efficiently — the same "shared resource" pattern Lesson 13 already named for a stale `.cursorrules` file, now applied to spend instead of guidance.

---

**Where Module 4's other lessons converge on this economic picture**

**Monorepo scoping (Lesson 16)** keeps individual requests efficient at scale — a request scoped to the relevant package, not the whole repository, costs less and produces better results, directly protecting the shared pool.

**Bugbot (Lesson 17)**, used well, reduces costly back-and-forth human review cycles — catching recognizable-pattern issues automatically before they require a second, third request to address after review comments come back.

**Cloud Agents running in parallel (Lesson 18)** multiply cost faster than sequential work — two tasks running simultaneously draw from the pool at the same rate two sequential tasks would, but complete faster, meaning parallel execution is a genuine cost lever only when the tasks are actually independent, not when they'd need untangling afterward.

**Enterprise policy (Lesson 19)** sets the boundaries within which all of this economic activity happens — who can spend from the pool, on what, and how usage gets reviewed.

---

**The real team discipline**

Individual precision — Lesson 9's discipline — is necessary but not sufficient at team scale. The additional piece: **visibility into shared usage**, so a team notices a pattern of waste before it becomes a real monthly problem, rather than each person assuming their own usage is fine in isolation while the shared pool quietly depletes.

---

## 🎙️ Audio Script

*"A developer sends a vague request to Agent Mode. Six iterations to converge — the same wasteful pattern Lesson 9 warned against. On an individual plan, that developer alone absorbs the cost. On a team plan with pooled credits, those six iterations came out of a shared allowance every teammate draws from — and a colleague with a precise, efficient request an hour later finds the team's monthly allowance already strained, through no inefficiency of their own.*

*Team plans often pool credit allocation across seats rather than individual allowances. Lesson 9's core lesson doesn't change at all — precise diagnosis reduces iterations, reducing cost. What changes is who bears the consequence: on an individual plan, imprecision costs you. On a pooled plan, it costs everyone drawing from the same pool.*

*The underlying discipline is identical. What changes is the stakes of skipping it — the same shared-resource pattern Lesson 13 already named for a stale rules file, now applied to spend instead of guidance.*

*Module 4's other lessons converge here. Monorepo scoping keeps individual requests efficient, protecting the shared pool directly. Bugbot, used well, reduces costly back-and-forth review cycles. Cloud Agents running in parallel multiply cost faster than sequential work — a genuine lever only when tasks are actually independent, not when they'd need untangling afterward. Enterprise policy sets the boundaries within which all of this happens.*

*The real team discipline: individual precision is necessary but not sufficient. The additional piece is visibility into shared usage — noticing a pattern of waste before it becomes a real monthly problem, rather than each person assuming their own usage is fine in isolation while the shared pool quietly depletes."*

---

## 🖥️ Visual Guide

**Screen 1:** One developer's vague request, six iterations, and a teammate's efficient request an hour later finding the shared pool already strained.

**Screen 2:** Individual credit allowance (cost borne by one person) next to a pooled team allowance (cost borne by everyone).

**Screen 3:** Lesson 9's discipline shown unchanged, with the actual stakes of skipping it shown as the real variable.

**Screen 4:** Lesson 13's stale-shared-file pattern next to this lesson's shared-spend pattern — the same underlying shape, applied to a new resource.

**Screen 5:** Four Module 4 lessons — monorepo scoping, Bugbot, Cloud Agents, enterprise policy — converging on one team cost picture.

**Screen 6:** Individual precision (necessary) next to team-wide usage visibility (the additional, team-scale piece).

**Screen 7:** *"The person paying for the waste isn't necessarily the person who caused it."*

---

## 💪 Exercise — The Module 4 Capstone

**This exercise is the lesson.**

**Part 1 — If you're on a team plan, check whether credits are pooled** or individually allocated, and understand what that actually means for your own usage patterns.

**Part 2 — Apply Lesson 9's diagnosis-first discipline** to a real task, explicitly considering that any waste here affects more than just your own allowance if credits are pooled.

**Part 3 — Review how the other Module 4 lessons apply to your actual team's real usage**: is work genuinely scoped to relevant monorepo subsets? Is Bugbot reducing review cycles or being ignored? Are parallel Cloud Agent tasks actually independent when they're run together?

**Part 4 — If you have visibility into team-wide usage**, look for any pattern of waste — not to assign blame, but to identify where the team's shared discipline, not just individual discipline, needs attention.

**Part 5 — The Decision Moment:** Name one specific habit from this entire course — precise prompting, diff-reading, scope boundaries, diagnosis before delegation — that you'd want your whole team to adopt consistently, not just yourself. That's the real integration point of this module: individual skill matters, but a team's shared discipline is what actually protects a shared resource.

---

## ✅ Quiz

**Question 1:** Why does the lesson state that "the person paying for the waste isn't necessarily the person who caused it" on a pooled team plan?

- A) Because Cursor technically charges different amounts depending on which team member sends a request
- B) Because pooled credits are drawn from a shared allowance across the whole team — a vague, iteration-heavy request from one developer depletes the same pool a precise, efficient request from a different teammate also draws from, meaning the consequence of one person's inefficiency is distributed across everyone sharing that pool ✅
- C) Because Cursor automatically reassigns wasted credits to the specific developer who caused the waste
- D) Because this statement only applies to teams using the Agents Window specifically

**Question 2:** What specifically changes about Lesson 9's discipline at team scale, and what stays exactly the same?

- A) The underlying technique changes entirely — team-scale diagnosis requires a completely different approach than individual diagnosis
- B) Nothing changes at all; Lesson 9's discipline is identical regardless of whether credits are individual or pooled
- C) The underlying discipline — precise diagnosis, using Chat before delegating, deliberate model choice — stays exactly the same; what changes is the stakes of skipping it, since imprecision on an individual plan costs only that person, while the same imprecision on a pooled plan costs every teammate drawing from the same shared allowance ✅
- D) Only the specific AI model recommendations change between individual and team-scale usage

**Question 3:** How does this lesson's shared-pool risk connect to Lesson 13's stale `.cursorrules` file risk?

- A) It doesn't connect; shared credit pools and shared convention files address entirely unrelated concerns
- B) Lesson 13 established that a shared resource affecting an entire team is both easier to overlook and more consequential than an individual's own stale habit, since it uniformly affects everyone relying on it; this lesson applies the same underlying "shared resource" pattern to credit spend instead of guidance — one person's inefficiency depletes something every teammate depends on, not just their own allowance ✅
- C) This lesson replaces Lesson 13's shared-resource concept entirely with a credit-specific alternative
- D) The connection only applies to teams that have also implemented enterprise-level access controls from Lesson 19

**Question 4:** Why does the lesson describe parallel Cloud Agent execution (Lesson 18) as "a genuine cost lever only when the tasks are actually independent"?

- A) Because two tasks running simultaneously draw from the shared pool at the same rate two sequential tasks would, but complete faster only when they're genuinely independent — if they overlap and require untangling afterward (the cross-task interference risk from Lesson 18), any time saved by parallel execution is offset by the additional cost of resolving the conflict ✅
- B) Because parallel tasks are always more expensive than sequential tasks, regardless of independence
- C) Because parallel execution is technically incompatible with pooled team credit plans
- D) Because this description only applies to tasks run through the Agents Window specifically

**Question 5:** What does the lesson identify as "the additional piece" needed at team scale, beyond individual precision alone?

- A) Visibility into shared usage — noticing a pattern of waste across the team before it becomes a real monthly problem, rather than each person assuming their own individual usage is fine in isolation while a shared pool quietly depletes without anyone noticing the aggregate effect ✅
- B) A mandatory daily reporting requirement for every individual Cursor request made by any team member
- C) Complete elimination of Agent Mode usage in favor of Composer-only workflows for all team members
- D) A requirement that every team member use the exact same AI model for every request

**Question 6:** How do Bugbot (Lesson 17) and monorepo scoping (Lesson 16) each connect to this lesson's economic picture specifically?

- A) Neither lesson has any genuine connection to credit economics; both address purely technical concerns unrelated to cost
- B) These connections only apply to teams that have exceeded their monthly credit allowance at least once
- C) Bugbot, used well, reduces costly back-and-forth human review cycles by catching recognizable-pattern issues automatically; monorepo scoping keeps individual requests efficient by limiting them to the relevant package rather than the whole repository — both directly protect the shared credit pool by reducing wasted iterations and unnecessarily broad requests ✅
- D) Bugbot and monorepo scoping both require a separate, additional credit allocation beyond the standard team pool

**Question 7:** What is the core mindset this capstone teaches?

- A) Team-scale credit economics require an entirely new set of disciplines unrelated to anything covered earlier in this course
- B) Pooled team credit plans should generally be avoided in favor of individual allocations, since they introduce unnecessary complexity
- C) Once a team adopts enterprise-level policy from Lesson 19, individual-level economic discipline from Lesson 9 becomes unnecessary
- D) Individual precision (Lesson 9's discipline) remains necessary but becomes insufficient on its own at team scale — a pooled credit resource means one person's inefficiency has consequences for teammates who had no part in causing it, requiring both continued individual discipline and genuine team-wide visibility into shared usage, with every other Module 4 lesson (monorepo scoping, Bugbot, parallel execution, enterprise policy) converging on this same real economic picture ✅

---

## 🔑 Key Takeaways

- On a pooled team plan, one person's inefficient, imprecise request depletes a shared resource that every teammate draws from — the consequence of waste is distributed, not contained to the person who caused it
- Lesson 9's underlying discipline doesn't change at team scale; what changes is the stakes of skipping it
- This is the same shared-resource pattern already established in Lesson 13 for `.cursorrules`, now applied to credit spend instead of guidance
- Monorepo scoping, Bugbot, and parallel Cloud Agent execution all directly affect the shared pool — efficient scoping and automated review protect it, while parallel execution is a genuine lever only for truly independent tasks
- The additional discipline needed at team scale is shared usage visibility — catching a pattern of waste before it becomes a real problem, not just trusting individual discipline in isolation

---

## ➡️ Module 4 Complete — Module 5 Preview

**Module 4 is complete: monorepo boundaries invisible from file scope alone, an automated reviewer whose silence needs correct interpretation, parallel tasks that can each be right and still conflict, organizational policy individual discipline alone was never built to replace, and a shared resource where your own precision protects people you may never even talk to.**

**Module 5 — Mastery and Comparative Positioning** begins next: staying current as Cursor's capabilities keep shifting, honest comparison against the other tools in this catalog rather than reflexive loyalty to one, advanced workflow patterns for genuinely complex projects, and the course's own final capstone — one real, substantial project run start to finish using everything built across all twenty prior lessons.
