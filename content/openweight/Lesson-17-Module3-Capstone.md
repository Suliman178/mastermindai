# MastermindAI — Open-Weight AI Models Mastery
## Module 3 — Lesson 17
### "Module 3 Capstone — Your Open-Weight Model Portfolio"

---

## 🎯 Goal

By the end of this lesson your open-weight model portfolio is operational — every model you plan to use configured and tested, your routing table written and verified, and your update process established. The core idea: a routing table that exists only in your head produces inconsistent routing. A documented portfolio produces consistent, deliberate model selection every time.

---

## 📖 Lesson Text

**Module 3 gave you five model profiles and a comparative framework. This capstone converts that knowledge into a working multi-model system. The distinction between knowing the landscape and having a configured portfolio is the difference between thinking "I should probably use DeepSeek R1 for this reasoning task" and automatically routing reasoning tasks to DeepSeek R1 because it's in your workflow and the routing table says so.**

---

**What a model portfolio is**

A model portfolio is the multi-model extension of the single-model system you built in L11. Where L11 built a GLM-5.2 system, the portfolio extends that to cover your full open-weight toolkit:

**Portfolio component 1 — Configured access for each model you'll use**
Not all five families — just the ones relevant to your workflow and situation. Each one: access path chosen, API key or local installation set up, a test request confirmed working.

**Portfolio component 2 — The routing table**
Your personal mapping of task types to models, built in L16's exercise. Written down, not remembered. Accessible before every session.

**Portfolio component 3 — The update process**
Your documented procedure for evaluating new model releases against your portfolio. Who to watch, what to check, when to run personal evaluation.

**Portfolio component 4 — The cost tracking layer**
A lightweight record of which models you're using at what volume, checked monthly. This is how you catch routing drift — when you've been habitually using a more expensive model for tasks your routing table assigns to a cheaper one.

---

**Building Component 1: which models to configure**

Not everyone needs all five model families in their portfolio. Start from your routing table (built in L16) and configure only the models that appear in it.

**Minimum viable portfolio for most developers:**
- **Local tier:** Qwen 8B or Llama 4 Scout via Ollama — zero marginal cost for routine tasks
- **GLM-5.2:** your primary coding and agentic workflow model (Module 2 system already built)
- **DeepSeek R1 or V4 Pro:** for complex reasoning tasks where visible chain-of-thought or strong general reasoning matters

Three models covers the majority of professional workflows. Add Kimi K2 if document synthesis is a significant part of your work. Add Llama fine-tuned variants if domain specialization is needed.

**Configuration checklist for each model:**
- [ ] Access path chosen (API direct / third-party provider / local)
- [ ] API key set in environment or local installation verified
- [ ] Test request sent and response confirmed
- [ ] Cost estimate calculated for your expected usage volume
- [ ] Model added to Cursor, Claude Code, or your primary tool if applicable

---

**Building Component 2: the routing table (finalized)**

Take the routing table from L16's exercise and finalize it with two additions:

**Add a "default model" column:** when a task doesn't clearly fit any specific category, which model runs? Having a named default prevents decision overhead on ambiguous tasks. For most developers, GLM-5.2 is the right default — it covers the widest range of coding and professional tasks adequately.

**Add a "confidence level" column:** how confident are you that this routing decision is correct based on personal evaluation? Low confidence rows are candidates for personal evaluation before committing to them.

Example finalized routing table:

| Task type | Model | Reason | Confidence |
|---|---|---|---|
| Multi-file agentic coding | GLM-5.2 | Agentic training, 1M context | High (tested) |
| Complex debugging, novel algorithms | DeepSeek R1 | Visible reasoning chain | Medium (needs eval) |
| Boilerplate, docs, simple Q&A | Local Qwen 8B | Zero cost, adequate quality | High (tested) |
| Research paper synthesis (5+ docs) | Kimi K2 | Document synthesis training | Low (untested) |
| Ambiguous / doesn't fit categories | GLM-5.2 | Covers most cases adequately | — (default) |

Low-confidence rows are your first personal evaluation queue — run those before relying on the routing.

---

**Building Component 3: the update process**

The open-weight landscape releases new models roughly every 2-4 weeks from the major labs. Your update process should filter that volume down to the decisions that actually matter for your portfolio.

**The filter:**

Step 1 — Does it come from a lab in your portfolio? (Z.ai, DeepSeek, Qwen, Moonshot, Meta)
If no → ignore unless you're actively expanding the portfolio.

Step 2 — Does it claim improvements in a task domain you route tasks to?
If no → ignore.

Step 3 — Is there independent evaluation available?
If no → wait. Don't update portfolio based on lab-only benchmarks.

Step 4 — Does the independent evaluation suggest meaningfully better performance on your specific task types?
If no → ignore. Marginal improvements don't justify routing disruption.
If yes → run personal evaluation on 10 representative tasks.

Step 5 — Does personal evaluation confirm the improvement?
If yes → update the affected routing table rows.
If no → keep current routing. Your personal evaluation outweighs any published benchmark.

**Who to watch for updates:**
- Artificial Analysis (artificialanalysis.ai) — independent model evaluations
- The specific labs' official announcement channels
- LiveCodeBench for coding-specific evaluations
- Hugging Face Open LLM Leaderboard for general capability tracking

**Frequency:** check once a week is adequate for most workflows. Don't check daily — the signal-to-noise ratio in daily AI news is low.

---

**Building Component 4: cost tracking**

A lightweight monthly cost check. Not accounting-level precision — a directional view of whether your routing is working as intended.

**The check:**
1. Look at your Z.ai dashboard, DeepSeek API dashboard, and any other API dashboards for the past month
2. For each model: total tokens consumed × price per token = actual cost
3. Compare to your expected cost from the cost estimates in Component 1
4. Flag any model where actual usage is more than 2x the expected usage — that's routing drift

**Routing drift** is the most common failure mode in multi-model systems: you configured GLM-5.2 as the default and it's now running tasks your routing table assigned to the local Qwen tier. The cost tracking catches this before it compounds.

---

**The system test**

Once all four components are built, run one full week of real work through the portfolio:

- Every task that comes up: which row in the routing table does it match? Route accordingly.
- Any task that doesn't fit: does it reveal a gap in the routing table?
- At the end of the week: did the portfolio run automatically, or did you make decisions outside the routing table?

The goal: by the end of the test week, the routing table should feel like a reflexive decision rather than a deliberate consultation. Tasks match rows. Models run. Cost stays in line.

---

**The portfolio as a living system**

A well-built portfolio gets more precise over time, not more complex. Each routing decision confirmed by personal evaluation increases your confidence in that row. Each gap discovered reveals a row to add. Each cost tracking check confirms the routing is working or reveals drift to correct.

After three months of use, your portfolio should be:
- Narrower (you've dropped models that didn't justify their complexity)
- More confident (more rows have been personally evaluated)
- More precise (routing rules are more specific based on what you've learned about each model's actual behavior on your tasks)

That's the compound return on the Module 3 investment.

---

**The mindset:**

A portfolio is how you navigate a landscape. Without it, you're making model selection decisions from scratch on every task — burning cognitive overhead that belongs on the work, not the tooling. With it, the tooling is infrastructure: it runs in the background, routes correctly by default, updates when the landscape changes, and costs what you expected. That's the operational state this capstone is building toward.

---

## 🎙️ Audio Script

*"Module 3 gave you five model profiles and a comparative framework. This capstone converts that into a working portfolio. The distinction between knowing the landscape and having a configured portfolio is the difference between thinking you should probably use DeepSeek R1 for this reasoning task and automatically routing reasoning tasks to DeepSeek R1 because it's in your routing table.*

*Four portfolio components. Configured access for each model you'll use — not all five families, just the ones in your routing table. API key set, test request confirmed, cost estimate calculated. The routing table — finalized with a default model column and a confidence column. Low-confidence rows are your personal evaluation queue. The update process — a five-step filter that reduces the constant stream of new model releases to the specific decisions that actually affect your portfolio. And cost tracking — a monthly check that catches routing drift before it compounds.*

*The minimum viable portfolio for most developers: local Qwen or Llama via Ollama for zero-cost routine tasks, GLM-5.2 for agentic coding, DeepSeek R1 or V4 Pro for complex reasoning. Three models cover the majority of professional workflows.*

*The update process. Does it come from a lab in your portfolio? Does it claim improvements in a task domain you route to? Is there independent evaluation? Does the evaluation suggest meaningful improvement on your task types? Does personal evaluation confirm it? Five filters. Most new releases don't pass all five. The ones that do get tested and may update the routing table.*

*Cost tracking: monthly, directional. Look at actual token consumption per model. Flag anything 2x over expected — that's routing drift. Routing drift is the most common failure mode in multi-model systems.*

*System test: one full week of real work through the portfolio. Every task matches a routing table row. By the end of the week, routing should feel reflexive, not deliberate.*

*A portfolio is how you navigate a landscape. Without it, model selection is overhead on every task. With it, it's infrastructure that runs in the background."*

---

## 🖥️ Visual Guide

**Screen 1:** The gap — routing table in head (inconsistent) vs routing table documented (consistent) — shown as decision quality over time.

**Screen 2:** Four portfolio components — Configured Access, Routing Table, Update Process, Cost Tracking — as the four operational layers.

**Screen 3:** Minimum viable portfolio — three-model setup for most developers — with the logic for adding Kimi or Llama variants.

**Screen 4:** Finalized routing table with default model and confidence columns — showing the evaluation queue logic.

**Screen 5:** The five-step update filter — shown as a decision tree that most new releases don't pass.

**Screen 6:** Routing drift detection — expected vs actual cost per model — the monthly check that catches silent failures.

**Screen 7:** *"Infrastructure that runs in the background."* Pause. *"That's the operational state this capstone builds."*

---

## 💪 Exercise — Build the Portfolio

**This exercise is the lesson.** Complete all four portfolio components before moving to Module 4.

**Part 1:** Identify which models appear in your routing table from L16. For each, complete the configuration checklist. Don't move forward until every model in your routing table has a confirmed working test request.

**Part 2:** Finalize your routing table with the default model column and confidence column. Identify your lowest-confidence rows — these are your personal evaluation queue.

**Part 3:** Document your update process. Who do you watch for new releases? What are your five filter steps? Write them down where you'll see them when a new model generates buzz.

**Part 4:** Set up lightweight cost tracking. Where will you check monthly — API dashboards, a simple spreadsheet, a notes file? Establish the habit before you need it.

**Part 5 — The Decision Moment:** Run one full week of real work through the portfolio. At the end of the week: how many times did you consult the routing table vs deviate from it? Every deviation is either a routing table gap to fill or a drift to correct.

---

## ✅ Quiz

**Question 1:** What is the operational difference between knowing which model to use and having a documented routing table?

- A) There is no operational difference — knowledge and documentation produce identical outcomes when the developer is experienced
- B) Knowledge requires deliberate recall at every decision point, producing inconsistent routing; a documented routing table runs automatically without decision overhead, producing consistent model selection by default ✅
- C) Documentation produces lower quality routing decisions because it can't account for task nuances that an experienced developer's judgment would catch
- D) Knowledge is more flexible — a routing table locks in decisions that may not be optimal for every specific task instance

**Question 2:** Why should the minimum viable portfolio be three models rather than all five families?

- A) Using more than three models violates API rate limits for most providers — three is the maximum supported by standard API tiers
- B) Complexity has a real cost — configuring, maintaining, and routing across models that don't appear in your routing table adds overhead without benefit; starting with the three models that cover most workflows reduces that cost while capturing most of the open-weight advantage ✅
- C) Three models is the maximum that can be integrated into Cursor and Claude Code simultaneously — additional models require separate tooling
- D) The other two model families are inferior — Kimi K2 and Llama are only added when the three core models fail, which rarely occurs in practice

**Question 3:** What is "routing drift" and why does the monthly cost check catch it?

- A) Routing drift is when a model's capability degrades over time as the provider updates it — the cost check reveals quality degradation through increased token consumption on tasks that previously required fewer tokens
- B) Routing drift is when actual model usage diverges from the routing table — a model configured as the default runs tasks assigned to a cheaper tier because routing decisions are made without consulting the table; the cost check flags when actual consumption is 2x the expected amount for any model ✅
- C) Routing drift is the gradual shift in benchmark rankings that makes routing decisions stale — the monthly check prompts re-evaluation of routing decisions against current benchmarks
- D) Routing drift occurs when API pricing changes without notice — the cost check detects price changes before they become significant

**Question 4:** What is the role of the confidence column in the finalized routing table?

- A) It indicates the model's benchmark confidence score — how certain the model is about its outputs on that task type
- B) It tracks how much personal evaluation has been done on each routing decision — low-confidence rows are candidates for personal evaluation before the routing is relied upon; high-confidence rows have been tested and confirmed ✅
- C) It records how long each routing decision has been in place — older decisions have higher confidence regardless of testing
- D) It reflects the model provider's reliability score — confidence correlates with the provider's documented uptime percentage

**Question 5:** At which step in the five-step update filter do most new open-weight model releases get eliminated?

- A) Step 5 (personal evaluation doesn't confirm improvement) — most models that pass the earlier filters fail personal evaluation on actual tasks
- B) Steps 1-3 (not from a portfolio lab, no improvement in relevant domains, or no independent evaluation available) — the majority of releases are filtered out before requiring personal evaluation
- C) Step 4 (independent evaluation doesn't suggest meaningful improvement) — independent evaluators consistently find that most new releases offer only marginal improvements
- D) Step 2 (doesn't claim improvements in relevant domains) — most new releases are incremental general improvements that don't specifically target the task domains in a typical developer's routing table ✅

**Question 6:** What does a well-maintained portfolio look like after three months of use, compared to when it was first built?

- A) More complex — three months of use reveals more task types that need routing rules, making the portfolio larger and more comprehensive over time
- B) Narrower, more confident, and more precise — models that didn't justify complexity have been dropped, more rows have been personally evaluated and confirmed, and routing rules have been refined based on actual behavior observed ✅
- C) Identical — a well-built initial portfolio requires no changes during the first year of use
- D) Replaced — after three months the landscape changes enough that the portfolio should be rebuilt from scratch rather than updated incrementally

**Question 7:** What is the core mindset this lesson teaches about a model portfolio?

- A) A portfolio is a collection of tools — the more models configured, the more capable the portfolio
- B) A portfolio is infrastructure — it runs in the background routing tasks correctly by default, updates when the landscape changes, and costs what was expected; the goal is not a large collection of models but a system where model selection requires no cognitive overhead ✅
- C) A portfolio is a competitive advantage — having more models configured than competitors produces better business outcomes
- D) A portfolio is temporary — as AI models converge in capability, model-specific routing will become unnecessary and a single general-purpose model will handle all tasks

---

## 🔑 Key Takeaways

- A portfolio extends the single-model system (L11) to a multi-model system — the same discipline applied to the full open-weight toolkit
- Four components: Configured Access (only models in your routing table, each tested), Routing Table (finalized with default model and confidence columns), Update Process (five-step filter reducing new releases to actionable decisions), Cost Tracking (monthly check for routing drift)
- Minimum viable portfolio: local Qwen/Llama (zero-cost tier), GLM-5.2 (agentic coding default), DeepSeek (complex reasoning) — three models cover most workflows
- Confidence column identifies personal evaluation queue — low-confidence rows get tested before being relied upon
- Five-step update filter: portfolio lab? → relevant domain? → independent eval? → meaningful improvement? → personal eval confirms? — most releases don't pass
- Routing drift: actual usage diverging from routing table; monthly cost check catches it before it compounds
- Portfolio compounds over time: narrower (dropped unused models), more confident (more rows tested), more precise (rules refined from observed behavior)

---

## ➡️ Next Lesson

**Lesson 18 — The OpenAI-Compatible API Pattern: One Integration, Every Model**

*"Module 3 complete. Module 4 goes technical — the infrastructure layer that makes the routing table executable in code. Lesson 18 starts with the insight that makes the whole module possible: the OpenAI-compatible API format used by Z.ai, DeepSeek, Moonshot, and third-party providers means a single integration pattern reaches every model in your portfolio. Write it once, route to any model."*
