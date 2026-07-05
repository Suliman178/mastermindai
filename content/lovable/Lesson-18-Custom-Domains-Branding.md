# MastermindAI — Lovable Mastery
## Module 4 — Lesson 18
### "Custom Domains and Branding at Scale"

---

## 🎯 Goal

By the end of this lesson you'll know how to set up a custom domain correctly, what changes about your app's behavior once you move off the default Lovable subdomain, and the branding considerations that matter as your project moves from internal prototype to something you'd actually show a customer or investor. The core idea: a custom domain is one of the simplest changes in this entire course to execute, and one of the most consequential signals to anyone encountering your app for the first time.

---

## 📖 Lesson Text

**Lesson 1 noted that custom domains require the Starter tier or above. This lesson is about what actually happens when you set one up — the technical steps, the things that quietly need updating elsewhere in your app once your URL changes, and the branding judgment calls that matter once your app is meant to look like a real product rather than something built in an afternoon.**

---

**Why the default subdomain matters more than it might seem**

Your app's default deployment lives at a Lovable subdomain (`yourapp.lovable.app`). This is genuinely fine, even appropriate, for early prototyping, internal tools, or testing with a handful of users — nobody reasonably expects a weekend prototype to have its own domain.

The moment this stops being appropriate is specific and recognizable: when you're sharing the link with someone you want to take the product seriously — an investor, a paying customer, a stakeholder evaluating whether to commit budget — the subdomain itself sends a signal, independent of how polished the actual app is. A custom domain doesn't make your app better; it removes a specific, easily-avoidable reason for someone to subconsciously discount it before they've even looked at it.

---

**Setting up a custom domain: the actual steps**

**Step 1 — Acquire a domain**, if you don't already have one, through any standard domain registrar (this is entirely outside Lovable — a normal annual purchase, typically $10-15/year for a standard `.com`).

**Step 2 — Connect it in Lovable's project settings**, in the custom domain area covered as a supporting panel back in Lesson 2. You'll typically add the domain and Lovable provides the specific DNS records you need to configure.

**Step 3 — Configure DNS at your registrar**, pointing your domain to Lovable's hosting using the records provided in Step 2. This step happens outside Lovable's interface, at whichever registrar or DNS provider you're using.

**Step 4 — Wait for propagation and verification.** DNS changes aren't instant — this can take anywhere from a few minutes to (rarely) up to 48 hours, depending on your registrar and existing DNS configuration. Once verified, your custom domain becomes the live URL for your app.

This entire process is typically far simpler than equivalent steps in code-first deployment environments, consistent with Lovable's broader design philosophy of automating infrastructure complexity.

---

**What quietly needs updating once your domain changes**

This is the part of custom domain setup most often missed, and it connects directly back to integrations covered earlier in this course:

**Any hardcoded references to your old subdomain.** If any part of your app — an email template (Lesson 16's Resend integration), a redirect after authentication (Lesson 11), a webhook URL registered with Stripe (Lesson 12) — references your old Lovable subdomain explicitly rather than referring to "the current domain" generically, those references need updating.

**Webhook URLs registered with external services specifically deserve a direct check.** Stripe sends webhook events to a URL you registered with them; if that URL was your old subdomain and you haven't updated it, payment confirmations and other Stripe events may stop reaching your app correctly after the domain change — a subtle, easy-to-miss failure mode precisely because the app might otherwise appear to be working fine on the surface.

**The specification to give Lovable when changing domains:**
*"We're moving from the Lovable subdomain to [yourdomain.com]. Check for and update any place in the app — email templates, redirect URLs, webhook configurations — that references the old subdomain explicitly rather than the current domain generically."*

This is the explain-first technique from Lesson 7 applied proactively rather than reactively — asking Lovable to surface what might need attention, rather than discovering a broken webhook after the fact.

---

**Branding beyond just the domain**

A custom domain is the most consequential single branding decision, but a few related details matter for the same "looks like a real product" judgment:

**Favicon and page title.** Easy to overlook, easy to fix through Visual Edits or a direct chat request — the small icon in a browser tab and the title that appears there are part of how an app reads as deliberate rather than default.

**Email sender identity.** If you're using Resend (Lesson 16) for transactional email, the sender name and address users see matter — an email from a generic or obviously-default address reads differently than one that matches your actual brand and domain.

**Consistent visual identity across the custom domain and any marketing surfaces.** If you have a separate marketing or landing page (built in Lovable or elsewhere) pointing to your app, confirming the visual identity is consistent between them is worth a deliberate check, the same verification instinct applied to branding rather than functionality.

---

**The judgment call: when is this worth doing**

Connecting back to the progressive-complexity instinct that should run throughout serious building: a custom domain is genuinely low-cost to set up (the steps above, plus a modest annual domain fee) and genuinely high-signal once it matters. The judgment call isn't really about *whether* to do it eventually — it's about *timing*:

**Worth doing now if:** you're actively sharing your app with people whose first impression matters to your goals (early customers, potential collaborators, anyone you're trying to convince).

**Reasonable to defer if:** your project is still in pure internal validation, used only by you and close collaborators who already understand it's a work in progress, and the subdomain genuinely isn't costing you anything yet.

---

**The mindset:**

A custom domain is one of the highest-leverage, lowest-effort changes covered in this entire course — a few straightforward technical steps, a modest annual cost, and a meaningful shift in how your app is perceived by anyone encountering it for the first time. The discipline that matters isn't the setup itself, which Lovable makes genuinely simple; it's remembering to check the places — webhooks, email templates, redirects — where your old subdomain might be quietly hardcoded, since those are exactly the kind of unverified-assumption gaps this course has emphasized throughout Module 3 and 4.

---

## 🎙️ Audio Script

*"Custom domains require the Starter tier or above. This lesson is about what actually happens when you set one up — the steps, what quietly needs updating elsewhere, and the branding judgment calls that matter once your app needs to look like a real product.*

*Why the default subdomain matters: genuinely fine for early prototyping and internal tools. The moment this stops being appropriate is specific — sharing the link with someone you want to take the product seriously. A custom domain doesn't make your app better; it removes a specific, easily-avoidable reason for someone to subconsciously discount it.*

*Four setup steps: acquire a domain through any standard registrar, connect it in Lovable's project settings, configure the DNS records at your registrar, wait for propagation and verification. Typically simpler than equivalent steps in code-first environments.*

*What quietly needs updating: any hardcoded references to your old subdomain — email templates, authentication redirects, and especially webhook URLs registered with Stripe. A subtle, easy-to-miss failure mode, because the app might otherwise appear to be working fine on the surface while payment confirmations silently stop arriving. The specification to give Lovable proactively: check for and update any place referencing the old subdomain explicitly.*

*Branding beyond the domain: favicon and page title, email sender identity matching your actual brand, consistent visual identity across the app and any marketing surfaces.*

*The timing judgment: worth doing now if you're actively sharing with people whose first impression matters to your goals. Reasonable to defer if you're still in pure internal validation and the subdomain genuinely isn't costing you anything yet.*

*The discipline that matters isn't the setup itself, which Lovable makes genuinely simple — it's remembering to check the places where your old subdomain might be quietly hardcoded."*

---

## 🖥️ Visual Guide

**Screen 1:** The subdomain-to-custom-domain moment — when it stops being appropriate, illustrated with the audience-perception framing.

**Screen 2:** Four setup steps — acquire, connect, configure DNS, wait for propagation.

**Screen 3:** What quietly needs updating — email templates, redirects, webhooks — with the Stripe webhook failure mode highlighted.

**Screen 4:** The proactive specification to give Lovable when migrating domains.

**Screen 5:** Branding beyond domain — favicon, email sender identity, visual consistency.

**Screen 6:** The timing judgment — worth doing now vs reasonable to defer.

**Screen 7:** *"Low-cost to set up, high-signal once it matters."* Pause. *"The discipline is checking what's quietly hardcoded."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Readiness Assessment:** Apply the timing judgment from this lesson to your course project. Is this worth doing now, or reasonable to defer? Be honest rather than defaulting to "do it because the lesson covers it."

**Part 2 — Domain Setup (if applicable):** If you've decided it's worth doing, acquire a domain and walk through the four setup steps.

**Part 3 — The Hardcoded-Reference Check:** Whether or not you're migrating domains right now, ask Lovable the proactive specification question from this lesson — what currently references the subdomain explicitly? This is useful information even before an actual migration.

**Part 4 — Webhook Audit (if you completed Lesson 12):** If your project has Stripe payments configured, specifically check whether the registered webhook URL would need updating in a domain migration.

**Part 5 — The Decision Moment:** Beyond the domain itself, pick one branding detail from this lesson (favicon, email sender identity) that your project is currently missing or has left at a generic default. Fix that one thing now — it's typically a five-minute Visual Edits or chat task with disproportionate signal value.

---

## ✅ Quiz

**Question 1:** According to the lesson, what specifically determines when moving off the default Lovable subdomain becomes appropriate, rather than this being a fixed timeline or project-age threshold?

- A) The subdomain should be replaced exactly 30 days after a project's first deployment, regardless of its actual usage
- B) The relevant trigger is recognizable and specific: when you're sharing the link with someone whose first impression matters to your goals (an investor, a paying customer, a stakeholder) — the subdomain sends a signal independent of the app's actual polish, and a custom domain removes a specific, easily-avoidable reason for someone to subconsciously discount the product before evaluating it on its merits ✅
- C) A custom domain becomes appropriate only once a project has processed its first real payment, per the verification milestones from Lesson 12
- D) Subdomain replacement timing is determined entirely by Lovable's plan tier, with no judgment call involved on the builder's part

**Question 2:** Why does the lesson specifically highlight Stripe webhook URLs as deserving "a direct check" during a domain migration, rather than treating all hardcoded references equally?

- A) Stripe technically charges an additional fee for any webhook URL change, making this the only financially consequential reference to check
- B) A broken webhook URL after a domain change is described as a particularly subtle, easy-to-miss failure mode precisely because the app might otherwise appear to be working fine on the surface — payment confirmations and other Stripe events would silently stop reaching the app, which is a more consequential and harder-to-notice failure than, for example, a broken favicon or an outdated page title ✅
- C) Webhooks are the only type of reference that can be hardcoded; all other integrations automatically detect domain changes
- D) This highlight is purely illustrative and not meant to suggest webhooks deserve more scrutiny than other hardcoded references

**Question 3:** How does the lesson connect the proactive domain-migration specification ("check for and update any place that references the old subdomain explicitly") to Lesson 7's debugging discipline?

- A) It does not connect to Lesson 7 at all; the two lessons address entirely unrelated topics
- B) The specification is explicitly described as "the explain-first technique from Lesson 7 applied proactively rather than reactively" — instead of waiting to discover a broken webhook or redirect after the fact (a reactive debugging scenario), asking Lovable to surface potential issues before they cause a problem applies the same underlying technique (asking for current-state understanding before acting) to a preventive rather than corrective context ✅
- C) Lesson 7's debugging discipline only applies to bugs discovered by end users, not to proactive infrastructure changes like domain migration
- D) This connection requires the MCP server integration from Lesson 17 to actually function

**Question 4:** What is the distinction the lesson draws between "the technical setup of a custom domain" and "the discipline that actually matters" during the migration process?

- A) The technical setup is described as the harder, more error-prone part, while checking for hardcoded references is trivial by comparison
- B) Lovable makes the technical setup (acquiring a domain, connecting it, configuring DNS, waiting for propagation) genuinely simple and largely automated; the discipline that actually matters is remembering to check the places — webhooks, email templates, redirects — where the old subdomain might be quietly hardcoded, since these are the kind of unverified-assumption gaps the course has emphasized throughout Modules 3 and 4, not the mechanical setup steps themselves ✅
- C) There is no meaningful distinction; both the setup and the verification are equally automated by Lovable's platform
- D) The technical setup requires coding knowledge while the verification step does not, making this purely a skill-level distinction

**Question 5:** Why does the lesson include "email sender identity" as a branding consideration connected to Resend (Lesson 16), rather than treating domain and email branding as unrelated topics?

- A) Resend technically requires a custom domain to function at all, making this a hard platform dependency rather than a branding choice
- B) If transactional email (covered in Lesson 16) is sent from a generic or obviously-default sender address, it reads differently to a recipient than email matching the app's actual brand and domain — this connects the custom-domain branding discussion to a feature already covered earlier in the module, illustrating that "looks like a real product" extends beyond the URL itself to other user-facing touchpoints like email ✅
- C) Email sender identity is entirely unrelated to domain branding; the lesson presents this connection inaccurately
- D) This consideration only applies to apps using the Business tier's advanced email features

**Question 6:** What does the lesson's "reasonable to defer" criterion specifically describe, and why is this framed as equally valid to "worth doing now"?

- A) Deferring is presented as a mistake that should always be corrected as soon as possible, with no genuine validity to the choice
- B) Deferral is reasonable specifically when a project is still in pure internal validation, used only by the builder and close collaborators who already understand it's a work in progress, and the subdomain genuinely isn't costing anything yet — this is framed as equally valid to acting now because the lesson's broader judgment is about *timing* based on actual audience and goals, not a universal recommendation to always set up a custom domain immediately regardless of project stage ✅
- C) Deferral is only reasonable for projects on the Free tier, since custom domains require Starter or above regardless of timing judgment
- D) The criteria for deferral and immediate action are identical, making this distinction meaningless in practice

**Question 7:** What is the core mindset this lesson teaches about custom domains as a category of change?

- A) Custom domains are a low-priority cosmetic detail that should be addressed only after every other feature in the app is fully complete
- B) A custom domain is one of the highest-leverage, lowest-effort changes covered in this course — genuinely simple technical steps and a modest annual cost, paired with a meaningful shift in how the app is perceived by anyone encountering it for the first time; the discipline that matters isn't the mechanical setup (which Lovable automates well) but remembering to verify the quietly-hardcoded references (webhooks, email templates, redirects) that could otherwise create a subtle, hard-to-notice failure after migration ✅
- C) Domain setup should always be deferred until a project has confirmed product-market fit, regardless of who is currently viewing the app
- D) Branding considerations beyond the domain itself (favicon, email sender identity) are unimportant details not worth a builder's attention at any project stage

---

## 🔑 Key Takeaways

- The default subdomain is genuinely fine for prototyping; the trigger for moving off it is specific — sharing with an audience whose first impression matters to your goals
- Four setup steps: acquire domain (external registrar), connect in Lovable's project settings, configure DNS at the registrar, wait for propagation and verification
- Stripe webhook URLs deserve particular scrutiny during migration — a broken webhook is a subtle failure mode since the app can otherwise appear to be working fine
- The proactive migration specification applies Lesson 7's explain-first technique preventively rather than reactively
- Branding beyond the domain: favicon/page title, email sender identity (connecting to Lesson 16's Resend integration), visual consistency across surfaces
- The timing judgment is about audience and goals, not a fixed schedule — worth doing now vs reasonable to defer are both legitimate answers depending on actual project stage
- Core mindset: technical setup is genuinely simple; the real discipline is verifying quietly-hardcoded subdomain references don't survive the migration

---

## ➡️ Next Lesson

**Lesson 19 — Scaling Considerations: What Changes as Your App Gains Real Traction**

*"Domain and branding covered. Lesson 19 addresses what genuinely changes — technically, economically, and operationally — as your verified, production-ready app moves from a handful of test users to real, sustained traction. The practical considerations across cost, performance, and Lovable's own limits at scale."*
