# MastermindAI — Cursor Mastery
## Module 1 — Lesson 2
### "The Interface, the Four Modes, and Knowing Which One to Reach For"

---

## 🎯 Goal

By the end of this lesson you'll know exactly where each of Cursor's four core capabilities lives, and — more importantly — you'll have a real decision rule for which one to reach for on a given task. The core idea: knowing that Tab, Chat, Composer, and Agent Mode exist isn't the same as knowing which one fits a specific moment. Most of the friction people report in their first week with Cursor isn't a bug — it's using the wrong capability for the task in front of them.

---

## 📖 Lesson Text

**Someone asks Chat to "fix this bug across the whole file" and gets a helpful explanation instead of a fix. Someone else uses Agent Mode to ask "what does this function do?" and watches it start editing files nobody asked it to touch. Neither tool failed. Both were pointed at the wrong job.**

---

**Where each capability actually lives**

Because Cursor is a VS Code fork, the surrounding interface — file explorer, terminal, extensions panel — is exactly what anyone with VS Code experience already knows. The four AI capabilities sit inside that familiar shell:

**Tab** lives inline, directly in the editor, as you type. There's no separate panel to open — it appears as a suggestion the moment it has something useful to offer, and you accept or dismiss it without leaving the line you're on.

**Chat** lives in a sidebar panel, opened with a keyboard shortcut (commonly Cmd/Ctrl+L). You select code, ask a question, get an answer in the panel — the code itself is untouched unless you manually copy something back.

**Composer** lives in its own panel or mode, opened separately from Chat (commonly Cmd/Ctrl+I). This is where you describe a change in natural language and Cursor proposes edits across one or more files, which you review before they're applied.

**Agent Mode** is a mode within Composer, not a separate panel — the same interface, switched into a more autonomous setting where Cursor can execute terminal commands, run tests, and iterate without asking for approval at every step.

**The Agents Window**, introduced in Cursor 3.0, is different from all four: it's where a longer-running agent task can execute in the background — or hand off to cloud execution entirely — while you keep working on something else in the main editor. This is genuinely new territory for a code editor: the agent doesn't have to occupy your active session to keep making progress.

---

**The real decision rule**

This is the part worth internalizing, because it's the actual skill, not the location tour:

**Reach for Tab** when you're actively writing and want the small, next-step completion — passive, continuous, nearly zero risk since you're reviewing every suggestion as it appears.

**Reach for Chat** when you want to understand something — what does this function do, why is this pattern used here — and have no intention of the code changing as a result of the conversation.

**Reach for Composer** when you know specifically what needs to change, across one or a few files, and want to review the proposed edit before it's applied — a bounded, described change with a review step built in.

**Reach for Agent Mode** when the task is larger, you're comfortable with Cursor running terminal commands and iterating on its own, and you're willing to review the outcome rather than every individual step along the way.

**Reach for the Agents Window** when a task is going to take real time — a large refactor, a long test run — and you'd rather keep working on something else than watch it happen in your main session.

---

**Why the wrong choice creates friction that looks like a tool problem**

Chat asked to "fix" something won't touch your code — that's not a limitation, it's the capability working exactly as designed, just aimed at the wrong job. Agent Mode asked a simple factual question about your code may over-deliver, taking action where none was needed, because autonomous execution is what that mode is for. Neither of these is Cursor behaving unpredictably. Both are the direct, logical consequence of the decision rule above being skipped.

---

## 🎙️ Audio Script

*"Someone asks Chat to fix a bug across the whole file and gets a helpful explanation instead of a fix. Someone else uses Agent Mode to ask what a function does, and watches it start editing files nobody asked it to touch. Neither tool failed. Both were pointed at the wrong job.*

*Because Cursor is a VS Code fork, the surrounding interface is exactly what anyone with VS Code experience already knows. The four AI capabilities sit inside that familiar shell. Tab lives inline, as you type, no separate panel. Chat lives in a sidebar, opened with a shortcut — you ask, you get an answer, the code stays untouched. Composer lives in its own panel, where you describe a change and review proposed edits before they're applied. Agent Mode is a setting within Composer, not a separate panel — the same interface, switched into autonomous execution.*

*The Agents Window, from Cursor 3.0, is different from all four — a longer-running task executing in the background, or handed off to the cloud entirely, while you keep working on something else. Genuinely new territory: the agent doesn't have to occupy your active session to keep making progress.*

*The real decision rule. Tab for the small, next-step completion, passive and low-risk. Chat for understanding, with no intention of the code changing. Composer for a bounded, described change you want to review before it's applied. Agent Mode for something larger, where you're comfortable with autonomous execution and reviewing the outcome rather than every step. The Agents Window for anything that's going to take real time, so you're not stuck watching it happen.*

*The wrong choice creates friction that looks like a tool problem. It isn't. It's the decision rule being skipped."*

---

## 🖥️ Visual Guide

**Screen 1:** Cursor's full interface, with the familiar VS Code shell labeled, and the four AI capabilities highlighted in their actual locations.

**Screen 2:** Tab shown inline, mid-suggestion, with no panel open — the passive, continuous capability.

**Screen 3:** Chat's sidebar panel, a question asked, an answer given, code visibly unchanged.

**Screen 4:** Composer's panel, a described change, proposed edits shown for review before acceptance.

**Screen 5:** Agent Mode's autonomous execution — terminal commands running, files changing without step-by-step approval.

**Screen 6:** The Agents Window, a background task running while the main editor stays free for other work.

**Screen 7:** *"Neither tool failed."* Pause. *"Both were pointed at the wrong job."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Locate all four capabilities and the Agents Window** in your own Cursor installation, confirming the keyboard shortcuts that open each.

**Part 2 — Deliberately misuse one capability.** Ask Chat to make an actual code change, or ask Agent Mode a simple factual question. Notice exactly what happens.

**Part 3 — Redo the same request using the correct capability** per the decision rule, and compare the result.

**Part 4 — Try the Agents Window** on any task with a genuinely longer runtime, and confirm you can keep working elsewhere while it executes.

**Part 5 — The Decision Moment:** Think of a real task you'll actually need to do this week in a real codebase. Before opening Cursor, decide which of the four capabilities (or the Agents Window) fits it, and why — using the decision rule, not habit. That's the actual skill this lesson teaches.

---

## ✅ Quiz

**Question 1:** Why does the lesson describe Chat failing to modify code, when asked to "fix" something, as "not a limitation" but "the capability working exactly as designed"?

- A) Chat is built specifically for understanding and conversation about code, not for making changes — asking it to fix something is aiming a capability designed for one job at a different one, and its response (an explanation rather than an edit) is the correct behavior for what it's actually built to do ✅
- B) Chat is intentionally restricted to only answering questions about code that has already been fixed
- C) Chat is technically incapable of understanding requests related to bug fixes
- D) This behavior only occurs when Chat is used without an active internet connection

**Question 2:** What is the key structural difference between Composer and Agent Mode, given that Agent Mode is described as "a mode within Composer, not a separate panel"?

- A) Composer and Agent Mode are functionally identical, with the naming difference existing only for marketing purposes
- B) Composer proposes edits across one or more files that you review before they're applied; Agent Mode uses the same underlying interface but switches into a more autonomous setting, where Cursor can execute terminal commands and iterate without requiring approval at every individual step ✅
- C) Composer only works with a single file at a time, while Agent Mode is required for any task touching more than one file
- D) Agent Mode is a completely separate application that must be opened outside of Cursor's main interface

**Question 3:** What is genuinely new about the Agents Window, introduced in Cursor 3.0, compared to the other four capabilities?

- A) It's the only capability that requires an active internet connection to function
- B) It's the only capability compatible with VS Code's existing keybindings
- C) It's the only capability that doesn't require Cursor to be installed as a VS Code fork
- D) A longer-running agent task can execute in the background or hand off to cloud execution entirely, meaning the agent doesn't have to occupy your active editing session to keep making progress — a genuinely different relationship between the task and your own attention than any of the four core capabilities offer ✅

**Question 4:** According to the lesson's decision rule, what specifically determines whether a task calls for Composer versus Agent Mode?

- A) Whether you know specifically what needs to change and want to review the proposed edit before it's applied (Composer), versus whether the task is larger and you're comfortable with autonomous execution and terminal commands, reviewing the outcome rather than every individual step (Agent Mode) ✅
- B) The file count alone determines the choice — Composer for single-file tasks, Agent Mode for anything touching multiple files
- C) Composer is used exclusively for JavaScript projects, while Agent Mode is used exclusively for Python projects
- D) Composer is only available on paid Cursor plans, making Agent Mode the default choice for free-tier users

**Question 5:** Why does the lesson describe Agent Mode "over-delivering" on a simple factual question as a predictable consequence, rather than an unpredictable bug?

- A) Because Agent Mode technically cannot process factual questions of any kind
- B) Because autonomous execution — taking action based on a request — is specifically what Agent Mode is built to do; asking it a simple factual question still triggers that same autonomous behavior, since the mode doesn't distinguish between "answer this" and "act on this" the way Chat does, making action-without-explicit-need a direct, logical consequence of using the wrong capability for the task ✅
- C) Because this behavior only happens when Agent Mode is used without first opening the Agents Window
- D) Because Agent Mode requires a specific configuration setting to behave predictably

**Question 6:** Why does the lesson emphasize that Cursor's surrounding interface (file explorer, terminal, extensions panel) is "exactly what anyone with VS Code experience already knows"?

- A) Because this detail is unrelated to the lesson's actual focus on the four AI capabilities
- B) Because VS Code experience is a mandatory prerequisite for using any of Cursor's four core capabilities
- C) Because Cursor being a VS Code fork (established in Lesson 1) means the AI capabilities are the only genuinely new things to learn — the surrounding shell doesn't require separate study for anyone coming from a VS Code background, which is directly relevant to efficiently locating and using the four capabilities covered in this lesson ✅
- D) Because this detail only matters for users who have not yet completed Cursor's onboarding tutorial

**Question 7:** What is the core mindset this lesson teaches?

- A) All four of Cursor's capabilities should be used interchangeably, since they ultimately produce similar results regardless of which one is chosen
- B) Knowing where each capability lives in the interface is sufficient for using Cursor effectively, without needing a specific framework for choosing between them
- C) Friction that looks like a tool problem is often actually a mismatch between the task and the capability chosen for it — the real skill is a decision rule matching each capability (and the Agents Window) to the kind of task in front of you, not just knowing that four capabilities exist ✅
- D) Agent Mode should be the default choice for any task, since it offers the most capability regardless of what's actually needed

---

## 🔑 Key Takeaways

- Because Cursor is a VS Code fork, the surrounding interface is already familiar to anyone with VS Code experience — only the four AI capabilities are genuinely new to learn
- Tab lives inline as you type; Chat lives in a sidebar panel for understanding without changing code; Composer lives in its own panel for reviewed, bounded multi-file edits; Agent Mode is an autonomous setting within Composer's interface
- The Agents Window (Cursor 3.0) is genuinely different from the four core capabilities — a background or cloud-handed-off task that doesn't require your active session to keep progressing
- The real decision rule: Tab for passive small completions, Chat for understanding with no intended change, Composer for a bounded described change with review, Agent Mode for larger autonomous tasks, the Agents Window for anything with a genuinely long runtime
- Friction that looks like a tool malfunction is usually a capability mismatch — Chat not editing code, or Agent Mode over-delivering on a simple question, are both the correct behavior for the wrong job

---

## ➡️ Next Lesson

**Lesson 3 — Your First Real Task in Cursor**

*"You know where each capability lives and which one fits which job. Lesson 3 puts that decision rule to work on an actual task, start to finish — the first time this course asks you to build something real instead of exploring the interface."*
