# MastermindAI — Replit Mastery
## Module 2 — Lesson 10
### "Module 2 Capstone — Your Agent Workflow System"

---

## 🎯 Goal

By the end of this lesson your Agent workflow system is documented and operational — Design Mode discipline encoded, debugging procedure documented, database patterns established, cost controls configured. The core idea: Module 2's four capabilities only compound when they're encoded in a workflow system rather than held as separate techniques. A workflow system runs every session; separate techniques apply only when you remember them.

---

## 📖 Lesson Text

**Module 2 gave you four capabilities: Design Mode as a cost-efficiency discipline (L6), systematic debugging (L7), database setup and persistence (L8), and cost management (L9). Each alone is valuable. Together, as a workflow system, they produce the economics that make serious Replit development sustainable — professional-grade apps without the bill shock that drives most users away.**

---

**What Module 2 built**

**Lesson 6** gave you Design Mode as a workflow discipline — the principle that visual confirmation in cheap text exchanges is always better than visual discovery in expensive code iterations. The six-element description format and three-outcome approval workflow.

**Lesson 7** gave you systematic debugging — the four-element bug report, console error access, pre-debug isolation, rollback-before-debug, and the diagnose-before-fix instruction. The hierarchy from rollback (cheapest) to Power mode bug report (expensive).

**Lesson 8** gave you database setup — when to move from localStorage to PostgreSQL, schema specification with the four questions (entities, attributes, relationships, queries), environment variables in Secrets, and the review-before-data discipline.

**Lesson 9** gave you cost management — how effort-based billing works, the four drivers of excessive consumption, spending controls, session planning, deployment cost management, and the monthly routine.

---

**The Agent workflow system: six components**

**Component 1 — Pre-session checklist**

Run through this before every Agent session:

```
PRE-SESSION CHECKLIST

[ ] Spending limit configured and alerts set
[ ] Usage dashboard checked — how much of this month's credits remain?
[ ] Session plan written:
    - Changes I'll make this session: [list]
    - Mode for each: [Lite/Power for each item]
    - Related changes to batch together: [groups]
[ ] Design Mode planned for any new UI elements
[ ] Specification written for any new feature (project/feature template)
```

**Component 2 — Design Mode decision rule**

```
DESIGN MODE DECISION RULE

ALWAYS use Design Mode for:
[Your specific list — e.g.: any new page or view, forms with 3+ fields,
dashboard layouts, navigation changes, any feature where layout matters]

CAN SKIP Design Mode for:
[Your specific list — e.g.: backend-only changes, single-element corrections,
text/color changes to existing elements]

In doubt: use Design Mode. The cost of an extra mockup exchange
is always less than the cost of a wrong build iteration.
```

**Component 3 — Debugging procedure**

```
DEBUGGING PROCEDURE

STEP 1: Can I roll back to fix this?
If the bug appeared after a recent Agent session →
  Check Version History, identify last working checkpoint,
  report the regression to Agent with specific context.

STEP 2: Is this an environment issue?
Shell: check package.json, env vars, API connectivity.
If shell reveals the issue → report the finding to Agent specifically.

STEP 3: Get the console error
Right-click preview → Inspect → Console → reproduce bug → copy error.

STEP 4: Write the four-element bug report
Action: [what specifically the user did]
Expected: [what should have happened]
Actual: [what happened instead]
Error: [console error or "no console error"]
Don't touch: [adjacent code that must not change]

STEP 5: Choose the mode
Simple single-file issue → Lite
Multi-file or requires codebase reasoning → Power

STEP 6: Add "diagnose before fix" for complex bugs
"Before making any code changes, analyze the root cause."
```

**Component 4 — Database and Secrets protocol**

```
DATABASE PROTOCOL

New project setup:
[ ] Create PostgreSQL database in workspace panel
[ ] Verify DATABASE_URL appears in Secrets
[ ] Write four-question schema specification
    (entities, attributes, relationships, queries)
[ ] Ask Agent to create schema and show CREATE TABLE SQL
[ ] Review SQL before inserting any data

Required in every schema:
- created_at (auto) and updated_at (auto) on every table
- NOT NULL where field is required for app function
- Appropriate indexes for specified query patterns

Secrets discipline:
All API keys, database URLs, and credentials → Secrets (padlock icon)
Tell Agent: "Use [KEY_NAME] from Secrets for [service]"
Never in code, never in comments
```

**Component 5 — Cost monitoring routine**

```
COST MONITORING ROUTINE

After each session (2 minutes):
[ ] Check usage dashboard — credits used this session
[ ] Note which tasks were most expensive
[ ] Identify any mode mismatches (Power used when Lite would have worked)

Monthly checkpoints:
At 50%: review most expensive sessions, confirm pattern is expected
At 75%: switch to Lite mode for non-critical changes
At 90%: essentials only until month resets

Deployment audit (monthly):
[ ] List active deployments
[ ] Are any Reserved VMs running for inactive projects?
[ ] Tear down or switch to Autoscale any unnecessary always-on deployments
```

**Component 6 — Course project build milestone**

With the workflow system in place, define the Module 2 milestone for your course project:

```
MODULE 2 MILESTONE: [Your project name]

Current state after Module 1: [what exists]

Module 2 goals:
1. Database: [move from localStorage to PostgreSQL / set up initial schema]
2. Feature: [one significant feature requiring Design Mode + database]
3. Bug: [resolve any outstanding issues using the debugging procedure]
4. Cost: [session plan and credit tracking]

Success conditions:
- [Feature X works correctly and data persists in PostgreSQL]
- [Module 2 session cost within $X of Module 1 cost despite more complex build]
```

---

**The two-week build cycle**

For ongoing development, the workflow produces a natural two-week cycle:

**Week 1:**
- Define features for the cycle using specification templates
- Design Mode for all new UI elements
- Build features in planned sessions
- Debugging using the procedure (not guessing)

**Week 2:**
- Test deployed features
- Fix any issues using the debugging procedure
- Review credit consumption and adjust mode usage
- Define features for the next cycle

This cycle produces predictable costs, predictable output, and avoidable debugging loops.

---

**The compounding return of the workflow system**

Each module builds on the previous ones' infrastructure:

- Module 1 (foundation) → Module 2 (workflow) → Module 3 (full-stack features) → Module 4 (advanced)
- The specification discipline from Module 1 reduces debugging need in Module 2
- The debugging procedure from Module 2 makes Module 3's more complex features correctable efficiently
- The database patterns from Module 2 give Module 3's authentication and multi-user features a solid foundation

The workflow system is not just for Module 2's scope. It runs throughout the course and beyond.

---

**The mindset:**

A workflow system converts intermittent good practice into consistent discipline. Without it, you apply the right technique when you remember and default to expensive shortcuts under pressure. With it, the pre-session checklist runs before you open Agent, the debugging procedure runs when something breaks, the cost routine runs after each session. The system runs whether or not you're thinking about it. That consistency is the compounding return.

---

## 🎙️ Audio Script

*"Module 2 gave you four capabilities: Design Mode discipline, systematic debugging, database setup, and cost management. Each alone is valuable. Together as a workflow system, they produce the economics that make serious Replit development sustainable.*

*Six system components. Pre-session checklist: spending limit checked, credits remaining, session plan written with mode for each change, Design Mode planned for new UI, specification ready. Design Mode decision rule: your specific list of always-use and can-skip — with the rule that when in doubt, use it. Debugging procedure: six steps from rollback to four-element bug report, with mode selection. Database protocol: setup checklist, schema requirements, Secrets discipline. Cost monitoring routine: after each session and monthly checkpoints at 50, 75, and 90 percent. And course project Module 2 milestone: define the goal with success conditions.*

*Two-week build cycle: Week 1 defines, designs, builds. Week 2 tests, fixes, reviews cost, defines next cycle. Predictable costs, predictable output, avoidable loops.*

*The compounding return: specification discipline from Module 1 reduces debugging need. Debugging procedure from Module 2 makes Module 3's complex features correctable. Database patterns give Module 3's auth and multi-user a solid foundation. The workflow runs throughout the course and beyond.*

*Workflow converts intermittent good practice into consistent discipline. The pre-session checklist runs before Agent. The debugging procedure runs when something breaks. The cost routine runs after each session. The system runs whether or not you're thinking about it."*

---

## 🖥️ Visual Guide

**Screen 1:** Module 2 capabilities assembled as a workflow — Design Mode → Build → Debug → Monitor — shown as a session lifecycle.

**Screen 2:** Pre-session checklist — the five items, shown as a reference card.

**Screen 3:** Debugging procedure — six steps in order, with the mode decision at Step 5.

**Screen 4:** Database protocol — setup, schema requirements, Secrets discipline.

**Screen 5:** Cost monitoring routine — after-session check and monthly checkpoint responses.

**Screen 6:** Two-week build cycle — Week 1 and Week 2 activities.

**Screen 7:** *"The system runs whether or not you're thinking about it."* Pause. *"That consistency is the compounding return."*

---

## 💪 Exercise — Build the System

**This exercise is the lesson.**

**Part 1 — Pre-session checklist:** Copy the pre-session checklist template and personalize it for your workflow. Add your course project name and adjust the items to match your actual setup.

**Part 2 — Design Mode rule:** Write your Design Mode decision rule — the specific feature types that always get Design Mode and those that can skip it. Make it specific enough to follow without judgment.

**Part 3 — Debugging procedure:** Copy and customize the six-step debugging procedure. For your course project specifically: what's your rollback threshold (when do you roll back vs debug)?

**Part 4 — Database milestone:** If your course project doesn't have a PostgreSQL database yet, set it up now. Write the schema specification, review the CREATE TABLE SQL, and confirm the database is connected.

**Part 5 — The Decision Moment:** Run the two-week build cycle for your course project. At the end of Week 2, check your total credit consumption for Module 2's work. How does it compare to Module 1? If Module 2 cost significantly more despite using the workflow system, identify which component wasn't running consistently — that's the component to reinforce.

---

## ✅ Quiz

**Question 1:** What is the primary functional advantage of encoding Module 2 techniques as a workflow system rather than remembering to apply them?

- A) Workflow systems are required by Replit's enterprise terms — individual users must document their workflows
- B) Consistent systems run under pressure; remembered techniques don't — under build pressure (tight deadline, complex bug, surprising cost), default habits take over; a pre-session checklist runs before you open Agent whether you're under pressure or not; a debugging procedure applies even when you're frustrated; system consistency produces the same quality under pressure as under ideal conditions ✅
- C) Workflow systems enable team coordination — other team members can follow documented procedures
- D) Systems produce audit trails — documented workflows make debugging history available

**Question 2:** Why is the "in doubt: use Design Mode" rule better than a precise rule that tries to specify every case?

- A) Precise rules are harder to remember — simple rules are always preferable
- B) The cost of an extra Design Mode exchange is always less than the cost of a wrong build iteration — the rule handles every edge case by defaulting to the cheaper option; a precise rule that tries to specify every situation will have gaps and judgment calls; defaulting to Design Mode for uncertain cases eliminates the gap; the small cost of unnecessary Design Mode sessions is always worth the avoided risk of a wrong-direction build ✅
- C) Replit requires Design Mode for all features above a certain complexity threshold
- D) Precise rules create analysis paralysis — spending time deciding whether to use Design Mode wastes more time than just using it

**Question 3:** What is the purpose of the "course project Module 2 milestone" component?

- A) Milestones are required for Replit's project management features — they enable the project dashboard
- B) A defined milestone with success conditions connects the abstract workflow system to concrete deliverable progress — without a milestone, you can follow the workflow correctly but still not make progress on the actual project; the milestone defines what Module 2's workflow practice is supposed to produce on your specific project ✅
- C) Milestones unlock additional Agent capabilities — completing milestones enables advanced features
- D) Milestones are used for billing — credit consumption is tracked per milestone rather than per session

**Question 4:** What does the two-week build cycle provide that ad-hoc building doesn't?

- A) Two-week cycles are required by Replit's project structure — the platform organizes projects into two-week sprints
- B) Predictable costs and predictable output — a weekly design-and-build phase followed by a weekly test-and-review phase creates a natural rhythm where expensive Agent work is planned in advance, testing catches issues before they compound, and cost review happens before overages accumulate; ad-hoc building produces variable costs and variable output with no natural correction point ✅
- C) Two-week cycles enable team coordination — different team members work in different weeks
- D) The cycle reduces Agent computational overhead — planned sessions use Agent more efficiently than unplanned sessions

**Question 5:** In the six-step debugging procedure, why is "diagnose before fix" at Step 6 rather than Step 1?

- A) Diagnosis is the most expensive debugging approach — it should be used only as a last resort
- B) Steps 1-5 address the most common and cheapest-to-resolve bug causes first — rollback (zero cost), shell diagnosis (no Agent cost), console error identification (free), four-element bug report in Lite mode; diagnose-before-fix adds a text exchange overhead that steps 1-5 don't; if simpler approaches resolve the bug, the overhead is unnecessary; the hierarchy orders by cost, applying cheaper approaches first ✅
- C) Agent performs better at diagnosis after steps 1-5 have been attempted — early context preparation improves diagnosis quality
- D) Step 6 can only be performed on Core and Pro plans — it requires a higher tier than Lite

**Question 6:** What specific course project activity should happen as part of the Module 2 milestone if localStorage was used in Module 1?

- A) Module 1 projects should be rebuilt from scratch with a PostgreSQL database — localStorage-based code cannot be migrated
- B) Moving from localStorage to PostgreSQL: create the database, write the schema specification (four questions: entities, attributes, relationships, queries), ask Agent to create the schema, review the CREATE TABLE SQL before any data migration, then have Agent update the app to use the database instead of localStorage — this is the natural Module 2 upgrade for any project that started with localStorage persistence ✅
- C) localStorage should remain alongside PostgreSQL — both persistence layers running in parallel improves reliability
- D) The localStorage-to-PostgreSQL migration requires a paid migration service — Agent cannot perform this conversion

**Question 7:** What is the core mindset this capstone teaches?

- A) The workflow system is a temporary scaffold — once Replit patterns are internalized, the documentation can be discarded
- B) Workflow converts intermittent good practice into consistent discipline — each Module 2 technique (Design Mode, debugging procedure, database protocol, cost monitoring) is most valuable when it runs every session rather than when you remember to apply it; the system is what makes consistent discipline possible, especially under pressure; the compounding return is the Module 3 and Module 4 builds that benefit from Module 2's infrastructure being reliably in place ✅
- C) The workflow system is the endpoint — completing Module 2 represents full Replit mastery
- D) Workflow systems require team coordination to be effective — individual developers benefit more from flexible, case-by-case decision making

---

## 🔑 Key Takeaways

- Module 2 built: Design Mode discipline (L6), systematic debugging (L7), database setup (L8), cost management (L9)
- Six workflow components: pre-session checklist, Design Mode decision rule, debugging procedure (6 steps), database protocol, cost monitoring routine, course project milestone
- Pre-session checklist: spending controls checked, credits reviewed, session plan written (list + mode + batching), Design Mode planned, specification ready
- "In doubt: use Design Mode" — extra mockup exchange always cheaper than wrong build iteration
- Six-step debugging: rollback → shell → console error → four-element report → mode selection → diagnose-before-fix (in order of cost)
- Database protocol: PostgreSQL setup + schema spec (4 questions) + CREATE TABLE review before data + Secrets for all credentials
- Cost monitoring: after-session check + monthly 50/75/90% responses + deployment audit
- Two-week build cycle: Week 1 (define, design, build) + Week 2 (test, fix, review cost, define next)
- System runs consistently under pressure; remembered techniques don't — that's the compounding value

---

## ➡️ Module 3 Preview

**Module 3 — Full-Stack Apps**

*"Agent workflow system complete. Module 3 goes to the full-stack layer: user authentication, multi-user data models, API design, external service integration, and deployment for real production use. The lessons that take your app from 'works for me' to 'works for anyone.'"*
