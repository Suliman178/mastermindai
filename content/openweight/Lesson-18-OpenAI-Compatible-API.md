# MastermindAI — Open-Weight AI Models Mastery
## Module 4 — Lesson 18
### "The OpenAI-Compatible API Pattern — One Integration, Every Model"

---

## 🎯 Goal

By the end of this lesson you'll understand the OpenAI-compatible API format used across the open-weight ecosystem, how to write a single integration that routes to any model in your portfolio, and the specific differences between providers that require handling. The core idea: the open-weight routing table from Module 3 is only as useful as the code that executes it — and the OpenAI-compatible pattern makes that code remarkably simple to write and remarkably powerful to run.

---

## 📖 Lesson Text

**The most important technical fact about open-weight AI model APIs in 2026: almost all of them speak the same language. Z.ai (GLM-5.2), DeepSeek, Moonshot AI (Kimi K2), Fireworks AI, Together AI, DeepInfra, and most other open-weight providers have adopted OpenAI's API format as the de facto standard. This means your application doesn't need a separate SDK, a separate authentication pattern, or a separate response parsing layer for each model. It needs one integration — pointed at different base URLs and API keys.**

---

**What "OpenAI-compatible" means technically**

The OpenAI API format defines:

**The endpoint structure:**
```
POST {base_url}/v1/chat/completions
```

**The request format:**
```json
{
  "model": "model-identifier-string",
  "messages": [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "Your prompt here"}
  ],
  "temperature": 0.7,
  "max_tokens": 2000
}
```

**The response format:**
```json
{
  "id": "chatcmpl-...",
  "object": "chat.completion",
  "choices": [{
    "message": {
      "role": "assistant",
      "content": "The model's response here"
    },
    "finish_reason": "stop"
  }],
  "usage": {
    "prompt_tokens": 150,
    "completion_tokens": 200,
    "total_tokens": 350
  }
}
```

When a provider says they're "OpenAI-compatible," they're saying their API accepts requests in this format and returns responses in this format — regardless of which model is actually running behind it.

---

**The routing implementation**

With OpenAI-compatible providers, a routing implementation is straightforward:

```python
import os
from openai import OpenAI

# Model routing configuration
ROUTING_TABLE = {
    "agentic_coding": {
        "base_url": "https://api.z.ai/v1",
        "api_key": os.environ["ZAISAPI_KEY"],
        "model": "glm-5.2"
    },
    "complex_reasoning": {
        "base_url": "https://api.deepseek.com",
        "api_key": os.environ["DEEPSEEK_API_KEY"],
        "model": "deepseek-reasoner"  # R1 model identifier
    },
    "routine_tasks": {
        "base_url": "http://localhost:11434/v1",  # Local Ollama
        "api_key": "ollama",  # Ollama doesn't require a real key
        "model": "qwen3:8b"
    },
    "document_synthesis": {
        "base_url": "https://api.moonshot.cn/v1",
        "api_key": os.environ["MOONSHOT_API_KEY"],
        "model": "kimi-k2"
    }
}

def route_to_model(task_type: str, messages: list, **kwargs):
    """Route a request to the appropriate model based on task type."""
    config = ROUTING_TABLE.get(task_type, ROUTING_TABLE["agentic_coding"])  # Default
    
    client = OpenAI(
        base_url=config["base_url"],
        api_key=config["api_key"]
    )
    
    response = client.chat.completions.create(
        model=config["model"],
        messages=messages,
        **kwargs
    )
    
    return response.choices[0].message.content

# Usage
result = route_to_model(
    task_type="complex_reasoning",
    messages=[
        {"role": "user", "content": "Debug this algorithm: [your problem here]"}
    ],
    temperature=0.3
)
```

The routing table maps task types to provider configurations. The `route_to_model` function handles any task type with a single implementation. Adding a new model to the portfolio means adding one entry to `ROUTING_TABLE` — no new integration code.

---

**Provider-specific differences to handle**

The OpenAI-compatible format covers 90% of the surface area. The remaining 10% requires provider-specific handling:

**Model identifier strings**
Each provider uses different model identifier strings. GLM-5.2 on Z.ai might be `"glm-5.2"` or `"glm-5-2"` — check the provider's documentation for the exact string. These strings change when new model versions release. Keeping them in a configuration file (as shown in the routing table above) rather than hardcoded in your application makes updates a one-line change.

**Thinking mode parameters**
GLM-5.2's High and Max thinking modes are not standard OpenAI parameters — they're provider-specific extensions. The parameter name and format vary by provider and sometimes by model version. Check Z.ai's current documentation for the exact parameter. Example pattern:
```python
response = client.chat.completions.create(
    model="glm-5.2",
    messages=messages,
    extra_body={"thinking": {"type": "enabled", "budget_tokens": 5000}}  # Example — verify current syntax
)
```

**Streaming**
Streaming responses (where the model sends tokens as they're generated rather than waiting for the complete response) are supported by most OpenAI-compatible providers but with occasional differences in the streaming event format. If streaming is important for your application, test it specifically with each provider — don't assume it works identically to the OpenAI reference.

**Context length enforcement**
Different providers enforce context length limits differently when you exceed them. Some return an error, some silently truncate. If your application sends variable-length context, add explicit token counting and truncation before the API call rather than relying on provider behavior.

**Rate limits and retry handling**
Each provider has different rate limits. A generic retry handler with exponential backoff handles most cases:

```python
import time
import httpx

def route_to_model_with_retry(task_type, messages, max_retries=3, **kwargs):
    for attempt in range(max_retries):
        try:
            return route_to_model(task_type, messages, **kwargs)
        except Exception as e:
            if "rate_limit" in str(e).lower() or "429" in str(e):
                wait_time = 2 ** attempt  # Exponential backoff: 1s, 2s, 4s
                time.sleep(wait_time)
                continue
            raise  # Non-rate-limit errors: don't retry
    raise Exception(f"Max retries exceeded for task_type={task_type}")
```

---

**Environment variable management for multi-provider setups**

A portfolio with multiple providers means multiple API keys. Manage them cleanly:

```bash
# .env file (never commit to version control)
ZAISAPI_KEY=your_zai_key_here
DEEPSEEK_API_KEY=your_deepseek_key_here
MOONSHOT_API_KEY=your_moonshot_key_here
# Ollama needs no key - uses localhost

# Load in your application
from dotenv import load_dotenv
load_dotenv()
```

Critical: never hardcode API keys in application code. Never commit `.env` files to version control. Add `.env` to `.gitignore` before the first commit on any new project.

---

**Local model integration via Ollama**

Ollama exposes an OpenAI-compatible API at `http://localhost:11434/v1`. This means your local Qwen or Llama deployment integrates identically with the routing table:

```python
# Local Ollama behaves identically to any remote API in the routing table
# Only differences: no real API key needed, base_url points to localhost
"routine_tasks": {
    "base_url": "http://localhost:11434/v1",
    "api_key": "ollama",
    "model": "qwen3:8b"
}
```

The routing code doesn't know or care whether the model is local or remote — it just sends HTTP requests to a URL. This is the technical implementation of the zero-cost local tier from L13.

---

**Testing your integration**

Before relying on the integration for real work, test three things for each provider in your routing table:

**1 — Basic completion:** send a simple "Hello" message and confirm you receive a response in the expected format.

**2 — Token counting:** send a request that uses a known number of tokens and verify the `usage` field in the response matches expectations. This confirms the provider's token counting aligns with your cost estimates.

**3 — Error handling:** intentionally trigger an error (send too many tokens, use an invalid model name) and confirm your error handling catches it correctly rather than crashing.

---

**The abstraction layer as a durable investment**

The routing table and route_to_model function described here are a form of abstraction: your application code calls `route_to_model("complex_reasoning", messages)` rather than calling DeepSeek's API directly. When DeepSeek releases a better reasoning model, you update one line in the routing table. When you add Kimi K2 to your portfolio, you add one entry to the routing table. Your application code doesn't change.

This abstraction is worth building early — it's a small investment that makes every future portfolio change a configuration update rather than an integration change.

---

**The mindset:**

The OpenAI-compatible API pattern is the technical expression of a principle that runs through this entire course: the models are interchangeable infrastructure; the judgment about which to use is yours. When one format reaches every model in your portfolio, the technical barrier to routing is near zero. What remains is the routing judgment — which model for which task, based on your routing table — and that's exactly where the value in this course lives.

---

## 🎙️ Audio Script

*"The most important technical fact about open-weight APIs in 2026: almost all of them speak the same language. Z.ai, DeepSeek, Moonshot, Fireworks, Together — all use OpenAI's API format as the de facto standard. One integration pattern, every model.*

*What OpenAI-compatible means: the same endpoint structure, the same request format with model identifier and messages array, the same response format with choices and usage. When a provider says they're OpenAI-compatible, they're saying your existing OpenAI SDK code works with their API by changing one URL and one API key.*

*The routing implementation is straightforward. A routing table maps task types to provider configurations: base URL, API key, model identifier. A route_to_model function instantiates an OpenAI client pointed at the right provider and sends the request. Adding a new model to the portfolio means adding one entry to the routing table — no new integration code.*

*Provider-specific differences to handle. Model identifier strings — different providers use different strings for the same model; keep them in configuration, not hardcoded. Thinking mode parameters — GLM-5.2's High and Max modes are provider-specific extensions, not standard OpenAI parameters; check Z.ai's current documentation for the exact syntax. Streaming — test it specifically with each provider, don't assume identical behavior. Context length enforcement — some providers error, some truncate silently; add explicit token counting rather than relying on provider behavior. Rate limits — a generic exponential backoff retry handler covers most cases.*

*Local Ollama integrates identically: OpenAI-compatible API at localhost, no real API key required, same routing table entry structure as any remote provider. The routing code doesn't know or care whether the model is local or remote.*

*The abstraction is the investment: your application calls route_to_model with a task type. When a better reasoning model releases, you update one line in the routing table. Your application code doesn't change. The technical barrier to routing is near zero. What remains is the routing judgment — and that's exactly where the value in this course lives."*

---

## 🖥️ Visual Guide

**Screen 1:** Five providers, one format — Z.ai, DeepSeek, Moonshot, Fireworks, Ollama all mapped to the same request/response structure.

**Screen 2:** The request format annotated — base_url, model identifier, messages array, temperature — with provider-specific customization points highlighted.

**Screen 3:** The routing table code — four task types, four provider configurations, one route_to_model function.

**Screen 4:** Provider-specific differences — model identifiers, thinking modes, streaming, context enforcement, rate limits — each with the handling approach.

**Screen 5:** Local Ollama integration — identical routing table entry structure, localhost URL, the zero-cost tier in code.

**Screen 6:** The abstraction payoff — application code unchanged, routing table updated for new models and providers.

**Screen 7:** *"The technical barrier to routing is near zero."* Pause. *"What remains is the routing judgment."* Pause. *"That's where the value lives."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Write the Routing Table:** Implement the ROUTING_TABLE dictionary for the models in your portfolio from L17. Include at least your primary API model and your local Ollama installation.

**Part 2 — Implement route_to_model:** Write the function using the OpenAI Python SDK or equivalent in your language. Test it with a simple "Hello" message routed to each provider.

**Part 3 — Add Retry Handling:** Add the exponential backoff retry handler to your route_to_model function. Trigger a rate limit error (if possible) or an invalid model name to confirm the error handling works.

**Part 4 — Environment Variable Setup:** Confirm all API keys are in environment variables, not hardcoded. Confirm `.env` is in your `.gitignore`. Check that your application loads them correctly.

**Part 5 — The Decision Moment:** After implementing the routing integration, run the same task through two different models in your routing table. Does the abstraction make switching seamless — one function call, different routing table entry? That seamlessness is what Module 4 is building toward.

---

## ✅ Quiz

**Question 1:** What does it mean for an AI model provider to be "OpenAI-compatible"?

- A) The provider uses OpenAI's models under license — compatibility means the actual models are identical to OpenAI's offerings
- B) The provider's API accepts requests in OpenAI's format (POST /v1/chat/completions with messages array) and returns responses in OpenAI's format (choices array with message content and usage) — existing OpenAI SDK code works with their API by changing the base URL and API key ✅
- C) The provider has signed a compatibility agreement with OpenAI — certified providers are those that OpenAI has officially approved for compatibility
- D) The provider uses the same pricing structure as OpenAI — compatibility refers to billing format alignment rather than API format

**Question 2:** What is the primary advantage of putting model configurations in a routing table rather than hardcoding them throughout application code?

- A) Routing tables are required by all OpenAI-compatible providers — hardcoded configurations violate API terms of service
- B) Updating the routing table for a new model or provider changes one configuration entry rather than requiring changes throughout application code — the abstraction makes portfolio updates a configuration change, not an integration change ✅
- C) Routing tables improve model response quality — the structured configuration format triggers better model behavior than direct API calls
- D) Routing tables reduce API costs — providers offer discounts to applications that use the routing table pattern

**Question 3:** Why should model identifier strings be kept in configuration rather than hardcoded in application logic?

- A) Identifier strings are encrypted and must be stored in configuration files for security reasons
- B) Provider identifier strings change when new model versions release — keeping them in configuration makes version updates a one-line change; hardcoded strings require finding and updating every location in the codebase where the string appears ✅
- C) Hardcoded identifier strings trigger API rate limits more quickly than configuration-managed strings
- D) Configuration-managed strings are cached by the OpenAI SDK, improving request performance

**Question 4:** How does local Ollama integrate with the routing table, and what makes this integration technically identical to remote providers?

- A) Ollama requires a separate SDK — local models use a different API format than remote OpenAI-compatible providers
- B) Ollama exposes an OpenAI-compatible API at localhost:11434/v1 — the routing table entry uses the same structure as any remote provider, just pointing to localhost; the routing code sends HTTP requests regardless of whether the destination is local or remote ✅
- C) Ollama integration requires a real OpenAI API key — Ollama uses OpenAI's authentication infrastructure even for locally running models
- D) Ollama uses a different response format than remote providers — a separate parsing layer is required to normalize Ollama's output to match the routing table's expected response format

**Question 5:** What is the correct approach when a request exceeds a provider's context length limit?

- A) Let the provider handle truncation — most OpenAI-compatible providers truncate silently without affecting response quality
- B) Add explicit token counting and truncation in your application before the API call — different providers handle overflow differently (some error, some truncate silently), so controlling it explicitly in your application produces predictable behavior regardless of provider ✅
- C) Switch to a different provider — context length limits are fixed per provider and the only solution is finding a provider with a larger limit
- D) Increase the max_tokens parameter — setting max_tokens higher than the input forces the provider to accept longer inputs

**Question 6:** What does the retry handler with exponential backoff specifically handle?

- A) All API errors — the retry handler catches any error and retries until success regardless of error type
- B) Rate limit responses (429 status codes) — it waits with exponentially increasing delay between attempts (1s, 2s, 4s) before retrying; non-rate-limit errors are re-raised immediately since retrying them won't help ✅
- C) Network timeouts only — exponential backoff is specifically designed for network instability rather than API-level rate limiting
- D) Authentication failures — the retry handler refreshes API keys automatically when a 401 response is received

**Question 7:** What is the core mindset this lesson teaches about the OpenAI-compatible API pattern?

- A) API integration is the most complex part of open-weight model deployment — getting the technical layer right requires more skill than model selection
- B) The technical barrier to routing between open-weight models is near zero with the compatible API pattern — the investment is in routing judgment (which model for which task), not in integration code; the compatible format means that judgment is the only thing that needs to change when switching models ✅
- C) API compatibility means all models are equivalent — since they use the same format, model selection is irrelevant and any model can be used for any task
- D) Custom integrations are preferable to the OpenAI-compatible pattern — purpose-built integrations for each provider produce better performance than the generic compatibility layer

---

## 🔑 Key Takeaways

- OpenAI-compatible means: same endpoint structure (POST /v1/chat/completions), same request format (messages array), same response format (choices + usage) — one SDK integration reaches every compatible provider
- Major open-weight providers using this format: Z.ai (GLM-5.2), DeepSeek, Moonshot AI (Kimi K2), Fireworks, Together AI, DeepInfra, and Ollama (localhost)
- Routing table pattern: ROUTING_TABLE maps task types to provider configurations (base_url, api_key, model identifier); route_to_model sends to the right provider; adding a model = adding one table entry
- Provider-specific differences: model identifier strings (keep in config, not hardcoded), thinking mode parameters (provider extensions, check docs), streaming (test explicitly), context enforcement (add explicit truncation), rate limits (exponential backoff retry)
- Ollama integration: identical table entry structure, localhost URL, no real API key — zero-cost local tier in code
- The abstraction payoff: application code calls route_to_model with a task type; portfolio changes are configuration updates, not integration changes
- Core insight: the technical barrier to routing is near zero; the routing judgment (which model for which task) is where the value lives

---

## ➡️ Next Lesson

**Lesson 19 — Self-Hosting Open-Weight Models: When and How**

*"API integration covered. Lesson 19 goes deeper: what self-hosting actually involves — hardware selection, model serving infrastructure (vLLM, Ollama at scale, TensorRT-LLM), and the specific scenarios where the operational investment in self-hosting is justified by the data sovereignty or cost advantages it provides."*
