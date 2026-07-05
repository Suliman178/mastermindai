# MastermindAI — Replit Mastery
## Module 3 — Lesson 13
### "APIs and External Services — Connecting Your App to the World"

---

## 🎯 Goal

By the end of this lesson you'll know how to integrate external APIs into any Replit app — how to specify the integration to Agent, how to handle credentials securely, and the error handling patterns that make external integrations reliable. The core idea: most valuable apps connect to the outside world. The patterns in this lesson make those connections work correctly and fail gracefully.

---

## 📖 Lesson Text

**External service integration is where Replit apps graduate from "useful toys" to "real applications." The integration patterns are consistent across services: credentials in Secrets, server-side API calls (never from the browser), error handling for every call, and testing against real services before assuming the integration works.**

---

**The golden rules of external API integration**

Four rules that apply to every external service, regardless of what the service does:

**Rule 1 — Credentials belong in Secrets**
Every API key, client secret, or access token belongs in Replit's Secrets manager. Agent must be instructed to use Secrets; it sometimes defaults to requesting keys in conversation or writing them into code comments.

**Rule 2 — API calls happen on the server, not the browser**
Never call external APIs directly from browser-side JavaScript. The browser call exposes your API key in network traffic visible to anyone using developer tools. Server-side calls keep keys on the server.

*"The [Service Name] API calls must happen in the server-side code (Node.js/Express/Python). Never in the React/frontend code. The frontend should call our own API endpoints, which in turn call [Service Name]."*

**Rule 3 — Every API call has error handling**
External services fail: rate limits, downtime, authentication errors, malformed requests. Every call needs a try-catch (or equivalent) with meaningful error messages.

**Rule 4 — Test with real credentials before building further**
After Agent implements an integration, verify it works with real API calls before building features on top of it. A broken integration discovered five features later requires unwinding much more work.

---

**Common external service categories and their integration patterns**

**Email services (SendGrid, Postmark, Resend)**

Agent instruction:
*"Integrate [Service] for sending transactional emails. API key is available as [SERVICE]_API_KEY in Secrets. Create a server-side email service module that accepts (to, subject, body) and sends via [Service]'s API. Use this module for: welcome emails on registration, password reset emails, notification emails. All email sending must happen server-side. Include error handling that logs failures without exposing API details to the frontend."*

**Stripe (payment processing)**

Stripe requires specific security handling that Agent knows if you specify it:

*"Integrate Stripe for payment processing. STRIPE_SECRET_KEY in Secrets for server-side operations. STRIPE_PUBLISHABLE_KEY in Secrets for the frontend (this one can go to the client). Use Stripe's official SDK. Implement: checkout session creation (server-side), webhook endpoint for payment events (/api/webhooks/stripe), and webhook signature verification using STRIPE_WEBHOOK_SECRET from Secrets. Never process payments without verifying the webhook signature."*

**OpenAI / AI services**

*"Integrate OpenAI's API for [specific feature]. OPENAI_API_KEY in Secrets. All OpenAI calls happen server-side — never expose the API key to the frontend. The frontend sends user input to /api/ai/[endpoint], the server calls OpenAI and returns the result. Include: rate limiting per user (max 10 requests per minute), error handling for API failures, and cost controls (max_tokens: 2000 per call)."*

**SMS (Twilio)**

*"Integrate Twilio for SMS notifications. TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN in Secrets. TWILIO_PHONE_NUMBER in Secrets for the sending number. All SMS sending happens server-side. Include: phone number validation before sending, error handling for invalid numbers, and a delivery status logging mechanism."*

---

**Webhooks: receiving data from external services**

Many services push data to your app via webhooks — HTTP POST requests to an endpoint you specify. Setting up webhook handling correctly is different from calling external APIs:

**Server-side webhook endpoint:**
*"Create a webhook endpoint at /api/webhooks/[service] that: (1) verifies the webhook signature (the verification method is specific to each service — use [Service]'s SDK or the verification method in their documentation), (2) processes the webhook event type, (3) returns 200 OK quickly — do any processing asynchronously. Never return an error for unrecognized event types (return 200 with an 'unhandled event' log)."*

**Why signature verification matters:**
Without it, anyone can POST to your webhook endpoint pretending to be the external service. For payment webhooks (Stripe, PayPal), missing signature verification is a critical security vulnerability that could allow fake payment confirmations.

---

**Error handling patterns for external services**

External API calls fail in predictable ways. Agent should implement these error categories:

**Network failures:** the external service is unreachable.
```
try {
  const result = await externalService.call(params)
  return result
} catch (error) {
  if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
    // Log the error, return a user-friendly message
    throw new Error('Service temporarily unavailable. Please try again.')
  }
  throw error  // Re-throw unexpected errors
}
```

**Rate limits:** too many requests in a time window.
Instruction: "If the [Service] API returns a 429 rate limit response, retry after the Retry-After header value (or 60 seconds if not provided). Limit retries to 3 attempts."

**Authentication failures:** expired or invalid API key.
Instruction: "If the [Service] API returns 401 or 403, log the error with 'Check API key configuration' as context, and return a 500 error to the frontend. Don't expose credential details in error messages."

**Service-specific errors:** invalid parameters, resource not found.
Instruction: "Translate [Service] error codes to user-friendly messages. A 404 from the external service should return a 404 to our frontend with a description of what wasn't found. A validation error should return the validation message if safe to display."

---

**Testing external integrations**

**Step 1 — Use sandbox/test credentials first**
Most services have test environments (Stripe has test mode, Twilio has test numbers, SendGrid has a sandbox). Use these for development to avoid affecting real accounts or sending real emails.

**Step 2 — Verify the connection exists**
After Agent implements the integration, test the simplest possible call first: "Call the /api/test/[service] endpoint I created and verify it returns a successful response." Don't assume it works — verify it.

**Step 3 — Test error scenarios**
Test with intentionally bad credentials. Test with invalid input. Verify that errors are handled gracefully and don't expose sensitive information.

**Step 4 — Production credentials at the end**
Switch to production credentials (in Secrets) only when the integration is verified in test mode and you're ready to go live.

---

**The integration specification template**

For any external service integration, use this template before asking Agent:

```
EXTERNAL SERVICE INTEGRATION: [Service Name]

Purpose: [What feature this enables]
Service documentation: [URL if you have it]

Credentials:
- [CREDENTIAL_NAME]: stored as [SECRET_KEY_NAME] in Secrets
- [Note: publishable/public keys that are safe for frontend]

API calls needed:
- [Action 1]: server-side, triggered by [user action], returns [result]
- [Action 2]: server-side, triggered by [event], returns [result]

Error handling:
- Rate limit: [retry policy]
- Failure: [user-facing message]
- Auth failure: [log + 500]

Testing:
- Test credentials available: [yes/no, and if yes, the test mode setup]
- Webhook testing: [ngrok/localtunnel/Replit preview URL for webhook testing]

Security requirements:
- All API calls server-side (never browser)
- Credentials via Secrets only
- Webhook signature verification required: [yes/no]
```

---

**The mindset:**

External integrations are the feature that make apps genuinely useful — they connect your app to real-world capabilities (payments, messaging, AI, data). The discipline of server-side calls, Secrets for credentials, comprehensive error handling, and test-before-build makes the difference between an integration that works reliably and one that works sometimes and fails silently. The template is the discipline made systematic.

---

## 🎙️ Audio Script

*"External service integration is where Replit apps graduate from useful toys to real applications. The patterns are consistent across services: credentials in Secrets, server-side API calls, error handling for every call, test before building on top.*

*Four golden rules. Credentials in Secrets — never in code. API calls on the server, never the browser — browser-side calls expose your API key in network traffic visible to anyone with developer tools. Every API call has error handling — external services fail predictably. And test with real credentials before building further.*

*Common service patterns. Email services: send via server-side module that accepts to/subject/body, all email sending server-side. Stripe: server-side for secret key, publishable key can go to frontend, webhook endpoint with signature verification — never process payments without verifying the webhook signature. OpenAI: all calls server-side, rate limiting per user, max_tokens controls to manage cost. Twilio: server-side, phone validation, delivery status logging.*

*Webhooks: external services push data to your endpoint via HTTP POST. Signature verification is critical — without it, anyone can POST to your webhook pretending to be the service. For payment webhooks, missing signature verification allows fake payment confirmations.*

*Three error categories to handle: network failures (return user-friendly 'service unavailable'), rate limits (retry with Retry-After header, max 3 attempts), authentication failures (log with context, return 500, never expose credential details).*

*Four-step integration testing: sandbox credentials first, verify the connection with the simplest possible call, test error scenarios deliberately, switch to production credentials only when test mode is verified.*

*The integration template applied before every new service: purpose, credentials, API calls needed, error handling, testing plan, security requirements. That template is what makes integrations reliable."*

---

## 🖥️ Visual Guide

**Screen 1:** Four golden rules — Secrets, server-side, error handling, test first — as a checklist.

**Screen 2:** Server-side vs browser-side API calls — what's visible in network traffic for each.

**Screen 3:** Common service patterns — Email, Stripe, OpenAI, Twilio — key instruction points for each.

**Screen 4:** Webhook architecture — external service → your endpoint → signature verification → processing.

**Screen 5:** Three error categories — network failure, rate limit, auth failure — with handling approach.

**Screen 6:** Four-step integration testing — sandbox → verify connection → error scenarios → production.

**Screen 7:** *"The discipline that makes integrations reliable, not occasional."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Service Selection:** Identify one external service that would add genuine value to your course project (email notifications, AI features, data enrichment, payments). Write down which service and why.

**Part 2 — Fill the Template:** Complete the integration specification template for your chosen service before asking Agent anything.

**Part 3 — Sandbox Setup:** Create a developer account and get test/sandbox credentials for your chosen service. Add them to Secrets.

**Part 4 — Implement and Test:** Ask Agent to implement the integration using your template. Test the connection. Test error handling deliberately (wrong credentials, invalid input).

**Part 5 — The Decision Moment:** After the integration works in test mode, are you ready to switch to production credentials? What's your checklist before flipping that switch? Write it down — that checklist is your production readiness gate for any external service.

---

## ✅ Quiz

**Question 1:** Why must external API calls always happen server-side rather than in browser JavaScript?

- A) Browser JavaScript is slower than server-side code for API calls
- B) Browser-side API calls include the API key in network requests that are visible in developer tools — any user with a browser can open the Network tab, see the API call, and extract the key; server-side calls keep the key on the server where only your application code can access it ✅
- C) External APIs reject requests from browser JavaScript — they only accept calls from server environments
- D) Browser-side API calls violate cross-origin policies that prevent all external requests

**Question 2:** What specifically makes missing webhook signature verification a critical security vulnerability for payment webhooks?

- A) Without signature verification, webhook data is encrypted and unreadable
- B) Without signature verification, anyone can POST to your webhook endpoint pretending to be the payment provider — they could send a fake "payment_completed" event, triggering your app to grant access, ship products, or credit accounts for payments that never occurred; signature verification proves the request came from the actual service, not an attacker ✅
- C) Signature verification is required by PCI DSS and its absence makes the integration illegal
- D) Without signature verification, the webhook endpoint doesn't return the correct status code

**Question 3:** Why should API integration testing start with sandbox credentials rather than production credentials?

- A) Sandbox credentials are free while production credentials incur per-call charges
- B) Sandbox testing prevents real-world consequences during development — sending test emails vs real emails, charging test cards vs real cards, sending test SMS vs real messages; bugs discovered in sandbox mode are fixed before they affect real users or incur real costs; switching to production only when the integration is fully verified in test mode is the standard practice ✅
- C) Production credentials don't work in Replit's development environment
- D) Replit's Secrets manager requires sandbox credentials to be stored first

**Question 4:** What should the retry policy be for rate limit responses (429) from external APIs?

- A) Immediately retry the request 10 times before returning an error to the user
- B) Retry after the Retry-After header value from the response (or 60 seconds if not provided), limit retries to 3 attempts — this respects the service's rate limit timing rather than creating additional load, and the 3-attempt limit prevents indefinite retrying that could mask a deeper problem ✅
- C) Log the rate limit error and immediately return an error to the user without retrying
- D) Cache the API response and serve the cached version until the rate limit resets

**Question 5:** What is the correct behavior when an external API returns an authentication error (401/403)?

- A) Return the authentication error details to the frontend to help the user troubleshoot
- B) Log the error with "Check API key configuration" as context and return a 500 Internal Server Error to the frontend — the authentication failure is a server configuration problem, not a user error; the error message to the user should not reveal that an API key is involved, and the API key details should never appear in logs or error responses ✅
- C) Prompt the user to re-enter the API key through a frontend form
- D) Retry the request with the API key from a backup credential store

**Question 6:** What does the "publish key vs secret key" distinction in Stripe integration mean for security?

- A) Both keys must be kept server-side — Stripe prohibits frontend use of either key type
- B) The publishable key is designed for browser-side use (it can only initiate client-side UI flows, not process payments or access sensitive data); the secret key must never leave the server (it can charge cards, issue refunds, and access all account data); keeping the secret key server-side while allowing the publishable key in frontend code is by design ✅
- C) The publishable key is less important and can be shared publicly without security implications
- D) Both keys are interchangeable — Stripe uses them for different geographic regions

**Question 7:** What is the core mindset this lesson teaches about external service integration?

- A) Avoid external dependencies — building everything in-house produces more reliable apps than integrating third-party services
- B) Consistent discipline (Secrets for credentials, server-side calls, comprehensive error handling, sandbox-first testing) converts external integrations from "works sometimes" to "works reliably" — each rule addresses a specific failure mode; the integration specification template applied before every new service makes discipline systematic rather than intermittent ✅
- C) External integrations should be the last feature added — they're too complex for early development
- D) Use a single integration platform (Zapier or Make) for all external services — direct API integration is unnecessarily complex for Replit apps

---

## 🔑 Key Takeaways

- Four golden rules: Secrets for credentials, server-side API calls (never browser), error handling for every call, test with sandbox before production
- Server-side rule: browser-side calls expose API keys in network traffic visible in developer tools
- Service-specific patterns: Email (server-side module), Stripe (server-side + signature verification + webhook), OpenAI (server-side + rate limiting + max_tokens), Twilio (server-side + phone validation)
- Webhooks: external services POST to your endpoint — signature verification is mandatory for security; missing it for payments allows fake payment confirmations
- Three error categories: network failure (user-friendly retry message), rate limit (respect Retry-After, max 3 retries), auth failure (log + 500, never expose credential details)
- Testing sequence: sandbox credentials → verify connection → test error scenarios → production credentials only when fully verified
- Integration specification template: purpose, credentials, API calls needed, error handling, testing plan, security requirements
- External integrations are what make apps genuinely useful — the discipline makes them reliable

---

## ➡️ Next Lesson

**Lesson 14 — Deployment for Production — From Replit Preview to a Real Live App**

*"External integrations working. Lesson 14 covers the final step from prototype to production: configuring deployment correctly, custom domains, environment configuration, and the pre-deployment checklist that prevents the most common 'works locally, broken in production' problems."*
