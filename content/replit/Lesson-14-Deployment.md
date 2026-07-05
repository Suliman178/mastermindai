# MastermindAI — Replit Mastery
## Module 3 — Lesson 14
### "Deployment for Production — From Replit Preview to a Real Live App"

---

## 🎯 Goal

By the end of this lesson you'll know how to deploy a Replit app correctly for production — the right deployment type, environment configuration, custom domain setup, and the pre-deployment checklist that prevents the most common "works in preview, broken in production" problems. The core idea: deployment is not the last step — it's a configuration decision that affects your app's reliability, cost, and behavior from the moment you ship.

---

## 📖 Lesson Text

**The most common deployment mistake is treating it as a button to click at the end of building. Deployment type affects cost, availability, scaling behavior, and how environment variables work. Understanding the options before you deploy — and the pre-deployment checklist before you go live — is what separates a reliable production app from one that surprises you.**

---

**The three Replit deployment types: when to use each**

**Static deployment**
For: frontend-only apps (HTML, CSS, JavaScript) with no server-side processing.
Cost model: included in plans up to bandwidth limits; overage at $0.10/GiB.
Characteristics: fastest to deploy, no cold start, scales to unlimited traffic. Content is served from a CDN.

*Use for:* portfolio sites, landing pages, documentation, any app that doesn't need a server.

*Not for:* apps with backend logic, APIs, database operations, or anything that requires server-side code execution.

**Autoscale deployment**
For: full-stack apps that need a backend but don't need to be running 24/7.
Cost model: pay per compute unit when handling requests; free when idle.
Characteristics: scales from 0 to multiple instances based on traffic. Has a cold start (2-5 seconds for the first request after a period of inactivity). Not suitable for real-time or WebSocket apps.

*Use for:* most full-stack web apps, REST APIs, apps with variable traffic, apps that handle requests asynchronously.

*Not for:* real-time apps (WebSockets, live updates), apps where cold start latency is unacceptable, background job processors.

**Reserved VM deployment**
For: apps that need to be always running.
Cost model: fixed monthly cost per VM regardless of traffic.
Characteristics: always on, no cold start, supports WebSockets and long-lived connections. Most expensive option.

*Use for:* real-time apps (chat, collaborative tools, live dashboards), background workers, apps where 24/7 availability with no cold start is required.

*Not for:* apps with variable or low traffic where the always-on cost isn't justified.

---

**Environment configuration: production vs development**

A common source of production failures: code that behaves differently in Replit's development preview than in the deployed environment.

**Environment variables in production:**
Secrets set in your Replit workspace are available in Autoscale and Reserved VM deployments automatically. Verify this before going live: check that all required Secrets are set and named correctly.

**Common environment mismatches:**
- Hardcoded development URLs (localhost:3000 in production code → broken)
- Development API keys in production (Stripe test mode key → real charges fail)
- Missing production Secrets (SENDGRID_API_KEY set locally but not in deployment config)
- Debug logging enabled in production (leaks sensitive information)

**Environment configuration specification to Agent:**
*"Configure the app for production deployment: replace all hardcoded localhost URLs with environment-relative paths (or a BASE_URL environment variable). Add a NODE_ENV check that: disables verbose debug logging in production, enables proper error handling that doesn't expose stack traces to users, and sets appropriate security headers. Verify all environment variable references use process.env.[VARIABLE_NAME] and have sensible defaults or clear error messages if missing."*

---

**Custom domain setup**

A custom domain (yourapp.com instead of your-repl.replit.app) is available on paid plans:

1. **Add the domain in Replit:** Deployment settings → Custom domain → Add domain
2. **Configure DNS:** Replit shows you the DNS records to add (typically a CNAME record). Add these at your domain registrar (Namecheap, Cloudflare, Google Domains, etc.)
3. **Wait for propagation:** DNS changes propagate in 5 minutes to 48 hours. Replit automatically provisions an SSL certificate (HTTPS) once DNS is verified.

**What to tell Agent about the custom domain:**
*"The app will be deployed at [yourapp.com]. Update any absolute URL references (redirects after login, email links, webhook URLs registered with external services) to use this domain rather than a Replit subdomain or localhost."*

---

**The pre-deployment checklist**

Run through this before every production deployment:

**Security:**
- [ ] No API keys, passwords, or secrets in code (all in Secrets)
- [ ] No console.log statements outputting sensitive data (emails, tokens, database contents)
- [ ] Authentication working correctly in the production environment
- [ ] All API endpoints verify authentication before returning data
- [ ] HTTPS enforced (Replit handles this automatically, but verify no mixed content errors)

**Functionality:**
- [ ] All features tested in Autoscale preview (not just the development preview)
- [ ] Database connections working in production environment
- [ ] External service integrations tested with production credentials
- [ ] Error handling verified — what does the user see when something fails?
- [ ] Redirects and navigation working correctly with the production domain

**Performance:**
- [ ] No unnecessary blocking operations on the main thread
- [ ] Database queries include appropriate indexes (from Lesson 8)
- [ ] Large assets (images, files) served efficiently

**Environment:**
- [ ] All required environment variables set in Secrets
- [ ] No hardcoded localhost or development URLs
- [ ] Production credentials (not test/sandbox) for all external services

---

**Handling deployment-specific bugs**

"Works in preview, broken in production" is the most common post-deployment problem. Systematic diagnosis:

**Step 1 — Check deployment logs:**
In Replit's deployment panel, deployment logs show application errors. This is the first place to look.

**Step 2 — Verify environment variables:**
Shell into the deployed environment (not the development environment) and check `echo $VARIABLE_NAME` for each critical variable. A missing variable that the app treats as undefined is often the cause.

**Step 3 — Compare preview vs production URLs:**
If something works at preview.replit.app but not at yourapp.com, the issue is often a CORS configuration, cookie domain mismatch, or redirect that's hardcoded to the preview URL.

**Step 4 — Test the simplest possible endpoint:**
Create a `/api/health` endpoint that returns `{ status: "ok" }`. If this returns correctly, the deployment itself is working and the issue is in specific feature code.

---

**Deployment cost management**

Deployment costs are separate from Agent credits (covered in Lesson 9). Key points:

**Autoscale costs:** charged per compute unit when handling requests. Low-traffic apps: minimal cost. High-traffic apps: check the pricing calculator before launch.

**Reserved VM costs:** fixed monthly cost regardless of traffic. If your app doesn't need 24/7 availability, Autoscale is almost always more cost-effective.

**Static deployment:** very low cost for most apps. Primary cost is bandwidth if you're serving large files to many users.

**The deployment cost rule:** use the cheapest deployment type that meets your actual availability and performance requirements. Most apps don't need Reserved VM — Autoscale with its 2-5 second cold start is acceptable for most use cases.

---

**The mindset:**

Deployment is a configuration decision, not just a button. The right deployment type, correct environment configuration, custom domain setup, and pre-deployment checklist convert the final step from "fingers crossed" to "systematically verified." Apps that surprise their builders after deployment almost always violated one or more items on the checklist. Apply the checklist every time.

---

## 🎙️ Audio Script

*"The most common deployment mistake: treating it as a button to click at the end. Deployment type affects cost, availability, scaling, and environment behavior. Understanding the options before deploying — and running the checklist before going live — separates reliable production apps from surprising ones.*

*Three deployment types. Static: frontend-only, CDN-served, fastest and cheapest, no cold start, unlimited scale. Use for portfolio sites, landing pages, any app without server-side logic. Autoscale: full-stack apps with variable traffic, pay per compute unit when handling requests, free when idle, 2 to 5 second cold start after inactivity. Most web apps. Reserved VM: always running, no cold start, fixed monthly cost, for real-time apps, WebSockets, always-on requirements.*

*Environment configuration: production versus development. Check all Secrets are set and named correctly. Common mismatches: hardcoded localhost URLs, development API keys in production, missing Secrets in deployment config, debug logging enabled. Agent instruction: replace all hardcoded localhost URLs with environment-relative paths, add NODE_ENV check that disables verbose logging and enables proper error handling in production.*

*Pre-deployment checklist: security (no keys in code, no sensitive console logs, auth working, all API endpoints verified), functionality (tested in Autoscale preview not just development, database working, external services on production credentials, error handling verified), environment (all required variables in Secrets, no hardcoded localhost, production credentials for all services).*

*Four-step post-deployment diagnosis: deployment logs first, verify environment variables in the deployed environment, compare preview versus production URL behavior, test the simplest endpoint.*

*Deployment rule: use the cheapest type that meets actual requirements. Most apps don't need Reserved VM. Cold start is acceptable for most use cases.*

*Deployment is a configuration decision. The checklist converts 'fingers crossed' to 'systematically verified.'"*

---

## 🖥️ Visual Guide

**Screen 1:** Three deployment types — Static, Autoscale, Reserved VM — with cost model, cold start, and use case for each.

**Screen 2:** Common environment mismatches — hardcoded URLs, wrong credentials, missing Secrets, debug logging.

**Screen 3:** Pre-deployment checklist — security, functionality, performance, environment — as four sections.

**Screen 4:** Custom domain setup — three steps with DNS configuration.

**Screen 5:** Four-step post-deployment diagnosis — logs, environment variables, URL comparison, simplest endpoint test.

**Screen 6:** Deployment cost decision tree — when each type is appropriate.

**Screen 7:** *"Configuration, not just a button."* Pause. *"The checklist converts 'fingers crossed' to 'systematically verified.'"*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Deployment Type Decision:** For your course project, which deployment type is appropriate — Static, Autoscale, or Reserved VM? Write the reason, noting any features (WebSockets, real-time updates, background jobs) that would require Reserved VM.

**Part 2 — Environment Audit:** Review your code for any hardcoded localhost URLs or development values. Ask Agent to replace them with environment-relative references.

**Part 3 — Pre-Deployment Checklist:** Run through the security section of the pre-deployment checklist. Find and fix any items that fail.

**Part 4 — Deploy to Production:** Deploy your course project using the correct deployment type. Verify the deployment at the Replit subdomain URL.

**Part 5 — The Decision Moment:** After deploying, test the five authentication test cases from Lesson 11 and the two-account isolation test from Lesson 12 on the production URL (not the development preview). If any fail in production that passed in development, the environment configuration has a mismatch. Find and fix it before considering the app production-ready.

---

## ✅ Quiz

**Question 1:** What is the primary cost difference between Autoscale and Reserved VM deployment?

- A) Reserved VM is charged per API call while Autoscale has a flat monthly rate
- B) Autoscale charges per compute unit only when handling requests (free when idle); Reserved VM charges a fixed monthly cost regardless of traffic — for an app with variable or low traffic, Autoscale can cost significantly less; for an app that needs 24/7 availability with consistent load, Reserved VM may be more predictable ✅
- C) Autoscale includes a free tier while Reserved VM requires a paid plan
- D) Reserved VM is cheaper because it reserves capacity in advance at a lower per-unit rate

**Question 2:** What makes the 2-5 second cold start of Autoscale deployment unacceptable for some apps?

- A) Cold starts exceed the maximum latency tolerance of all professional web applications
- B) Real-time apps (chat, live collaboration, WebSockets, live dashboards) require persistent server connections that cold starts break — when the server restarts from idle, WebSocket connections are dropped and cannot be resumed; apps where time-sensitive requests must succeed immediately also can't tolerate cold start delays; for these cases, Reserved VM's always-on nature is required ✅
- C) Cold starts are caused by database connection issues, not deployment configuration
- D) Cold starts only affect the first user each day — subsequent users don't experience the delay

**Question 3:** What is the most common cause of "works in preview, broken in production" deployment failures?

- A) Replit's production environment uses different programming language versions than development
- B) Hardcoded localhost URLs or development values in production code — a redirect to localhost:3000 works in the development environment but fails in production where localhost doesn't refer to the app; missing environment variables that exist locally but weren't added to the deployment Secrets; or development credentials (Stripe test keys) that don't work in the production context ✅
- C) Production deployments run older versions of code than what was recently committed
- D) Browser caching prevents updated production code from loading for existing users

**Question 4:** Why does custom domain setup require updating webhook URLs registered with external services?

- A) External services stop sending webhooks to Replit subdomains after a custom domain is added
- B) External services send webhooks to the specific URL you registered with them — if you registered a Replit subdomain URL in Stripe, Stripe sends payment webhooks there even after you have a custom domain; you must update Stripe (and any other service) with the new production domain URL to receive webhooks at the correct endpoint ✅
- C) Custom domains require HTTPS, and webhook URLs registered with HTTP must be updated
- D) External services automatically update webhook URLs when they detect a custom domain

**Question 5:** What does the `/api/health` endpoint test during post-deployment diagnosis?

- A) It measures the response time of the deployed app — health endpoints benchmark performance
- B) It verifies that the deployment itself is functioning — if a simple endpoint returns correctly, the deployment configuration, environment startup, and basic routing are working; if health check fails, the issue is deployment-level; if health check passes but specific features fail, the issue is in the feature code or its specific dependencies (database, external service) ✅
- C) It checks all database connections and external service integrations simultaneously
- D) The health endpoint triggers Replit's monitoring system to begin tracking the deployment

**Question 6:** What does "NODE_ENV check" accomplish in production environment configuration?

- A) NODE_ENV determines which JavaScript version is available — production mode uses the latest Node.js
- B) NODE_ENV allows the app to behave differently in development vs production — in production: disable verbose debug logging that could expose sensitive data, use proper error handlers that return clean error messages without stack traces, enable security headers; in development: detailed logging and error details are valuable for debugging; the check is the mechanism that switches between these behaviors automatically ✅
- C) NODE_ENV must be set manually in Replit for each deployment — it doesn't default to "production"
- D) NODE_ENV check is a performance optimization that pre-compiles templates for production use

**Question 7:** What is the core mindset this lesson teaches about deployment?

- A) Deploy early and often — production deployment should happen as soon as basic features work to gather user feedback
- B) Deployment is a configuration decision requiring systematic preparation — choosing the right type (Static/Autoscale/Reserved VM based on actual requirements), configuring environments correctly, setting up custom domains, and running the pre-deployment checklist converts deployment from "fingers crossed" to "systematically verified"; apps that surprise their builders after deployment almost always skipped checklist items ✅
- C) Deployment is a one-time decision — choose the deployment type once and never change it
- D) Replit handles all deployment complexity automatically — no configuration decisions are required

---

## 🔑 Key Takeaways

- Three deployment types: Static (frontend-only, CDN, no cold start, cheapest), Autoscale (full-stack, pay per request, 2-5s cold start, most use cases), Reserved VM (always-on, fixed cost, for real-time/WebSocket/background apps)
- Common environment mismatches: hardcoded localhost URLs, development API keys in production, missing Secrets in deployment, debug logging enabled
- Environment configuration: replace all hardcoded URLs with environment-relative paths; NODE_ENV check for development vs production behavior
- Custom domain: add in deployment settings, configure DNS at registrar, update webhook URLs at external services with new domain
- Pre-deployment checklist: security (no secrets in code, no sensitive logs, auth verified, API endpoints protected), functionality (tested in Autoscale preview, database + external services on production credentials), environment (all Secrets set, no hardcoded localhost)
- Post-deployment diagnosis: check logs, verify Secrets in deployed environment, compare URLs, test simplest endpoint
- Deployment cost rule: cheapest type that meets actual requirements — most apps don't need Reserved VM
- Deployment is a configuration decision, not just a button — the checklist makes it systematic

---

## ➡️ Next Lesson

**Lesson 15 — Module 3 Capstone: Your Full-Stack Foundation**

*"Authentication, multi-user data, external integrations, and deployment covered. Lesson 15 is the Module 3 capstone — assembling these capabilities into a full-stack foundation checklist, completing the course project's first production-ready version, and establishing the patterns that Module 4 builds on."*
