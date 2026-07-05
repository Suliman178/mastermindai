# MastermindAI — Open-Weight AI Models Mastery
## Module 4 — Lesson 21
### "Module 4 Capstone — Your Production Integration"

---

## 🎯 Goal

By the end of this lesson your production integration is running — routing table configured and tested, fallback defined, observability logging, and cost tracking connected. The core idea: the four technical patterns from Module 4 only compound when they run together. A routing table without fallback is brittle. Fallback without observability is invisible. This capstone wires them into a single working system.

---

## 📖 Lesson Text

**Three technical lessons. L18 gave you the OpenAI-compatible routing pattern. L19 gave you the self-hosting decision framework. L20 gave you the production patterns. This capstone integrates them: one complete integration, all patterns running, cost tracked, failures handled.**

---

**The production integration checklist**

Before declaring the integration complete, verify each item:

**Routing layer (from L18):**
- [ ] ROUTING_TABLE configured with all models in your portfolio
- [ ] route_to_model function implemented and tested
- [ ] All API keys in environment variables, not hardcoded
- [ ] `.env` added to `.gitignore`
- [ ] Test request sent to each provider: response confirmed, usage field present

**Reliability layer (from L20 Pattern 3):**
- [ ] Fallback defined for each primary task type
- [ ] Fallback tested: primary failure triggers fallback correctly
- [ ] Fallback triggers logged with task_type, error, and fallback_used fields
- [ ] Fallback quality documented: what degrades when fallback runs

**Observability layer (from L20 Pattern 4):**
- [ ] Every route_to_model call logs: request_id, task_type, model, provider, duration, status
- [ ] Token counts extracted from response.usage and logged per request
- [ ] Error logging captures error type and message without exposing sensitive content
- [ ] Log destination configured (stdout for development, log aggregation for production)

**Cost tracking layer:**
- [ ] Monthly API dashboard check scheduled (calendar reminder or monitoring alert)
- [ ] Per-model cost calculated from token logs and pricing
- [ ] Routing drift detection: alert if any model's actual usage exceeds 2x expected

**Concurrency layer (from L20 Pattern 1 — if applicable):**
- [ ] Task queue configured if application has concurrent users
- [ ] Worker processes running and processing queue
- [ ] Queue depth monitored (alerts if queue grows unexpectedly)

**Streaming layer (from L20 Pattern 2 — if applicable):**
- [ ] Streaming implemented for user-facing endpoints where latency matters
- [ ] Streaming tested with each provider in the routing table
- [ ] Fallback handles streaming failure gracefully (falls back to non-streaming if stream fails)

---

**The integration test**

Once all checklist items are complete, run the integration test:

**Test 1 — Happy path across all task types:**
Send one request through each task type in your routing table. Verify:
- Each request routes to the correct provider
- Each response arrives successfully
- Each request appears in the observability logs with correct metadata
- Token counts appear in the usage field

**Test 2 — Fallback trigger:**
Temporarily use an invalid API key for your primary model. Send a request. Verify:
- The primary fails with an appropriate error
- The fallback triggers automatically
- The fallback log entry appears with the correct fields
- The user receives a response (even if from the fallback model)
- The original API key is restored after testing

**Test 3 — Cost validation:**
After running 10-20 test requests, look at your API provider dashboards. Verify:
- Token counts in your logs match the provider's reported usage within 5%
- The cost per request matches your estimates from L09

**Test 4 — Concurrent load (if applicable):**
If you've implemented a task queue, send 10 concurrent requests and verify:
- All requests are queued and processed without errors
- No request blocks another
- Queue depth and worker activity are visible in your monitoring

---

**The complete integration in a single file**

For reference, a minimal but complete production integration combining all patterns:

```python
import os
import logging
import time
from datetime import datetime
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

# ─── Routing Table ───────────────────────────────────────────────────────────
ROUTING_TABLE = {
    "agentic_coding": {
        "base_url": "https://api.z.ai/v1",
        "api_key": os.environ["ZAISAPI_KEY"],
        "model": "glm-5.2"
    },
    "complex_reasoning": {
        "base_url": "https://api.deepseek.com",
        "api_key": os.environ["DEEPSEEK_API_KEY"],
        "model": "deepseek-reasoner"
    },
    "routine_tasks": {
        "base_url": "http://localhost:11434/v1",
        "api_key": "ollama",
        "model": "qwen3:8b"
    }
}

FALLBACK_TABLE = {
    "agentic_coding": "complex_reasoning",
    "complex_reasoning": "agentic_coding",
    "routine_tasks": "agentic_coding"
}

DEFAULT_TASK_TYPE = "agentic_coding"

# ─── Core Routing Function ───────────────────────────────────────────────────
def _call_model(task_type: str, messages: list, **kwargs) -> tuple[str, dict]:
    """Returns (response_text, usage_dict)"""
    config = ROUTING_TABLE[task_type]
    client = OpenAI(base_url=config["base_url"], api_key=config["api_key"])
    response = client.chat.completions.create(
        model=config["model"], messages=messages, **kwargs
    )
    usage = {
        "prompt_tokens": response.usage.prompt_tokens,
        "completion_tokens": response.usage.completion_tokens,
        "total_tokens": response.usage.total_tokens
    }
    return response.choices[0].message.content, usage

# ─── Production Route Function (with fallback + observability) ───────────────
def route(task_type: str, messages: list, request_id: str = None, **kwargs) -> str:
    if task_type not in ROUTING_TABLE:
        task_type = DEFAULT_TASK_TYPE
    
    request_id = request_id or f"req_{int(time.time()*1000)}"
    start = datetime.now()
    
    try:
        result, usage = _call_model(task_type, messages, **kwargs)
        duration = (datetime.now() - start).total_seconds()
        
        logging.info({
            "request_id": request_id, "task_type": task_type,
            "model": ROUTING_TABLE[task_type]["model"],
            "status": "success", "duration_s": duration, **usage
        })
        return result
        
    except Exception as primary_err:
        fallback = FALLBACK_TABLE.get(task_type)
        if not fallback:
            raise
        
        try:
            result, usage = _call_model(fallback, messages, **kwargs)
            duration = (datetime.now() - start).total_seconds()
            
            logging.warning({
                "request_id": request_id, "task_type": task_type,
                "fallback_used": fallback, "primary_error": str(primary_err),
                "status": "fallback_success", "duration_s": duration, **usage
            })
            return result
            
        except Exception as fallback_err:
            logging.error({
                "request_id": request_id, "task_type": task_type,
                "status": "failure", "primary_error": str(primary_err),
                "fallback_error": str(fallback_err)
            })
            raise Exception(f"Both primary and fallback failed for {task_type}")
```

This is ~70 lines. It handles routing, fallback, observability, and cost tracking. Add the task queue and streaming layers on top when your use case requires them.

---

**The system test: one week of real work**

After the integration test passes, run your real work through it for one week:

- Every AI task routes through the `route()` function
- Every request appears in logs
- Every provider's cost appears in the dashboard

After one week, review:
- Did every task type route correctly?
- Did any fallback trigger? If yes — why, and is the primary provider's reliability acceptable?
- What's the actual weekly cost? Does it match your estimate?
- Were there any task types where the routed model performed poorly, suggesting the routing table needs adjustment?

The one-week test is the equivalent of L10's workflow test for the production system: the point where documented plans meet operational reality.

---

**What Module 4 built**

Module 4 gave you the technical layer that makes the Module 3 portfolio executable:

- L18: the routing pattern that makes all open-weight models interchangeable
- L19: the self-hosting framework that tells you when to build vs buy
- L20: the production patterns that make the integration reliable
- L21 (this lesson): the integration that runs them together

The technical layer is now complete. Module 5 addresses the final dimension: staying current and building the long-term practitioner habits that make this investment compound over time rather than decay.

---

**The mindset:**

A complete production integration is not a destination — it's a baseline. The routing table will evolve as you add models and drop ones that don't perform. The fallback logic will be refined as you encounter provider failures and evaluate alternatives. The observability logs will reveal patterns you didn't anticipate and prompt routing adjustments you couldn't have predicted. The integration is a living system. This capstone builds the first version of it — the one that starts generating the data and operational experience that all future versions will improve on.

---

## 🎙️ Audio Script

*"Three technical lessons. The routing pattern. The self-hosting decision. The production patterns. This capstone wires them together.*

*The production integration checklist covers six layers. Routing: routing table configured, all providers tested, keys in environment variables. Reliability: fallback defined per task type, tested by deliberately breaking the primary, fallback quality documented. Observability: every call logged with request ID, task type, model, provider, duration, status, and token counts. Cost tracking: monthly dashboard check scheduled, routing drift detection. Concurrency: task queue if you have concurrent users. Streaming: implemented for user-facing endpoints, tested per provider.*

*Four integration tests. Happy path: one request through each task type, verify logs and usage fields. Fallback trigger: invalid API key on primary, verify fallback runs, logs appear, user gets a response. Cost validation: 10 to 20 test requests, API dashboard usage matches your logs within 5%. Concurrent load: 10 simultaneous requests, none blocking others.*

*The reference implementation in the lesson is 70 lines covering routing, fallback, observability, and cost tracking. It's the minimal but complete version — add queue and streaming on top when your use case requires them.*

*One week of real work through the integration. Every task routes through the function. Every request appears in logs. After one week: did routing work correctly? Did any fallback trigger and why? Does actual cost match estimate? Did any task type perform poorly, suggesting routing table adjustment?*

*A complete integration is not a destination — it's a baseline. The routing table will evolve. The fallback will be refined. The logs will reveal patterns you didn't anticipate. The integration is a living system. This capstone builds the first version."*

---

## 🖥️ Visual Guide

**Screen 1:** Six integration layers as a stack — Routing, Reliability, Observability, Cost, Concurrency, Streaming — each with its checklist status.

**Screen 2:** The four integration tests — happy path, fallback trigger, cost validation, concurrent load — shown as a test sequence.

**Screen 3:** The complete 70-line reference implementation — annotated with which pattern each section implements.

**Screen 4:** One-week system test — what to review, what each metric tells you about the integration's health.

**Screen 5:** Module 4 architecture map — L18 routing + L19 self-hosting + L20 production patterns + L21 integration.

**Screen 6:** The living system concept — routing table evolution, fallback refinement, observability-driven adjustments.

**Screen 7:** *"The first version."* Pause. *"The one that starts generating the data all future versions improve on."*

---

## 💪 Exercise — The Capstone

**This exercise is the lesson.** Complete the integration checklist and run all four tests before moving to Module 5.

**Part 1 — Routing layer:** Verify all providers in your routing table respond to a test request and that token counts appear in the response.

**Part 2 — Reliability layer:** Test your fallback by temporarily breaking the primary. Confirm the fallback triggers and logs correctly.

**Part 3 — Observability layer:** Review 10 log entries from test requests. Are all required fields present? Do token counts match the provider dashboard?

**Part 4 — Cost layer:** Calculate your cost for the 10 test requests from your logs. Does it match the pricing estimates from L09?

**Part 5 — The Decision Moment:** After the integration passes all four tests, run one full week of real work through it. At the end of the week: what did the observability reveal that you couldn't have known without running it? That revelation is the first improvement to your next version.

---

## ✅ Quiz

**Question 1:** Why must fallback logic be tested by deliberately breaking the primary rather than just reviewing the code?

- A) API providers require proof of fallback testing before granting production access — tested fallback is a compliance requirement
- B) Code review can't verify that the fallback actually triggers on real provider failures — only running with a deliberately broken primary confirms the error handling path executes correctly, the logs appear as designed, and the user receives a response ✅
- C) The fallback code is generated automatically and requires manual testing to activate the generation
- D) Deliberate testing is required to cache the fallback configuration — providers don't recognize fallback paths until they've been triggered at least once

**Question 2:** What does the cost validation test specifically verify?

- A) That your billing agreement with each provider is active — cost validation confirms you can be charged for usage
- B) That token counts in your observability logs match the provider's reported usage within 5% — confirming your logging is accurate for cost tracking and that the pricing estimates from L09 hold at real usage patterns ✅
- C) That the API pricing hasn't changed since you built the integration — providers update pricing without notice, and cost validation alerts you to changes
- D) That your monthly budget can cover the projected usage — cost validation runs a credit check against your API account balance

**Question 3:** What does the 70-line reference implementation specifically omit that your production system may need?

- A) The routing table and fallback logic — those are added as separate modules in a production system
- B) Task queue (for concurrent users) and streaming (for user-facing latency) — these are added on top of the core implementation when the use case requires them, keeping the core simple ✅
- C) Authentication and API key management — those require a secrets management system not appropriate for a reference implementation
- D) Database storage for responses — production systems always need persistent storage that the reference implementation doesn't include

**Question 4:** What does the one-week system test reveal that the integration tests don't?

- A) Whether the code compiles and runs — the integration tests only verify logic, not whether the system actually starts
- B) Operational patterns from real work: whether routing decisions are correct for actual tasks, whether fallback triggers and why, whether actual costs match estimates, and whether any task type performs poorly — patterns that only emerge from real usage rather than synthetic tests ✅
- C) Whether the API providers' uptime is acceptable — one week is the minimum observation period to assess provider reliability
- D) Whether the integration is secure — real work exposes security vulnerabilities that test environments don't

**Question 5:** Why should the routing table be treated as a living system rather than a fixed configuration?

- A) Routing tables expire after 30 days — API providers require regular reconfiguration to maintain active connections
- B) New model releases, provider reliability patterns discovered through observability logs, and new task types entering your workflow all prompt routing table updates — the table evolves based on evidence from real usage rather than remaining fixed after initial configuration ✅
- C) Living system status is required for regulatory compliance — static configurations violate AI governance requirements in most jurisdictions
- D) Provider pricing changes require routing table updates — the table must be rebuilt whenever a provider adjusts its per-token cost

**Question 6:** Which integration test specifically validates that your cost tracking is accurate?

- A) The happy path test — successful responses validate that cost tracking is running correctly
- B) The cost validation test — after 10-20 test requests, comparing token counts in your logs against the provider dashboard confirms the observability layer accurately captures usage for cost management ✅
- C) The fallback trigger test — fallback events validate the cost tracking layer by confirming costs appear for alternative providers
- D) The concurrent load test — running many simultaneous requests validates that cost tracking scales correctly under production conditions

**Question 7:** What is the core mindset this lesson teaches about the production integration?

- A) A complete production integration is a finished deliverable — once the capstone checklist is complete, the integration requires no further attention
- B) The capstone builds the first version of a living system — routing, fallback, and observability will all evolve based on the data and operational experience the first version generates; the integration's value compounds as it reveals patterns that improve subsequent versions ✅
- C) Production integrations should be rebuilt from scratch periodically — accumulated technical debt in routing tables makes periodic rebuilds more efficient than incremental updates
- D) The production integration replaces the need for ongoing model evaluation — once the routing table is running, manual model comparison becomes unnecessary

---

## 🔑 Key Takeaways

- Six integration layers: Routing (table + function + keys), Reliability (fallback tested not just coded), Observability (all fields logged per request), Cost (monthly check + drift detection), Concurrency (queue when needed), Streaming (per user-facing endpoint)
- Four integration tests: happy path (all task types routed correctly), fallback trigger (deliberately broken primary), cost validation (logs match provider dashboard within 5%), concurrent load (no blocking)
- 70-line reference implementation combines routing + fallback + observability — add queue and streaming on top when needed
- One-week system test reveals operational patterns that synthetic tests don't: actual routing correctness, real fallback triggers, cost vs estimates, task type performance
- The integration is a living system: routing table evolves, fallback refined, observability logs drive improvements
- Module 4 complete: L18 (routing pattern) + L19 (self-hosting framework) + L20 (production patterns) + L21 (integrated system)

---

## ➡️ Next Lesson

**Lesson 22 — Staying Current: Tracking What Matters Without Drowning in Noise**

*"Module 4 complete. Module 5 is the Mastery phase — the habits and strategies that make the investment in this course compound over time. Lesson 22 starts where every practitioner eventually needs to: how to stay current in a landscape that moves faster than any individual can track, without spending more time on AI news than on actual work."*
