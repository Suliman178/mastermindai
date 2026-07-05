# MastermindAI — Open-Weight AI Models Mastery
## Module 3 — Lesson 12
### "DeepSeek — The Model That Changed the Conversation"

---

## 🎯 Goal

By the end of this lesson you'll understand what makes DeepSeek distinctive in the open-weight landscape, how its architecture philosophy differs from GLM-5.2, and when to reach for DeepSeek instead of — or alongside — GLM-5.2. The core idea: DeepSeek didn't just release a capable model. It demonstrated that frontier-level reasoning could be achieved at a fraction of the previously assumed training cost — and that changed the entire conversation about what's possible in AI development.

---

## 📖 Lesson Text

**In January 2025, DeepSeek released R1 — an open-weight reasoning model that matched GPT-4o and Claude 3.5 Sonnet on leading reasoning benchmarks while reportedly costing approximately $6 million to train. At the time, the frontier closed models cost hundreds of millions or more to train. The release sent shockwaves through the AI industry — not primarily because of the model's capability, but because of what the training efficiency implied about the resource advantage Western AI labs had assumed they held.**

That context matters for understanding what DeepSeek is and why its approach is significant.

---

**Who DeepSeek is**

DeepSeek is a Chinese AI research lab backed by High-Flyer, a Hangzhou-based quantitative trading firm. Unlike Z.ai (which spun out of academia) or Alibaba's Qwen team (which sits inside a tech giant), DeepSeek's backing from a quant trading firm gives it a distinctive character: an orientation toward rigorous empirical research, detailed technical transparency, and efficiency-focused engineering.

The lab has been notable for publishing detailed technical reports alongside their model releases — a level of methodological transparency unusual in the AI field, where most labs treat training details as proprietary. DeepSeek's papers on R1, V3, and subsequent models have been widely read and cited by researchers across the industry.

---

**The DeepSeek model family**

**DeepSeek-R1 (January 2025)**
The model that made DeepSeek's name globally. R1 is a reasoning-focused model — it uses extended chain-of-thought reasoning, similar in concept to OpenAI's o-series models, to think through problems before producing answers. R1 demonstrated that this reasoning capability could be developed in open-weight models at dramatically lower training cost than previously demonstrated.

Key characteristic: R1's reasoning is explicit — you can see the model's thinking process in the response. This transparency is useful for complex problem-solving tasks where understanding the reasoning matters, not just the answer.

**DeepSeek-V3 and V4 Pro**
The V-series models are DeepSeek's general-purpose large models — not reasoning-specialized like R1, but broad capability models closer in concept to GPT-4o or Claude Sonnet. V3 (December 2024) was widely praised for its coding and general reasoning capability. V4 Pro (released in 2026) represents the current general-purpose frontier for the DeepSeek family.

Both V-series models use a MoE architecture similar in concept to GLM-5.2 — large total parameters, smaller active parameters per token — which contributes to their efficiency advantage.

**DeepSeek-Coder series**
Coding-specialized models at various sizes. Less relevant at the frontier (where V3/V4 and R1 both handle coding well) but useful for constrained environments where a smaller, coding-specialized model is preferred.

---

**What makes DeepSeek architecturally distinctive**

**Multi-Head Latent Attention (MLA)**
DeepSeek introduced a novel attention mechanism called Multi-Head Latent Attention in V3. Standard attention mechanisms in large language models are memory-intensive — they require storing the "KV cache" for every token in the context, which scales linearly with context length and becomes a bottleneck for long contexts.

MLA compresses the KV cache dramatically — storing a latent representation rather than the full key-value pairs. The result: significantly lower GPU memory requirements during inference, enabling longer contexts and higher throughput with the same hardware. This is one of the architectural innovations that makes DeepSeek's inference efficiency claims credible.

**Reinforcement learning for reasoning (R1)**
R1's approach to reasoning capability was particularly novel: rather than training on human-curated reasoning examples, DeepSeek used reinforcement learning with verifiable rewards — the model was rewarded for producing correct answers on problems with objectively verifiable solutions (math, code execution). This process developed sophisticated reasoning behaviors that emerged from the reward signal rather than from human demonstration.

The implication: reasoning capability can be developed without the expensive human feedback labeling that dominated prior approaches. This efficiency insight has influenced how the field approaches reasoning model development.

---

**DeepSeek vs GLM-5.2: when to use which**

Both are frontier open-weight models available under permissive licenses. The choice between them is genuinely situational:

**Reach for DeepSeek when:**
- **Complex multi-step reasoning problems** where R1's explicit chain-of-thought is valuable — mathematics, logical deduction, research analysis where seeing the reasoning matters
- **General-purpose tasks** where you want broad capability without the agentic-coding specialization of GLM-5.2
- **Situations where transparency in reasoning is valuable** — R1's visible thinking process makes it easier to verify correctness and catch reasoning errors
- **Tasks where V4 Pro's efficiency advantage at your hardware constraints matters** — MLA's memory efficiency can be decisive for self-hosting constraints

**Reach for GLM-5.2 when:**
- **Agentic coding workflows** — GLM-5.2's training specifically targets long-horizon task execution across multiple files
- **Large codebase context** — the 1M-token context window is currently GLM-5.2's distinctive advantage
- **Integration with Cursor or Claude Code** — GLM-5.2's ecosystem integration in these tools is more developed
- **Cost-per-capability at current pricing** — GLM-5.2's Z.ai pricing has been competitive; compare current rates before assuming one is cheaper

**When either works well:** standalone coding tasks in moderate context windows, structured output generation, Chinese-English bilingual work. For these use cases, run both on your actual tasks and let the personal evaluation (L04's principle) determine your preference.

---

**Access paths for DeepSeek**

DeepSeek models are available through:

- **DeepSeek's own platform** (chat.deepseek.com) — conversational interface, similar to ChatGPT's web interface
- **DeepSeek API** (api.deepseek.com) — OpenAI-compatible API format, similar to Z.ai's API; pricing has been competitive with or below GLM-5.2 at various points
- **Third-party providers** — Fireworks AI, Together AI, Groq (for distilled smaller versions), and others host DeepSeek models; availability and pricing vary
- **Self-hosting** — weights available on Hugging Face under MIT license; hardware requirements comparable to GLM-5.2 for the largest models

The evaluation approach is the same as L07's guidance for GLM-5.2: start with the direct API at low friction, run your actual tasks, then decide on the production access path.

---

**The industry significance**

DeepSeek's January 2025 releases had effects beyond the models themselves:

- Accelerated investment and urgency in open-weight development across other labs
- Demonstrated that the "compute moat" narrative — that frontier AI required Western labs' scale of resources — was more fragile than assumed
- Contributed to the broader cost compression in AI inference that benefited the entire open-weight ecosystem
- Sparked serious discussion in Western AI policy circles about the assumptions underlying AI competition

Understanding this context isn't just interesting background — it explains why the open-weight landscape in 2026 looks the way it does, and why the pace of improvement has been so rapid.

---

**The mindset:**

DeepSeek matters for two reasons: the models themselves, and what the models demonstrated. As models, they're genuinely capable options in the open-weight landscape with distinctive strengths in reasoning and efficiency. As demonstrations, they showed that training efficiency was a variable, not a fixed constraint — and that insight has driven the entire field toward more efficient approaches. A practitioner who understands DeepSeek understands not just another model option, but one of the key forces that shaped the current landscape.

---

## 🎙️ Audio Script

*"In January 2025, DeepSeek released R1 — an open-weight reasoning model that matched GPT-4o on leading benchmarks while reportedly costing approximately $6 million to train. At the time, frontier models cost hundreds of millions or more. The release shocked the industry — not primarily because of the capability, but because of what the training efficiency implied about the resource advantage Western labs had assumed they held.*

*DeepSeek is backed by High-Flyer, a Hangzhou quant trading firm. The backing gives it a distinctive character: empirical rigor, detailed technical transparency, efficiency-focused engineering. DeepSeek publishes detailed technical reports alongside model releases — a level of transparency unusual in a field where most labs treat training details as proprietary.*

*The model family. R1: reasoning-specialized, explicit chain-of-thought, developed via reinforcement learning with verifiable rewards rather than human-curated examples — the efficiency insight that influenced how the whole field approaches reasoning development. V3 and V4 Pro: general-purpose large models, MoE architecture, broad capability including strong coding. DeepSeek-Coder: specialized smaller models for constrained environments.*

*Two architectural innovations. Multi-Head Latent Attention in V3: compresses the KV cache dramatically, reducing GPU memory requirements for long contexts — one of the reasons DeepSeek's inference efficiency claims are credible. R1's reinforcement learning approach: reasoning capability developed from reward signals on verifiable problems, without expensive human feedback labeling.*

*DeepSeek versus GLM-5.2. Reach for DeepSeek: complex reasoning where R1's visible chain-of-thought matters, general-purpose tasks without agentic-coding specialization, situations where reasoning transparency helps you catch errors. Reach for GLM-5.2: agentic coding workflows, large codebase context at 1M tokens, Cursor and Claude Code integration. For tasks where either works — run both on your actual tasks and let personal evaluation decide.*

*DeepSeek matters for two reasons: the models themselves, and what the models demonstrated. Training efficiency was a variable, not a fixed constraint. That insight shaped the entire landscape you're working in."*

---

## 🖥️ Visual Guide

**Screen 1:** January 2025 context — the R1 release headline, the training cost comparison, the industry reaction. *"Not just a model — a demonstration."*

**Screen 2:** DeepSeek model family — R1 (reasoning), V3/V4 Pro (general), Coder (specialized) — shown with their primary use cases.

**Screen 3:** MLA architecture — standard KV cache vs DeepSeek's latent compression — shown as a memory footprint comparison.

**Screen 4:** R1's RL training approach — verifiable rewards, emergent reasoning, no human demonstration required — contrasted with standard RLHF.

**Screen 5:** DeepSeek vs GLM-5.2 decision guide — when to use each, when either works.

**Screen 6:** Access paths — DeepSeek platform, API, third-party providers, self-hosting — with the same evaluation approach as GLM-5.2.

**Screen 7:** *"The models, and what the models demonstrated."* Pause. *"Training efficiency was a variable."* Pause. *"That insight shaped the landscape you're working in."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Read the Technical Report:** Find DeepSeek's technical report for R1 or V3 (available on their GitHub or Hugging Face). Read the abstract and the efficiency sections. What specific claims do they make about training cost and benchmark performance?

**Part 2 — Apply Benchmark Literacy:** Using L04's six-question checklist, evaluate one specific benchmark claim from DeepSeek's model release. Who ran the evaluation? What does the benchmark measure? How close is it to your use case?

**Part 3 — Compare on a Real Task:** If you have access to both GLM-5.2 and a DeepSeek model, run the same complex reasoning task through both using R1 for DeepSeek. Compare: does R1's explicit chain-of-thought help you verify the answer? Does GLM-5.2's more direct output suit the task better?

**Part 4 — Update Your Routing Rules:** Based on this lesson, does DeepSeek R1 or V4 Pro belong in your model routing spectrum from L09? If yes — add it to your written cost rules document from L11 with specific task types.

**Part 5 — The Decision Moment:** After this lesson, is there a category of task in your current workflow that you'd route to DeepSeek over GLM-5.2? Name it specifically. If not, name why GLM-5.2 covers your use cases well enough that DeepSeek doesn't change your routing.

---

## ✅ Quiz

**Question 1:** What made DeepSeek R1's January 2025 release significant beyond its benchmark performance?

- A) It was the first open-weight model to support tool use — prior open-weight models couldn't call external APIs or execute code
- B) It demonstrated that frontier-level reasoning could be achieved at a reported training cost of approximately $6 million — implying that the resource advantage Western frontier labs assumed they held was more fragile than believed, and that training efficiency was a variable rather than a fixed constraint ✅
- C) It was the first model released under a permissive license — prior open-weight models used research-only licenses that prevented commercial use
- D) It introduced the first context window exceeding 1M tokens in the open-weight space — the long-context capability was the primary reason for industry attention

**Question 2:** What is Multi-Head Latent Attention (MLA) and what problem does it address?

- A) A specialized attention mechanism for multilingual tasks — MLA processes tokens in multiple languages simultaneously, improving cross-lingual performance
- B) A KV cache compression technique that stores latent representations instead of full key-value pairs — dramatically reducing GPU memory requirements during inference and enabling longer contexts with the same hardware constraints ✅
- C) An attention mechanism that focuses on multiple heads simultaneously — improving model performance on tasks requiring attention to several different parts of the input at once
- D) A low-rank approximation of the attention matrix — reducing computational cost per token at the expense of some precision in attention weighting

**Question 3:** What made DeepSeek R1's training approach distinctive compared to standard RLHF reasoning models?

- A) R1 was trained entirely on synthetic data — no human-generated text was used, making it the first fully synthetic training approach at frontier scale
- B) R1 used reinforcement learning with verifiable rewards on problems with objectively correct answers (math, code execution) rather than human-curated reasoning examples — developing reasoning capability without the expensive human feedback labeling that dominated prior approaches ✅
- C) R1 was fine-tuned from a closed model rather than trained from scratch — the efficiency came from building on a pre-existing checkpoint rather than training from random initialization
- D) R1 used distillation from GPT-4o — the training efficiency came from compressing frontier closed model knowledge into a smaller, more efficient architecture

**Question 4:** For which type of task should you prefer DeepSeek R1 over GLM-5.2?

- A) Agentic coding tasks spanning multiple files — R1's reasoning capability makes it better at long-horizon task execution than GLM-5.2
- B) Complex multi-step reasoning where the explicit chain-of-thought is valuable for verifying correctness — mathematics, logical deduction, research analysis where seeing the reasoning matters, not just the answer ✅
- C) Tasks requiring the 1M-token context window — R1's architecture supports longer contexts than GLM-5.2
- D) Integration with Cursor and Claude Code — R1's ecosystem support in these tools is more developed than GLM-5.2's

**Question 5:** What is the primary access path for evaluating DeepSeek models, and what standard should you apply?

- A) DeepSeek models are only available through Hugging Face self-hosting — no managed API exists
- B) The DeepSeek API at api.deepseek.com with OpenAI-compatible format — the same evaluation approach as GLM-5.2: start with direct API access, run actual tasks, then decide on production access path based on quality and cost at your specific usage volume ✅
- C) DeepSeek models are accessible only through the chat.deepseek.com interface — programmatic access requires special enterprise approval
- D) DeepSeek models should be evaluated through third-party providers rather than DeepSeek's own API — first-party API access produces inflated quality due to proprietary inference optimizations not available externally

**Question 6:** How has DeepSeek's publishing of detailed technical reports distinguished it from most AI labs?

- A) Technical reports are required for the MIT license — open-weight models must include training documentation to qualify for permissive licensing
- B) DeepSeek publishes methodological details about training approaches, architecture decisions, and efficiency innovations — a level of transparency that most labs withhold as proprietary, enabling the broader research community to learn from and build on DeepSeek's approaches ✅
- C) Technical reports are a marketing strategy — DeepSeek publishes reports to attract research talent rather than for transparency
- D) Reports are required by Chinese AI regulations — the transparency reflects regulatory compliance rather than voluntary disclosure

**Question 7:** What is the core lesson about DeepSeek's significance for the broader open-weight landscape?

- A) DeepSeek proved that Chinese AI labs are technically superior to Western labs — the gap in AI development has permanently shifted to Chinese organizations
- B) DeepSeek demonstrated that training efficiency was a variable rather than a fixed constraint — this insight accelerated investment and urgency in open-weight development across the field and contributed to the broader cost compression that benefits the entire open-weight ecosystem ✅
- C) DeepSeek's significance is limited to reasoning tasks — its impact on general coding and language tasks is negligible compared to other open-weight alternatives
- D) DeepSeek showed that open-weight models always outperform closed models — the R1 release proved that proprietary training provides no capability advantage

---

## 🔑 Key Takeaways

- DeepSeek R1's January 2025 release was significant not just for capability but for demonstrating that frontier reasoning could be achieved at a fraction of assumed training cost — reshaping industry assumptions about resource requirements
- DeepSeek model family: R1 (reasoning-specialized, explicit chain-of-thought, RL with verifiable rewards), V3/V4 Pro (general-purpose, MoE architecture), Coder (specialized smaller models)
- Multi-Head Latent Attention (MLA): compresses KV cache dramatically, reducing GPU memory requirements — enables longer contexts and higher throughput with same hardware
- R1's RL training: verifiable rewards on objectively correct problems developed reasoning capability without expensive human feedback labeling — an efficiency insight that influenced the broader field
- Use DeepSeek when: complex reasoning where visible chain-of-thought aids verification, general-purpose tasks without agentic-coding specialization, reasoning transparency matters
- Use GLM-5.2 when: agentic coding workflows, large codebase context (1M tokens), Cursor/Claude Code integration
- Access paths: DeepSeek API (OpenAI-compatible), chat.deepseek.com, third-party providers, self-hosting under MIT license
- DeepSeek matters as demonstration as much as as model: training efficiency as a variable shaped the entire current landscape

---

## ➡️ Next Lesson

**Lesson 13 — Qwen and the Size Range Advantage**

*"DeepSeek showed what's possible at the frontier. Qwen from Alibaba Cloud addresses a different question: what if you need open-weight capability but at sizes that actually fit your hardware? Lesson 13 covers Qwen's distinctive size range — from sub-1B to frontier — and why having the right size model for the right task is often more valuable than having the most powerful model for everything."*
