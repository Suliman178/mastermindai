# MastermindAI — Claude Mastery
## Module 7 — Advanced — Lesson 70
### "Multi-Model Workflows — Routing Different Tasks to Different AI Tools"

---

## 🎯 Goal

By the end of this lesson you'll have a deliberate routing framework for distributing tasks across Claude, ChatGPT, Gemini, Perplexity, and open-weight models — using each where it genuinely excels rather than defaulting to one tool for everything. The core idea: a practitioner with five capable tools and a routing framework gets better results than a practitioner with five capable tools and no framework.

---

## 📖 Lesson Text

**Using one AI tool for everything is like using one hand tool for everything. A hammer that's excellent for nails isn't wrong for screws — it just produces worse results than the right tool would. By the time you're in the Advanced Module of the Claude course, you have access to most of the major AI tools. The question is whether you're using them deliberately or just defaulting to whichever one you opened first.**

---

**What each major tool genuinely excels at**

These are not definitive rankings — they're characteristic strengths that have been consistent across time and that should inform routing decisions:

**Claude (this course's subject):**
- Long-form reasoning and analysis where nuance matters
- Tasks requiring careful judgment about edge cases and caveats
- Creative work where voice preservation is important (using the L68 techniques)
- Document work that requires reading and understanding very long texts
- Tasks where you want the AI to push back or flag concerns rather than just comply
- Conversational, iterative work where the dialogue itself refines the output

**ChatGPT / GPT-4o and later:**
- Code generation with real-time execution and debugging (Code Interpreter / Advanced Data Analysis)
- Image generation via DALL-E integration
- Tasks where plugin/tool ecosystem integration matters
- Voice mode for real conversational interaction
- Tasks where you want broader compliance and less pushback

**Gemini:**
- Google Workspace integration (Docs, Sheets, Slides, Gmail, Drive)
- Multimodal tasks involving images, video, and audio alongside text
- Tasks where Google search integration adds real-time grounding
- Long-context tasks with very large documents (Gemini 1.5 Pro and later)

**Perplexity:**
- Current information research with source citations
- Competitive intelligence and market research
- Any question where the answer may have changed recently
- Research synthesis where seeing the sources matters

**Open-weight models (GLM-5.2, DeepSeek, Qwen, etc. — covered in the Open-Weight course):**
- High-volume API processing where cost matters more than peak capability
- Tasks requiring data privacy (self-hosted)
- Coding tasks at volume where GLM-5.2's pricing advantage is significant
- Tasks requiring domain fine-tuning

---

**The routing decision framework**

Four questions in sequence determine the right tool:

**Question 1: Does this task require real-time or current information?**
If yes → Perplexity first for research, or ChatGPT/Gemini with web search enabled.
If no → continue to Q2.

**Question 2: Does this task require a specific ecosystem integration?**
Google Workspace deeply involved → Gemini.
Code execution, image generation, DALL-E → ChatGPT.
Your data in a self-hosted environment → open-weight.
No specific ecosystem requirement → continue to Q3.

**Question 3: Is this a task requiring nuanced judgment, long-form reasoning, or careful analysis?**
If yes → Claude (especially Extended Thinking for the hardest problems).
If it's a high-volume structured task where cost matters → open-weight API.
If it's a routine task where capability tier doesn't matter → use whatever is open.

**Question 4: Does this task require something specific to one tool's characteristic strength?**
Voice interaction → ChatGPT Voice Mode or similar.
Long-context video/audio analysis → Gemini.
Code debugging with execution → ChatGPT Code Interpreter.
Research with citable sources → Perplexity.

---

**Routing patterns that work well in practice**

**The research-to-analysis handoff:**
Perplexity for research and source gathering → Claude for analysis and synthesis of what Perplexity found.

Why: Perplexity retrieves current, sourced information better than Claude does. Claude reasons about and synthesizes complex material better than Perplexity does. Using each where it's stronger produces better combined output than either alone.

**The data-to-insight handoff:**
ChatGPT Code Interpreter for data processing and visualization → Claude for interpreting what the data shows.

Why: ChatGPT's Code Interpreter runs actual code and produces actual charts. Claude's analytical reasoning about what the data means and what decisions it implies is its characteristic strength. The combination: real data processing + thoughtful interpretation.

**The draft-to-polish workflow:**
Open-weight model (GLM-5.2 at low cost) for first drafts and structural work → Claude for final polish and voice refinement.

Why: for high-volume content work, the cost difference between GLM-5.2 and Claude Opus is significant. First drafts and structural work don't require peak capability; final polish does.

**The Workspace-to-Claude loop:**
Gemini for document management and Google Workspace integration → Claude for deeper analysis of extracted content.

Why: Gemini's native Google integration makes it efficient at working with documents that live in Drive, pulling from Sheets, or drafting into Docs. Claude's analytical depth handles the content questions that require careful reasoning.

---

**When NOT to multi-model route**

Multi-model routing is not always the right approach. Don't route when:

**The task is genuinely simple.** Routing adds overhead. A question that any tool answers adequately doesn't benefit from tool-matching.

**You need conversational continuity.** If you're mid-conversation where context has accumulated, switching tools loses that context. Conversational work is better in one tool.

**The marginal quality difference doesn't justify the friction.** For most everyday tasks, Claude, ChatGPT, and Gemini produce similar quality output. The routing framework is for tasks where the tool genuinely matters — not for optimizing every question.

**You're in a time-pressured situation.** Deciding which tool to use takes time. When speed matters more than optimization, use whichever tool is open.

---

**Building your personal routing table**

Apply the four questions above to the tasks you do most frequently. The output is a personal routing table — analogous to the open-weight routing table from the Open-Weight AI Models course:

| Task type | Default tool | Reason | Notes |
|---|---|---|---|
| Market research, current info | Perplexity | Current sources with citations | Then hand off to Claude for analysis |
| Complex analysis, long-form reasoning | Claude | Nuanced judgment, caveats | Extended Thinking for hardest problems |
| Data processing and visualization | ChatGPT Code Interpreter | Real execution | Claude for interpreting results |
| Google Docs/Sheets work | Gemini | Native integration | Claude for analysis of extracted content |
| High-volume API processing | GLM-5.2 via API | Cost at volume | Sonnet for quality-critical volume |
| Voice interaction | ChatGPT Voice / Gemini Live | Real conversational mode | — |
| Research synthesis | Perplexity → Claude | Source gathering + analytical depth | — |

Build your own version from the tasks in your workflow. Review it after 30 days of use and update based on what you actually found.

---

**The honest picture of tool differences in 2026**

Capability differences between the major closed AI tools (Claude, GPT-4o+, Gemini) have narrowed significantly in 2026. For many tasks, the quality difference is marginal. The routing framework above is most useful at the extremes — tasks where one tool has a specific capability another lacks (real execution, Google integration, current web search, long-context audio) rather than for tasks where all tools are adequate.

The most durable differentiator: Claude's characteristic approach to nuance, pushback, and careful judgment. This is the trait that makes Claude worth using specifically rather than just using whichever tool is convenient — and it's the trait that the rest of this Advanced Module has been building toward using well.

---

**The mindset:**

A routing framework is how you convert a collection of capable tools into a deliberate system. Without it, tool selection is based on habit, recency, and convenience. With it, tool selection is based on which tool's specific strengths match the task's specific requirements. The difference is not always dramatic — but for the tasks that matter most, routing deliberately consistently produces better output than routing by default.

---

## 🎙️ Audio Script

*"Using one AI tool for everything is like using one hand tool for everything. A hammer that's excellent for nails isn't wrong for screws — it just produces worse results than the right tool. You have access to multiple capable AI tools. The question is whether you're using them deliberately or defaulting to whichever you opened first.*

*What each tool genuinely excels at. Claude: long-form reasoning, nuanced judgment, creative work where voice preservation matters, tasks where you want pushback rather than compliance. ChatGPT: code execution via Code Interpreter, image generation, voice mode. Gemini: Google Workspace integration, multimodal tasks, Google search grounding. Perplexity: current information with citations, competitive research. Open-weight models: high-volume API processing at lower cost, data privacy for self-hosted use.*

*The routing decision framework: four questions in sequence. Does this require real-time information? Yes → Perplexity or web-search-enabled tools. Does this require a specific ecosystem? Google Workspace → Gemini, code execution → ChatGPT, self-hosted → open-weight. Is this nuanced judgment or complex reasoning? Yes → Claude with Extended Thinking for the hardest problems. Does it require a specific characteristic strength? Voice, video analysis, code debugging, citable research.*

*Routing patterns. Research-to-analysis handoff: Perplexity gathers current sourced information, Claude reasons about and synthesizes it. Data-to-insight: ChatGPT Code Interpreter processes and visualizes, Claude interprets what it means. Draft-to-polish: open-weight model for first drafts at low cost, Claude for final refinement. Workspace-to-Claude loop: Gemini for native Google integration, Claude for deeper analysis.*

*When not to route: simple tasks where routing adds overhead, mid-conversation where context accumulates, tasks where the marginal quality difference doesn't justify friction, time-pressured situations.*

*The honest picture: capability differences between major closed tools have narrowed significantly. Routing is most useful at the extremes — specific capabilities one tool has that another lacks. The most durable Claude differentiator: nuanced judgment, pushback, careful analysis of complex material.*

*A routing framework converts a collection of tools into a deliberate system. The difference for tasks that matter: consistently better output than routing by default."*

---

## 🖥️ Visual Guide

**Screen 1:** Five tools as a toolkit — Claude, ChatGPT, Gemini, Perplexity, open-weight — each with its characteristic strength labeled.

**Screen 2:** The four routing questions — shown as a decision tree with routing outcomes.

**Screen 3:** Three routing patterns — Research-to-Analysis, Data-to-Insight, Draft-to-Polish — shown as handoff diagrams.

**Screen 4:** When not to route — four conditions where tool-matching adds friction without value.

**Screen 5:** Personal routing table template — task types, default tool, reason, notes — shown as fillable structure.

**Screen 6:** The 2026 capability landscape — where tools genuinely differ vs where differences are marginal.

**Screen 7:** *"A routing framework converts a collection of tools into a deliberate system."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Apply the Four Questions:** Take your five most common AI tasks. Apply the four routing questions to each. Does your current tool for each match the framework's recommendation? Where are the mismatches?

**Part 2 — Build Your Routing Table:** Using the template, build a personal routing table for your workflow. Be specific about task types — not "writing tasks" but "first-draft content creation," "copy editing," "voice preservation writing."

**Part 3 — Test a Handoff:** Take a research topic you need to understand. Use Perplexity to gather current sourced information, then bring that material to Claude for analysis and synthesis. Compare the combined result to what either tool would produce alone.

**Part 4 — Identify Your Claude-Specific Tasks:** Which of your tasks benefit specifically from Claude's characteristic approach — the nuanced judgment, the pushback, the careful handling of caveats? Those are the tasks where using Claude specifically (rather than whatever is convenient) produces the most differentiated value.

**Part 5 — The Decision Moment:** After 30 days of using your routing table, review it: which routing decisions were validated by the quality difference? Which routing decisions didn't produce a meaningful quality difference and should be simplified to "use whatever is open"?

---

## ✅ Quiz

**Question 1:** What is the central problem with using one AI tool for all tasks?

- A) Single-tool use violates the terms of service of most AI providers — using multiple tools is required for compliance
- B) A tool that excels at one type of task produces worse results than the right tool on other task types — routing deliberately to characteristic strengths consistently produces better output than defaulting to one tool ✅
- C) Single-tool users pay more — subscription costs are higher when concentrating usage on one platform
- D) One tool cannot handle the volume required for professional use — multiple tools are necessary to avoid rate limits

**Question 2:** For which task type is Perplexity specifically the right routing choice?

- A) Long-form reasoning and nuanced analysis — Perplexity's citation model produces more careful analytical output
- B) Current information research where the answer may have changed recently and seeing sources matters — Perplexity retrieves current, cited information better than Claude or ChatGPT in standard mode ✅
- C) Code generation and execution — Perplexity's technical capabilities are specifically optimized for programming tasks
- D) Voice interaction and real-time conversation — Perplexity's interface is specifically designed for conversational interaction

**Question 3:** What makes the "research-to-analysis handoff" pattern effective?

- A) It reduces total token consumption — splitting the task across tools uses fewer tokens than a single-tool approach
- B) It uses each tool where it's stronger: Perplexity retrieves current, sourced information better; Claude reasons about and synthesizes complex material better; the combined output exceeds what either tool produces alone on the full task ✅
- C) It enables parallel processing — both tools work simultaneously, reducing total task time
- D) It satisfies citation requirements — switching from research tool to analysis tool produces properly formatted academic citations

**Question 4:** When should you NOT use multi-model routing?

- A) For professional tasks — routing is only appropriate for casual personal use
- B) For simple tasks where routing adds overhead, mid-conversation where context accumulates, when marginal quality difference doesn't justify friction, and in time-pressured situations where tool selection takes time you don't have ✅
- C) For tasks costing more than $0.10 — at that cost threshold, routing adds expense rather than saving it
- D) Whenever Claude is capable of the task — routing is only for tasks Claude cannot handle

**Question 5:** What is the "draft-to-polish" routing pattern and why does it make economic sense?

- A) Using Perplexity for draft research and Claude for polishing the research into a final report — combining research capability with writing quality
- B) Using open-weight models (like GLM-5.2) for first drafts at significantly lower cost, then Claude for final refinement — first drafts don't require peak capability; final polish does; the cost savings from open-weight drafting can be significant at volume ✅
- C) Using Claude for drafts and human editors for polish — AI handles volume, humans handle quality
- D) Using ChatGPT for drafts and Gemini for polish — alternating between providers improves quality through diverse model perspectives

**Question 6:** What is the most durable differentiator for Claude compared to other major closed AI tools as of 2026?

- A) Context window size — Claude consistently supports the longest context windows among major AI providers
- B) Claude's characteristic approach to nuanced judgment, pushback, and careful handling of caveats — the trait that makes Claude worth routing to specifically rather than using whatever is convenient ✅
- C) Speed of response — Claude consistently processes requests faster than competing tools
- D) Image generation quality — Claude's visual output consistently surpasses other tools in creative quality

**Question 7:** What is the core mindset this lesson teaches about multi-model routing?

- A) Use as many AI tools as possible — breadth of tool usage consistently produces better outcomes regardless of task fit
- B) A routing framework converts a collection of capable tools into a deliberate system — routing by tool-specific strength rather than by habit or convenience consistently produces better output on the tasks that matter most ✅
- C) Simplify to one tool — the cognitive overhead of multi-tool routing always exceeds the quality benefit
- D) Route by cost only — always use the cheapest capable tool regardless of characteristic strengths

---

## 🔑 Key Takeaways

- Five tools with distinct strengths: Claude (nuanced reasoning, judgment, pushback), ChatGPT (code execution, image gen, voice), Gemini (Google Workspace, multimodal), Perplexity (current info with citations), open-weight (high-volume API, cost efficiency, privacy)
- Four routing questions: real-time info needed? → ecosystem integration needed? → nuanced judgment/reasoning? → specific characteristic strength?
- Three effective routing patterns: Research-to-Analysis (Perplexity → Claude), Data-to-Insight (ChatGPT Code Interpreter → Claude analysis), Draft-to-Polish (open-weight → Claude refinement)
- When not to route: simple tasks, mid-conversation with accumulated context, marginal quality difference, time pressure
- Build a personal routing table — then review and update after 30 days of use
- The honest 2026 picture: major tool differences narrowed; routing matters most at the extremes where specific capabilities differ
- Claude's most durable differentiator: nuanced judgment, pushback, careful analysis — the trait worth routing to specifically
- Routing framework converts tool collection into deliberate system — consistently better output on tasks that matter

---

## ➡️ Next Lesson

**Lesson 71 — Module 7 Capstone: Your Advanced Claude System**

*"Eight lessons of advanced technique. Lesson 71 is the Module 7 capstone — pulling everything together into a documented advanced system: your Projects architecture, your prompt chaining workflows, your MCP connections, your research framework, your routing table. The infrastructure that makes Advanced Module techniques run automatically rather than requiring deliberate recall."*
