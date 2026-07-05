# MastermindAI — Replit Mastery
## Module 3 — Lesson 12
### "Multi-User Data Models — Designing for Everyone"

---

## 🎯 Goal

By the end of this lesson you'll know how to design data models that work correctly when multiple users share an app — how to associate data with specific users, prevent data leakage between users, and build the query patterns that make multi-user apps secure and performant. The core idea: a single-user app that "works for me" becomes a multi-user app through deliberate data model design, not through adding authentication alone.

---

## 📖 Lesson Text

**The most common mistake after adding authentication is assuming the app is now multi-user. Authentication establishes who someone is — it doesn't automatically restrict what they can access. A task manager where any logged-in user can see any other user's tasks is authenticated but not multi-user. Multi-user apps require deliberate data model design that ties data to specific users and enforces access control at the data layer.**

---

**The user_id foreign key pattern**

The foundation of multi-user data design: every user-owned data record has a `user_id` column that references the `users` table. This creates the link between data and its owner.

**Schema example for a task management app:**
```sql
-- Users table (managed by auth system)
users (id, email, name, created_at)

-- Tasks owned by a user
tasks (
  id,
  user_id REFERENCES users(id) ON DELETE CASCADE,  -- Required
  title NOT NULL,
  description,
  status DEFAULT 'todo',
  created_at DEFAULT NOW(),
  updated_at DEFAULT NOW()
)
```

The `ON DELETE CASCADE` means: if a user is deleted, all their tasks are automatically deleted. This maintains referential integrity without requiring explicit cleanup.

**When to add user_id:**
Every table where rows belong to a specific user needs `user_id`. For the task example: tasks need it. A table of global categories that all users share doesn't need it.

---

**Row-level security: enforcing access at the database layer**

Adding `user_id` to a table creates the data relationship, but enforcing it requires filtering queries to only return data belonging to the current user. This can happen at two levels:

**Application-level filtering (most common):**
Every query for user-owned data includes `WHERE user_id = current_user_id`.

```sql
-- WRONG: returns all tasks for all users
SELECT * FROM tasks WHERE status = 'todo'

-- RIGHT: returns only the current user's tasks
SELECT * FROM tasks WHERE user_id = $1 AND status = 'todo'
```

Agent instruction: "All queries for user-owned data must filter by the current user's ID from the authenticated session. Never query user-owned tables without including the user_id filter."

**PostgreSQL Row Level Security (RLS) — stronger:**
PostgreSQL can enforce user-level access control at the database level, so even if your application code forgets the `user_id` filter, the database enforces it. More secure, slightly more complex to configure.

For most Replit apps, application-level filtering is sufficient. For apps handling sensitive data (financial, health, legal), RLS is worth the additional setup.

---

**Specifying multi-user requirements to Agent**

Multi-user requirements are commonly omitted from specifications because they're "obvious" — but Agent doesn't add them unless you specify them.

**Multi-user specification checklist:**
- [ ] All user-owned tables have user_id foreign key
- [ ] All queries for user-owned data filter by current user's ID
- [ ] No API endpoint returns data from multiple users unless explicitly designed to (admin views, shared data)
- [ ] The current user's ID comes from the authenticated session, not from request parameters (prevents users from passing another user's ID)
- [ ] User IDs are not exposed in URLs or client-visible fields where they could be guessed

**The critical rule for the last point:**
*"The current user's ID must be taken from the authenticated session, not from the request body or URL parameters. Users must not be able to access another user's data by changing an ID in the URL or request."*

---

**Shared data vs private data**

Not all data in a multi-user app belongs exclusively to one user. Understanding the different data ownership patterns helps design the right schema:

**Pattern 1 — User-private data**
Data that only the owner can see and modify.
*Examples:* personal notes, private settings, user profile details
*Implementation:* `user_id` filter on all queries, no access to others

**Pattern 2 — User-owned, optionally shared**
Data that the owner controls and can share with specific others.
*Examples:* shared documents, collaborative projects, shared lists
*Implementation:* owner `user_id` + a permissions table (user_id, resource_id, permission_level)

**Pattern 3 — Organizational data**
Data that belongs to an organization (team, company) rather than an individual user.
*Examples:* team tasks, company documents, shared templates
*Implementation:* `organization_id` instead of (or alongside) `user_id` + membership table

**Pattern 4 — Public data**
Data visible to all users or unauthenticated visitors.
*Examples:* public profiles, published content, directory listings
*Implementation:* no `user_id` filter on read queries; `user_id` still records who created it

Most apps combine multiple patterns. Specify which data falls under which pattern before asking Agent to build queries.

---

**The permissions table pattern for shared data**

For Pattern 2 (user-owned, optionally shared), a permissions table is the standard approach:

```sql
-- Projects owned by a user
projects (id, owner_user_id, name, created_at)

-- Other users who have access to a project
project_members (
  project_id REFERENCES projects(id) ON DELETE CASCADE,
  user_id REFERENCES users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'viewer',  -- viewer, editor, admin
  joined_at DEFAULT NOW(),
  PRIMARY KEY (project_id, user_id)
)
```

Access query: "Get all projects where the current user is either the owner OR appears in project_members."

```sql
SELECT p.* FROM projects p
LEFT JOIN project_members pm ON p.id = pm.project_id
WHERE p.owner_user_id = $current_user_id
   OR pm.user_id = $current_user_id
```

This pattern is more complex to implement but gives you granular control over who can access what.

---

**Testing multi-user data isolation**

After implementing multi-user data models, test isolation explicitly:

1. **Create two test accounts.** Register User A and User B.
2. **Create data as User A.** Add tasks, projects, or whatever the app stores.
3. **Log in as User B.** Can User B see User A's data? The answer must be no.
4. **Attempt direct access.** If User A's task has ID 123, try accessing `/api/tasks/123` while logged in as User B. Should return 403 Forbidden.
5. **Test shared data patterns.** If your app has shared data, verify that sharing works as intended and that unshared data remains private.

Test 4 is the most important. It directly tests that the API enforces access control beyond just filtering the list view.

---

**The mindset:**

Authentication answers "who are you?" Data isolation answers "what can you access?" These are separate questions requiring separate design decisions. Adding authentication without designing for data isolation creates an app where users can theoretically access each other's data through direct API calls, URL manipulation, or developer tools — a vulnerability that's invisible in casual testing but exploitable in production. Design for data isolation from the start; retrofitting it after the fact requires touching every query in the application.

---

## 🎙️ Audio Script

*"Authentication establishes who someone is. It doesn't automatically restrict what they can access. A task manager where any logged-in user can see any other user's tasks is authenticated but not multi-user. Multi-user apps require deliberate data model design.*

*The user_id foreign key pattern: every user-owned data record has a user_id column referencing the users table. ON DELETE CASCADE means deleting a user automatically deletes their data. Every table where rows belong to a specific user needs user_id.*

*Application-level filtering: every query for user-owned data includes WHERE user_id equals the current authenticated user's ID. Never query user-owned tables without the user_id filter. Agent instruction: 'All queries for user-owned data must filter by the current user's ID from the authenticated session. Never from request parameters.'*

*That last point is critical: the user's ID comes from the authenticated session, never from URL parameters or request body. Users must not be able to access another user's data by changing an ID in the URL.*

*Four data ownership patterns. User-private: only owner can see and modify. User-owned optionally shared: owner controls who sees it. Organizational: belongs to a team or company. Public: visible to all. Specify which data falls under which pattern before asking Agent to build queries.*

*Four-test isolation verification: create two accounts, create data as User A, log in as User B and confirm no access, and directly test API endpoints with User B's session against User A's resource IDs. The fourth test is most important — direct API access tests whether server-side access control actually works.*

*Authentication answers who are you. Data isolation answers what can you access. These are separate questions requiring separate design decisions. Design for data isolation from the start."*

---

## 🖥️ Visual Guide

**Screen 1:** Authentication vs data isolation — two separate questions, two separate design decisions.

**Screen 2:** user_id foreign key pattern — schema example with ON DELETE CASCADE.

**Screen 3:** Application-level filtering — wrong query (all tasks) vs right query (user's tasks only).

**Screen 4:** Four data ownership patterns — private, optionally shared, organizational, public — with examples.

**Screen 5:** Permissions table pattern for shared data — schema and access query.

**Screen 6:** Four-test isolation verification — the test that proves access control actually works.

**Screen 7:** *"Authentication answers who you are."* Pause. *"Data isolation answers what you can access."* Pause. *"Design for both."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Data Ownership Audit:** Review your course project's data model. Which tables contain user-owned data? Which pattern (private, optionally shared, organizational, public) applies to each?

**Part 2 — Schema Update:** Ensure every user-owned table has a user_id foreign key. If any are missing, specify this addition to Agent.

**Part 3 — Query Audit:** Ask Agent to show you every database query in the app. Are all queries for user-owned data filtered by user_id? If not, report the specific queries that need the filter added.

**Part 4 — Isolation Test:** Create two test accounts. Log in as each and verify that data created by one is not visible to the other. Test direct API access with mismatched user/resource IDs.

**Part 5 — The Decision Moment:** After the isolation tests, is there any case where your course project data should be visible across users? If yes, define the data ownership pattern and the sharing mechanism. If no, confirm that all user-owned data is isolated. Either way, document the decision — it affects every query you'll add in Modules 3 and 4.

---

## ✅ Quiz

**Question 1:** Why is adding authentication not sufficient to make an app multi-user?

- A) Authentication is only the first step — it must be combined with authorization middleware that checks all routes
- B) Authentication establishes identity but doesn't restrict data access — without deliberate data model design (user_id foreign keys, query filters), an authenticated user can still access other users' data through direct API calls or URL manipulation; multi-user design requires tying data to specific users and enforcing that relationship in every query ✅
- C) Authentication fails for more than one concurrent user — database connections can't handle multiple authenticated sessions
- D) Authentication requires a separate database — the auth database can't share storage with the application database

**Question 2:** What does ON DELETE CASCADE accomplish in the user_id foreign key relationship?

- A) It automatically logs deleted data before removal for audit purposes
- B) When a user record is deleted, all their associated data is automatically deleted by the database — this maintains referential integrity without requiring application code to explicitly delete associated records; without it, deleting a user leaves orphaned records (tasks, posts, etc.) with no owning user ✅
- C) It prevents deletion of users who have associated data — cascade means all records must be deleted manually first
- D) It synchronizes deletion across multiple database tables simultaneously for consistency

**Question 3:** Why must the current user's ID come from the authenticated session rather than from request parameters?

- A) Request parameters have character limits that don't accommodate UUID-format user IDs
- B) If users can supply their own ID in the request, they can supply any user's ID — accessing `/api/tasks?user_id=another_user_id` would return another user's tasks; the server must always determine who the requester is from the validated session, not from attacker-controllable input ✅
- C) Request parameters are not available in all HTTP methods — POST and DELETE don't support query parameters
- D) Session-based user IDs perform better than parameter-based IDs because the database can cache session lookups

**Question 4:** What is the primary advantage of PostgreSQL Row Level Security (RLS) over application-level query filtering?

- A) RLS is faster — database-level filtering outperforms application code by 10x
- B) RLS enforces access control even when application code forgets the user_id filter — if a developer writes a query without the WHERE user_id clause, application-level filtering fails silently; RLS makes the database itself reject or filter unauthorized access, so a missed filter in application code doesn't create a data exposure vulnerability ✅
- C) RLS is required for PostgreSQL deployments with more than 10 users
- D) RLS eliminates the need for authentication — it handles both identity and access control

**Question 5:** What does the permissions table pattern enable for user-owned data?

- A) It replaces the user_id foreign key with a more flexible access control mechanism
- B) It allows user-owned data to be shared with specific other users at defined permission levels — the owner retains control while specific collaborators can access or modify the data according to their role; without a permissions table, data is either fully private or fully public with no middle ground ✅
- C) Permissions tables are required by Replit for any app with more than one user
- D) It enables users to transfer ownership of data to another user without creating a new record

**Question 6:** Why is directly testing an API endpoint (e.g., `/api/tasks/123` while logged in as a different user) the most important isolation test?

- A) Direct endpoint testing is faster than UI-based testing — it skips rendering overhead
- B) API endpoints may enforce access control differently than the UI layer — the list view might correctly filter by user, but the individual item endpoint might fetch by ID only without checking ownership; testing direct access verifies that the server-side access control is enforced at the resource level, not just in list queries ✅
- C) Direct testing is required by Replit before deployment approval
- D) UI-based testing is unreliable for multi-user scenarios — browser state interferes with isolation testing

**Question 7:** What is the core mindset this lesson teaches about multi-user app design?

- A) Multi-user support is added incrementally — start with single-user, then expand to multi-user when you have real users
- B) Authentication and data isolation are separate design questions requiring separate decisions — authentication establishes who the user is; data isolation determines what they can access; failing to design for isolation produces an app that appears to work correctly in casual testing but is exploitable through direct API access; retrofit is expensive, requiring changes to every query in the application ✅
- C) Multi-user apps always require third-party auth services — custom auth cannot support data isolation
- D) Data isolation is primarily a performance concern — it matters only for apps with thousands of users

---

## 🔑 Key Takeaways

- Authentication ≠ multi-user: authentication establishes identity; data isolation determines access; both require deliberate design
- user_id foreign key: every user-owned table has user_id REFERENCES users(id) ON DELETE CASCADE
- Application-level filtering: every query for user-owned data includes WHERE user_id = current_authenticated_user_id — never from request parameters
- Four data ownership patterns: private (user_id filter always), optionally shared (permissions table), organizational (org_id), public (no user filter on reads)
- Permissions table pattern: for shared data — project_members(project_id, user_id, role) + access query includes LEFT JOIN
- Critical security rule: user's ID from authenticated session, never from URL or request body
- Four-test isolation verification: two accounts, User A creates data, User B cannot see it, direct API access with mismatched IDs returns 403
- Design for isolation from the start — retrofitting requires touching every query in the application

---

## ➡️ Next Lesson

**Lesson 13 — APIs and External Services — Connecting Your App to the World**

*"Data model secured. Lesson 13 covers external service integration — connecting your Replit app to third-party APIs: payment processing, email sending, AI services, data providers. The patterns that make external integrations reliable, secure, and debuggable."*
