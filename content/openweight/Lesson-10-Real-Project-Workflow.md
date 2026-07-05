# MastermindAI — Open-Weight AI Models Mastery
## Module 2 — Lesson 10
### "A Real Project Workflow — GLM-5.2 from Start to Finish"

---

## 🎯 Goal

By the end of this lesson you'll see how the Module 2 skills fit together on actual work — access path chosen, context structured, thinking mode calibrated, cost managed, and the whole workflow running on a real project from task identification through completed output. The core idea: the skills only compound in value when they run together, not in isolation.

---

## 📖 Lesson Text

**Five lessons of Module 2 have given you architecture knowledge, access paths, prompting patterns, and cost strategy — each taught in isolation because that's how skills are built. This lesson shows them running together on something real.**

The scenario: a mid-size Node.js web application. The task: add a rate limiting system to the public API endpoints. This is a representative real-world task — multi-file, requires understanding the existing codebase structure, has security implications that justify careful reasoning, and needs to integrate cleanly with the existing authentication middleware.

---

**Phase 1: Task identification and scoping**

Before opening any AI tool, define what "done" looks like.

**The task:**
Add rate limiting to all public API endpoints. Specific requirements:
- 100 requests per 15-minute window per IP for unauthenticated requests
- 1,000 requests per 15-minute window per user for authenticated requests
- Rate limit headers in every response (X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset)
- Rate limit violations return 429 with a message and retry-after timestamp
- Redis-backed (for multi-instance support — the app runs on 3 instances)
- No changes to the authentication logic itself

**Why this scoping matters:** "add rate limiting" is a vague task that produces a generic result. "Add Redis-backed rate limiting with these specific thresholds, these specific headers, this specific error format, no changes to auth" is a task description GLM-5.2 can execute precisely.

---

**Phase 2: Codebase orientation**

Before generating any code, understand the relevant parts of the codebase. This is L08's explicit file list pattern applied as preparation:

Identify the files the task will touch:
- `src/middleware/` — where new rate limit middleware will live
- `src/routes/index.js` — where middleware is applied to routes
- `src/middleware/auth.js` — to understand the existing middleware pattern (reference, not to be modified)
- `src/config/redis.js` — existing Redis client configuration (if it exists)
- `src/app.js` — where middleware is registered

Read these files before writing the task description. Two specific things to extract:
1. The existing middleware pattern — so the new middleware follows it
2. The Redis client setup — to know what's already available vs what needs to be added

This phase takes 5-10 minutes and determines whether GLM-5.2's output integrates cleanly or requires significant rework. Rework costs more than the orientation.

---

**Phase 3: Context and prompt construction**

With the codebase orientation done, construct the task request.

**Access path decision:** Z.ai API via Cursor custom model endpoint. The task requires referencing multiple files and spans the full codebase context — Cursor's @ symbol system makes it efficient to pull the relevant files into the context.

**Thinking mode decision:** High mode. This is a security-relevant architectural addition with multiple integration points — the quality improvement from High mode's extended reasoning is worth the cost increase. Not Max, because the problem isn't novel — rate limiting is well-understood, the implementation decisions are standard, and High mode is sufficient.

**Context structure (following L08's hierarchy):**
1. Task description (first — anchors execution)
2. `src/middleware/auth.js` (reference pattern to follow)
3. `src/routes/index.js` (where middleware gets applied)
4. `src/config/redis.js` (existing Redis client if present)
5. `src/app.js` (middleware registration)

**The task description:**
```
Add Redis-backed rate limiting to this Node.js application.

REQUIREMENTS:
- Unauthenticated requests: 100 per 15-minute window per IP
- Authenticated requests: 1,000 per 15-minute window per user ID (from JWT)
- All responses must include headers: X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset
- Rate limit violations: 429 status, body {error: "Too Many Requests", retryAfter: <timestamp>}
- Redis-backed using the existing client in src/config/redis.js
- Multi-instance safe (use Redis atomic operations, not in-memory state)

CONSTRAINTS:
- Do not modify src/middleware/auth.js or the authentication logic
- Follow the same middleware pattern as the existing auth middleware (see reference)
- The rate limit middleware should be applied in src/routes/index.js after auth middleware

FILES TO CREATE OR MODIFY:
- Create: src/middleware/rateLimit.js (the middleware)
- Modify: src/routes/index.js (apply the middleware)
- Modify: src/config/redis.js only if the existing Redis client needs adjustment for rate limiting operations

SUCCESS CRITERION:
- All public routes return rate limit headers
- Exceeding the limit returns 429 with the specified body format
- The existing auth middleware tests still pass
- Rate limit state persists across multiple app instances (Redis, not memory)
```

This is the complete task description. Notice: specific numbers, specific header names, specific error format, explicit constraints, explicit file scope, explicit success criteria.

---

**Phase 4: Execution and review**

GLM-5.2 executes the task. What to expect:

The model will likely:
- Create `src/middleware/rateLimit.js` with the middleware implementation
- Show the `src/routes/index.js` modification
- Potentially show a Redis client adjustment if needed

**Immediate review checklist (L08's output review applied):**

1. Does `rateLimit.js` follow the same structure as `auth.js`? If not — did it explain why it deviated, and is the deviation justified?
2. Are the Redis operations atomic? (Look for `MULTI`/`EXEC` or Lua scripts for the increment-and-expire pattern)
3. Are the header values calculated correctly? (X-RateLimit-Remaining should decrease, X-RateLimit-Reset should be a future timestamp)
4. Does the `routes/index.js` modification apply rate limiting before or after auth? (Should be before auth for unauthenticated limits, or after auth for authenticated limits — this is an architectural decision that should match the requirements)
5. Were any files touched that weren't in the scope? (Scope constraint check from L08)

If any check fails — targeted follow-up using the specific issue, not a full re-run.

---

**Phase 5: Iteration and refinement**

First-pass output rarely requires zero iteration. The most common issues:

**Issue type 1: Pattern drift**
The generated middleware doesn't quite follow the existing pattern. Targeted fix:
*"The middleware in rateLimit.js calls next() differently than auth.js — auth.js calls next(err) for errors, but rateLimit.js returns res.status(429).json(). Update rateLimit.js to follow the same error propagation pattern as auth.js."*

**Issue type 2: Edge case gap**
The implementation doesn't handle an edge case you identified.
*"The current implementation doesn't handle the case where Redis is unavailable — the middleware throws an uncaught error. Add error handling: if Redis is unavailable, log the error and allow the request through (fail open). This is the appropriate behavior for rate limiting when the backing store is down."*

**Issue type 3: Integration specifics**
The route application order needs adjustment.
*"The rate limit middleware is being applied before the auth middleware in routes/index.js. Update the order: auth middleware first, then rateLimit — so the rate limit middleware can access req.user.id for authenticated rate limits."*

Each iteration is a targeted task description, not a "please fix this" — the same discipline from L08.

---

**Phase 6: Cost accounting (after the workflow)**

Looking back at this workflow:

- Phase 2 (orientation): no GLM-5.2 cost — you read the files yourself
- Phase 3-4 (main task): ~50K input tokens (context), ~3K output tokens, High mode (~6K thinking tokens) = $0.07 + $0.013 + $0.026 = ~$0.11
- Phase 5 (two iterations): ~15K input each, ~1K output each, High mode = ~$0.07 total

Total for a multi-file security feature addition: approximately $0.18.

The same task on Claude Opus 4.8 at $15/million input: ~$0.75 for the main task, ~$0.25 for iterations = ~$1.00. The open-weight advantage on this single task: about $0.82. Across 30 such tasks per month: ~$24.60 in savings. Across a full development team: the savings compound quickly.

---

**What this workflow reveals**

The orientation phase (Phase 2) is the discipline that makes the execution phase (Phase 4) reliable. Developers who skip orientation generate output that requires more iterations. The iteration cost typically exceeds the orientation time saved.

The task description quality (Phase 3) is the single biggest determinant of first-pass output quality. A well-specified task with five components (from L08) consistently outperforms a vague request regardless of the model.

The review checklist (Phase 4) is what makes the output safe to ship rather than just plausible. GLM-5.2's confident, direct output style means a wrong answer looks exactly like a right answer unless you read it carefully.

---

**The mindset:**

A real project workflow isn't a sequence of techniques — it's a discipline. Each phase serves a specific purpose: orientation prevents rework, task description quality determines first-pass quality, targeted iteration closes specific gaps, and review converts plausible output into shippable output. The Module 2 skills each address one phase of this workflow. Running them together is what makes the compound effect visible.

---

## 🎙️ Audio Script

*"Five lessons of Module 2 in isolation. This lesson shows them running together on something real: adding Redis-backed rate limiting to a Node.js application's public API.*

*Phase one: task identification and scoping. Before opening any AI tool. 100 requests per 15-minute window for unauthenticated, 1,000 for authenticated. Specific headers. 429 format. Redis-backed for multi-instance. No changes to auth. That specificity is what converts 'add rate limiting' into a task GLM-5.2 can execute precisely.*

*Phase two: codebase orientation. Read the files the task will touch before writing the task description: the existing middleware pattern to follow, the Redis client setup, where middleware gets registered. Five to ten minutes. This determines whether the output integrates cleanly or requires significant rework. Rework costs more than orientation.*

*Phase three: context and prompt construction. Access path: Z.ai API via Cursor for the file referencing. Thinking mode: High — security-relevant, multiple integration points, worth the cost increase; not Max because rate limiting is well-understood and High is sufficient. Context structure: task description first, auth middleware reference second, routes file, Redis config, app registration. The full task description with five components: requirements, constraints, file scope, success criterion.*

*Phase four: execution and review. Immediate checklist: does the new middleware follow the existing pattern? Are Redis operations atomic? Are headers calculated correctly? Does the route order match the requirements? Were any out-of-scope files touched?*

*Phase five: targeted iteration. Pattern drift — 'update rateLimit.js to follow the same error propagation pattern as auth.js.' Edge case gap — 'if Redis is unavailable, fail open.' Each iteration is a targeted task description.*

*Phase six: cost accounting. Main task at High mode: approximately $0.11. Two iterations: approximately $0.07. Total for a multi-file security feature: about $0.18. Same task on Claude Opus: approximately $1.00. Across 30 such tasks per month: $24.60 in savings.*

*The orientation prevents rework. The task description determines first-pass quality. The review converts plausible output into shippable output. Running them together is what makes the compound effect visible."*

---

## 🖥️ Visual Guide

**Screen 1:** The six-phase workflow as a pipeline — Scope → Orient → Construct → Execute → Iterate → Account — with the Module 2 lesson feeding each phase.

**Screen 2:** The rate limiting task description — annotated with the five components (task, constraints, success criterion, context, scope boundary).

**Screen 3:** Phase 2 orientation — the five files identified, what to extract from each, 5-10 minute investment shown against the rework it prevents.

**Screen 4:** Phase 4 review checklist — five specific checks for the rate limiting output, each tied to a specific failure mode.

**Screen 5:** Phase 5 iteration — three issue types with targeted follow-up task descriptions.

**Screen 6:** Phase 6 cost accounting — the math for this specific workflow, compared to closed frontier, projected to 30 tasks/month.

**Screen 7:** *"Each phase serves a purpose."* Pause. *"Running them together is what makes the compound effect visible."*

---

## 💪 Exercise — The Full Workflow

**This exercise is the lesson.** Take a real task from your current work and run the full six-phase workflow.

**Phase 1:** Write the complete task description with all five components before touching any AI tool.

**Phase 2:** Identify and read every file the task will touch. Extract the patterns you need to follow.

**Phase 3:** Construct the full context in hierarchical order. Choose your access path and thinking mode with explicit reasoning.

**Phase 4:** After GLM-5.2 executes, run your review checklist before accepting any output.

**Phase 5:** If iteration is needed, write targeted task descriptions — not vague "please fix this" requests.

**Phase 6:** Calculate what the workflow cost and what it would have cost on your previous model. Note the difference.

**The Decision Moment:** After completing the full workflow once, which phase had the most impact on output quality? That's the phase most worth investing in on every future task.

---

## ✅ Quiz

**Question 1:** Why does the scoping phase happen before opening any AI tool?

- A) GLM-5.2 requires a scope document as input before it will execute — the API call fails without prior scope definition
- B) A vague task description produces generic output; writing "add Redis-backed rate limiting with these specific thresholds, headers, error format, no changes to auth" before touching the tool produces output that can be executed precisely rather than interpreted ✅
- C) Opening the AI tool before scoping triggers a more expensive billing tier — early access to the interface counts as a separate session with higher per-token costs
- D) Scoping must be approved by the team before any AI-assisted development begins — this is a professional development standard, not a technical requirement

**Question 2:** What specific information does the codebase orientation phase extract, and why does it prevent rework?

- A) The total line count and complexity score — these metrics tell GLM-5.2 how much output to generate to match the existing codebase proportions
- B) The existing middleware pattern and Redis client setup — knowing the pattern to follow prevents the model from generating code that's technically correct but structurally inconsistent with the codebase; rework to fix structural inconsistency costs more than the 5-10 minutes of orientation ✅
- C) The complete list of all dependencies in package.json — knowing available libraries prevents GLM-5.2 from recommending libraries not already installed
- D) The git history of recently modified files — knowing what changed recently helps GLM-5.2 avoid conflicts with concurrent development work

**Question 3:** Why is High mode appropriate for the rate limiting task rather than Max mode?

- A) High mode is always appropriate for middleware tasks — the task category determines the mode, not the specific complexity
- B) Rate limiting is a security-relevant task with multiple integration points that justifies extended reasoning — but it's not a novel problem, the implementation decisions are standard, and High mode is sufficient; Max mode would add cost without meaningful quality improvement for a well-understood problem ✅
- C) Max mode is not available for tasks involving Redis — the thinking mode is restricted based on the libraries and frameworks involved in the task
- D) High mode produces shorter output — and middleware implementations should be concise, making High mode the appropriate choice over Max's more verbose output

**Question 4:** What does the immediate review checklist check that GLM-5.2's confident output style makes necessary?

- A) Spelling and grammar — the review catches language errors that the model's direct style tends to overlook
- B) That the output is shippable rather than merely plausible — GLM-5.2's confident, direct outputs mean a wrong answer looks exactly like a right answer unless you specifically check whether Redis operations are atomic, headers are calculated correctly, route order matches requirements, and scope constraints were respected ✅
- C) That the model cited its sources — AI-generated code must include attribution to the patterns and libraries it referenced
- D) Token count — the review confirms the output is within the cost budget before accepting it

**Question 5:** Why should Phase 5 iteration use targeted task descriptions rather than vague "please fix this" requests?

- A) Vague requests trigger a billing penalty — non-specific follow-ups are charged at a higher rate than targeted task descriptions
- B) The same discipline from L08 applies to iteration: a specific issue with a specific desired outcome produces a targeted fix; "please fix this" produces a general re-attempt that may solve the stated issue while introducing new ones ✅
- C) GLM-5.2 cannot process vague requests — the model requires specific syntax for follow-up requests to understand that the previous output is being referenced
- D) Targeted descriptions reduce iteration count — more specific requests use more tokens, which makes GLM-5.2 work harder and produce better output in fewer turns

**Question 6:** In the cost accounting for this workflow, what does the comparison to Claude Opus 4.8 demonstrate?

- A) That GLM-5.2 is always cheaper — the comparison proves open-weight models are economically superior to closed models for all professional development tasks
- B) That the per-task cost difference is small in isolation (~$0.82) but compounds significantly across a development workflow (30 similar tasks = ~$24.60/month) — making the cost advantage structural rather than marginal at scale ✅
- C) That High mode is never worth using — the cost savings from using default mode across both models would have been even larger
- D) That self-hosting is required to realize meaningful savings — the managed API path leaves most of the cost advantage unrealized

**Question 7:** What is the core lesson about the relationship between phases in this workflow?

- A) Each phase is independent — the phases can be reordered or skipped based on time pressure without affecting output quality
- B) Each phase serves a specific purpose that the others depend on — orientation prevents rework, task description quality determines first-pass quality, review makes output shippable; skipping any phase shifts its costs to a later phase rather than eliminating them ✅
- C) The execution phase is the only phase that matters — investing in the other phases is optional optimization rather than necessary discipline
- D) The cost accounting phase is the most important — understanding the economics of each workflow is what drives decisions about when to use GLM-5.2 vs alternatives

---

## 🔑 Key Takeaways

- Six-phase workflow: Scope (before any AI tool) → Orient (read relevant files) → Construct (context + task description) → Execute (run + immediate review) → Iterate (targeted fixes) → Account (cost check)
- Scoping converts a vague request into an executable task — specificity at Phase 1 determines quality at Phase 4
- Orientation (5-10 min) prevents rework that costs more time than it saves — extract the existing pattern and infrastructure before constructing the task
- Thinking mode for security-relevant multi-file tasks: High (not Max — rate limiting is well-understood, High is sufficient)
- Immediate review checklist: pattern followed, Redis operations atomic, headers correct, route order correct, scope respected
- Targeted iteration beats vague re-requests — each follow-up is a specific task description addressing a specific gap
- Cost for a complete multi-file security feature: ~$0.18 vs ~$1.00 on Claude Opus — advantage compounds across 30 tasks/month

---

## ➡️ Next Lesson

**Lesson 11 — Module 2 Capstone: Your GLM-5.2 System**

*"Ten lessons of the GLM-5.2 deep dive. Lesson 11 integrates everything into a personal system — your access path configured, your cost strategy written, your prompting patterns calibrated, your workflow documented. The capstone that turns ten lessons of knowledge into operational infrastructure."*
