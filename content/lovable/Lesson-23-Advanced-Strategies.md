# MastermindAI — Lovable Mastery
## Module 5 — Lesson 23
### "Advanced Strategies — Credit Allocation and Team Workflows"

---

## 🎯 Goal

By the end of this lesson you'll have advanced operational practices that go beyond Module 2's foundational cost and workflow habits — a deliberate credit allocation model, and the specific considerations that apply once more than one person is building on the same Lovable project. The core idea: the practices that work for a solo builder on a first project need refinement as projects and teams grow in scope.

---

## 📖 Lesson Text

**Module 2 gave you the foundational cost-management and workflow practices. As projects grow — more features, more complexity, possibly more people involved — new challenges emerge that the foundational practices don't fully address. This lesson covers what changes at that next level, specifically for Lovable's conversational, credit-based model.**

---

**Advanced cost strategy: the credit allocation model**

For a project that's moved beyond initial prototyping into ongoing development, allocating credits deliberately across different types of work produces better outcomes than spending reactively, the same principle this course's companion materials apply to other AI-builder contexts, adapted to Lovable's specific cost structure.

**The 60/30/10 allocation model:**
- **60% — Core feature development:** building the features that directly advance your project's primary value, using the Level 2 feature description discipline from Lesson 4
- **30% — Quality and verification:** the two-account isolation tests, debugging via the four-element bug report, pre-launch checklists — the verification work Modules 2-3 established as non-negotiable, not optional
- **10% — Exploration:** trying new approaches, testing new Lovable capabilities (per Lesson 22's evaluation filter), non-critical improvements

This allocation prevents two failure modes specific to Lovable's conversational model: spending too much on open-ended exploratory conversation without shipping core value, or — given this course's emphasis on verification — under-investing in the isolation testing and checklist discipline that Module 3 established as essential once real users and real money are involved.

**Tracking allocation:** at the end of each week, categorize your recent conversation history into the three buckets. If verification work consistently falls below 30%, that's a direct signal that pre-launch checklists (Lessons 8, 11, 12, 13) may be getting skipped under building pressure — exactly the gap this course has repeatedly warned against.

---

**Specification depth at scale: when Level 2 needs more rigor**

Lesson 4 established that Lovable's conversational looseness is "a safety net, not a strategy" — appropriate even then for most early features. As a project grows in complexity, the same principle that governs Replit-style exhaustive specification becomes increasingly relevant even within Lovable's more conversational format:

**For features with genuine cross-cutting complexity** (touching authentication, payments, and multiple data relationships simultaneously), consider a more thorough Level 2 description than Lesson 4's typical examples — explicitly naming the interaction between systems, not just describing each piece independently.

**The "ask for the plan first" technique, adapted from explain-first:** for a genuinely complex feature, ask Lovable to describe its intended approach before building — *"Before building this, describe your plan: what existing parts of the app will this touch, and what's your approach to the [specific complex interaction]?"* — the same value Lesson 7's explain-first technique provides for debugging, applied proactively to complex new feature specification.

---

**Team workflows: what changes with more than one builder**

Most of this course has assumed a single builder. Once a project involves more than one person actively building (not just reviewing), specific considerations apply:

**Conversation history as shared context, not individual memory.** Lesson 4 established that conversation history is effectively documentation of intent. With multiple people building, this becomes more important, not less — a teammate picking up where someone else left off benefits from the same precise, structured conversation history (Lesson 4's patterns) that makes a future developer handoff (Lesson 14) smoother. Vague, run-on requests from one team member create confusion for everyone who works on the project afterward, not just for that individual's own future reference.

**Coordinating who's actively building when.** Lovable's conversational interface, unlike Replit's explicit multiplayer mode, doesn't have a dedicated simultaneous-editing visualization the same way. The practical discipline: establish a norm (even informally) about who's actively sending messages that modify the app at any given time, to avoid two team members' conversational changes conflicting or overwriting each other's intent.

**Shared verification responsibility.** The two-account isolation tests and pre-launch checklists (Lessons 8, 11, 13) shouldn't implicitly fall to "whoever happens to notice" once a team is involved — explicitly assigning who verifies what, and confirming verification status the way the Module 3 capstone's milestone document does, prevents the diffusion-of-responsibility failure mode common when multiple people assume someone else already checked.

**Credit allocation visibility across a team.** On plans supporting team workspaces, multiple people draw from a shared credit pool. The 60/30/10 allocation model becomes a team-level conversation, not just an individual habit — worth an explicit, brief check-in (even weekly, informally) about how the team's collective building effort is distributed.

---

**The two-week build cycle, adapted for ongoing Lovable development**

**Week 1:**
- Define features for the cycle using Lesson 5's templates, with extra specification rigor for cross-cutting features per this lesson's guidance
- Build features in planned conversations, applying the modification-surface discipline (Lesson 6) consistently
- If working with a team, confirm who's building what during this period

**Week 2:**
- Verify deployed features, including isolation tests for any new private-data features
- Fix issues using the full debugging procedure (Lesson 7)
- Review the full cost picture — credit allocation against the 60/30/10 model, and Cloud usage trends (Lesson 9)
- Define features for the next cycle

This cycle, consistent with the equivalent practice in this course's companion materials for other platforms, produces predictable progress and avoidable verification gaps — the Lovable-specific version of a discipline that generalizes across the entire AI-builder category.

---

**The mindset:**

Advanced strategies exist for when growth — in project complexity, in team size, or in both — creates genuine new considerations, not as a checklist to apply universally from day one. Module 2's foundational discipline (modification-surface rules, debugging procedure, backend verification, basic cost awareness) remains the primary lever for most solo, early-stage Lovable work. The strategies in this lesson are the next tier: deliberate credit allocation once spending patterns matter enough to track explicitly, added specification rigor for genuinely cross-cutting features, and explicit coordination once more than one person shares responsibility for the same project's verification and progress.

---

## 🎙️ Audio Script

*"Module 2 gave you foundational cost and workflow practices. As projects grow — in complexity, possibly in team size — new challenges emerge. This lesson covers what changes at that next level.*

*The 60/30/10 credit allocation model, adapted for Lovable specifically: 60 percent core feature development using Level 2 specification discipline, 30 percent quality and verification — the isolation tests and checklists Module 3 established as non-negotiable, not optional — and 10 percent exploration. Track weekly. If verification consistently falls below 30 percent, that's a direct signal pre-launch checklists may be getting skipped under building pressure.*

*Specification depth at scale: as projects grow, even Lovable's conversational format benefits from more rigor for genuinely cross-cutting features — naming the interaction between authentication, payments, and data relationships explicitly, not just describing each piece independently. The ask-for-the-plan-first technique adapts explain-first proactively, before building a complex feature rather than after something breaks.*

*Team workflows — what changes with more than one builder. Conversation history as shared context, not individual memory — Lesson 4's precise, structured patterns matter more, not less, with a team. Coordinating who's actively building when, since Lovable's interface doesn't have Replit-style explicit multiplayer visualization. Shared verification responsibility — explicitly assigning who checks what, preventing the diffusion-of-responsibility failure where everyone assumes someone else already verified. And credit allocation visibility across a team sharing a credit pool.*

*The two-week build cycle adapted for ongoing development: Week one defines and builds with extra rigor for cross-cutting features. Week two verifies, fixes, reviews the full cost picture, defines next.*

*Module 2's foundational discipline remains the primary lever for most solo, early-stage work. These advanced strategies are the next tier — for when growth genuinely creates new considerations, not a checklist to apply from day one."*

---

## 🖥️ Visual Guide

**Screen 1:** 60/30/10 credit allocation model, Lovable-specific — with the verification-floor warning signal.

**Screen 2:** Specification depth escalation for cross-cutting features — the ask-for-the-plan-first technique.

**Screen 3:** Four team-workflow considerations — shared conversation context, building coordination, verification responsibility, credit visibility.

**Screen 4:** The diffusion-of-responsibility failure mode, illustrated.

**Screen 5:** Two-week build cycle adapted for ongoing/team development.

**Screen 6:** When advanced strategies apply vs when Module 2's foundation remains sufficient.

**Screen 7:** *"Apply the right sophistication for your actual current scale, not your aspirational future scale."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Credit Allocation Audit:** Review your recent conversation history with Lovable. Categorize it into core feature / verification / exploration. How does your actual allocation compare to 60/30/10?

**Part 2 — Verification Floor Check:** If verification work is below 30%, identify specifically which pre-launch checklist items (Lessons 8, 11, 12, 13) might be getting skipped under building pressure.

**Part 3 — Cross-Cutting Specification Practice:** Identify one feature in your course project that genuinely touches multiple systems (auth, payments, data). Write the more rigorous Level 2 description this lesson recommends, explicitly naming the interaction.

**Part 4 — Team Readiness (even if solo):** Even if you're building alone, write out what your verification-responsibility assignment would look like if a teammate joined tomorrow. This makes the implicit explicit before it's actually needed.

**Part 5 — The Decision Moment:** Run one full two-week build cycle using this lesson's adapted version. At the end: did the explicit credit-allocation tracking and the added specification rigor for any cross-cutting feature change anything concrete about your building process?

---

## ✅ Quiz

**Question 1:** Why does the lesson specifically adapt the 60/30/10 credit allocation model's "30% quality and verification" bucket to include Module 3's pre-launch checklists, rather than treating verification as a generic catch-all category?

- A) Pre-launch checklists are unrelated to credit allocation, since they don't consume any Lovable credits to perform
- B) Modules 2-3 established the two-account isolation tests and pre-launch checklists as non-negotiable, essential work once real users and real money are involved — explicitly naming these as part of the 30% bucket (rather than leaving "quality" undefined) creates a concrete, trackable signal: if verification work consistently falls below the target allocation, this directly indicates that the specific checklists this course has repeatedly emphasized may be getting skipped under building pressure, not just that "quality" in some abstract sense is being neglected ✅
- C) This adaptation is purely cosmetic; the underlying allocation model is identical regardless of what specific activities populate the verification bucket
- D) Pre-launch checklists are explicitly excluded from the 30% bucket and instead belong entirely within the 10% exploration category

**Question 2:** What is the "ask for the plan first" technique, and how does it relate to Lesson 7's explain-first technique?

- A) These are unrelated techniques; the lesson does not actually draw any connection between them
- B) For a genuinely complex new feature, asking Lovable to describe its intended approach (what existing parts of the app it will touch, its approach to a specific complex interaction) before building applies the same underlying value Lesson 7's explain-first technique provides for debugging confusing issues — but proactively, before a feature is built, rather than reactively, after something has already gone wrong; both techniques get a cheap, low-stakes description from Lovable before committing to expensive code changes ✅
- C) Ask-for-the-plan-first replaces explain-first entirely; the original debugging technique from Lesson 7 is deprecated by this more advanced version
- D) This technique can only be used by builders who have also adopted the MCP server integration from Lesson 17

**Question 3:** Why does the lesson argue that "conversation history as shared context" becomes "more important, not less" once multiple people are building on the same project?

- A) Multiple builders technically cannot access the same conversation history at all, making this point moot in practice
- B) Lesson 4 established that conversation history is effectively documentation of intent — with a single builder, that documentation primarily serves the same person's own future reference; with multiple people building, a teammate picking up where someone else left off depends entirely on that history being precise and structured (following Lesson 4's patterns) to understand prior decisions, since vague or run-on requests from one team member create confusion for everyone who subsequently works on the project, not just for that individual ✅
- C) Shared conversation history only matters for projects that have also connected GitHub sync per Lesson 14
- D) This point applies exclusively to teams using Lovable's Business tier; smaller teams on Pro face no equivalent consideration

**Question 4:** What specific risk does "explicitly assigning who verifies what" address that an implicit, informal approach to verification responsibility does not?

- A) Explicit assignment is required by Lovable's terms of service for any project with more than one collaborator
- B) Without explicit assignment, verification responsibility can fall into a diffusion-of-responsibility failure mode — each team member implicitly assumes someone else has already checked the two-account isolation test or completed a pre-launch checklist item, and as a result, no one actually does; explicitly assigning who verifies what (and confirming status, similar to the Module 3 capstone's milestone document) closes this specific gap by ensuring verification isn't left to an unstated assumption ✅
- C) This consideration only becomes relevant once a project has more than 10 active team members
- D) Diffusion of responsibility is a risk unique to debugging (Lesson 7), not to the verification testing covered in Module 3

**Question 5:** How does the lesson connect "credit allocation visibility across a team" to the individual-level credit allocation model established earlier in the same lesson?

- A) Team-level credit allocation is an entirely separate concept with no relationship to the individual 60/30/10 model
- B) On plans supporting team workspaces where multiple people draw from a shared credit pool, the 60/30/10 allocation model that an individual builder might track personally becomes a team-level conversation instead — the same underlying discipline (deliberate allocation across core development, verification, and exploration) still applies, but now requires an explicit, even informal check-in among team members rather than being something one person can track and adjust unilaterally ✅
- C) Team credit visibility replaces the 60/30/10 model entirely with a completely different tracking framework
- D) This consideration is purely theoretical and has no practical implementation suggested anywhere in the lesson

**Question 6:** Why does the lesson explicitly note that Lovable's interface "doesn't have a dedicated simultaneous-editing visualization" the way Replit's multiplayer mode does, when discussing team coordination?

- A) This is presented as evidence that Lovable is fundamentally unsuitable for any team-based building, contradicting the rest of the lesson
- B) Acknowledging this specific interface difference explains why the practical discipline this lesson recommends (establishing an informal norm about who's actively sending app-modifying messages at any given time) is necessary in the first place — without Replit's explicit visual indication of simultaneous activity, Lovable teams need a more deliberate, conversation-based coordination habit to avoid conflicting changes, rather than relying on an interface feature that doesn't exist in Lovable's conversational design ✅
- C) This limitation has been fully resolved by a recent Lovable platform update not yet reflected in current documentation
- D) The comparison to Replit's multiplayer mode is included purely as an aside with no functional implication for how Lovable teams should actually coordinate

**Question 7:** What is the core mindset this lesson teaches about when advanced strategies (credit allocation, team workflows) should actually be applied?

- A) Every Lovable project should adopt the full 60/30/10 model and explicit team-verification assignment from the very first session, regardless of project stage or team size
- B) Module 2's foundational discipline (modification-surface rules, debugging procedure, backend verification, basic cost awareness) remains the primary lever for most solo, early-stage Lovable work; the strategies in this lesson are the next tier, relevant specifically when growth in project complexity or team size creates genuine new considerations — not a checklist to apply universally from day one regardless of whether the underlying need has actually materialized ✅
- C) Advanced strategies should be avoided entirely; Module 2's foundational practices are sufficient for any project regardless of scale or team composition
- D) Team workflows only become relevant once a project has processed real payments per Lesson 12's verification milestones, with no connection to project complexity independent of monetization status

---

## 🔑 Key Takeaways

- 60/30/10 credit allocation, Lovable-specific: 60% core feature development, 30% quality/verification (explicitly including Module 3's isolation tests and checklists), 10% exploration
- Verification consistently below 30% is a direct signal that pre-launch checklists may be getting skipped under pressure
- Cross-cutting feature specification benefits from added rigor: naming system interactions explicitly, not just describing pieces independently
- The "ask for the plan first" technique applies Lesson 7's explain-first proactively to complex new features, not just reactively to bugs
- Team workflows: conversation history as shared context (more important with a team, not less), explicit building coordination (no Replit-style multiplayer visualization), explicit verification-responsibility assignment (prevents diffusion of responsibility), credit allocation visibility across shared pools
- Two-week build cycle adapted: Week 1 (define with added cross-cutting rigor, build, coordinate if team-based), Week 2 (verify, fix, full cost review, define next)
- Core mindset: advanced strategies apply when growth genuinely creates new considerations, not as a universal day-one checklist

---

## ➡️ Next Lesson

**Lesson 24 — Your Complete Lovable System**

*"Advanced strategies covered. Lesson 24 is the penultimate lesson — assembling everything from all five modules into one complete, documented Lovable system. The integration that makes the sum of the parts greater than any individual capability."*
