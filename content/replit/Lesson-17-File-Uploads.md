# MastermindAI — Replit Mastery
## Module 4 — Lesson 17
### "File Uploads and Media Handling"

---

## 🎯 Goal

By the end of this lesson you'll know how to accept, store, and serve user-uploaded files in any Replit app — with the validation, security, and storage patterns that prevent the most common file handling mistakes. The core idea: file uploads touch authentication, storage, security, and performance simultaneously. Getting them right requires specifying all four dimensions to Agent.

---

## 📖 Lesson Text

**File uploads are deceptively complex. The browser part (choosing a file) is trivial. The server part — validating file type and size, storing it securely, serving it efficiently, associating it with the correct user — involves decisions that Agent won't make correctly without specific instruction. This lesson gives you those instructions.**

---

**The four dimensions of file upload handling**

**Dimension 1 — Validation (what files are accepted)**
File type, file size, and quantity limits must all be specified. Without them, Agent may accept any file of any size.

**Dimension 2 — Storage (where files live)**
Files can be stored in Replit's filesystem, in an external object storage service (Cloudflare R2, AWS S3, Backblaze B2), or as database records (for small files). Each has different cost, persistence, and serving characteristics.

**Dimension 3 — Security (who can access uploaded files)**
Files need access control just like database records. A file uploaded by User A shouldn't be accessible to User B unless shared.

**Dimension 4 — Performance (how files are served)**
Large files served directly from your server consume bandwidth and compute. External storage services (CDNs) serve files more efficiently and don't consume your Replit's compute resources.

---

**Storage options for Replit apps**

**Option 1 — Replit's filesystem (development only)**
Files stored in the Repl's filesystem persist within a session but are not reliable for production — Replit may reset the filesystem during deployments or maintenance. Only use this for development and testing.

**Option 2 — External object storage (recommended for production)**
Cloudflare R2, AWS S3, Backblaze B2 — all provide durable, scalable file storage with CDN serving. Files stored externally persist independently of your Repl's state.

*Cloudflare R2 is particularly well-suited for Replit apps:*
- No egress fees (unlike S3) — you don't pay for serving files to users
- S3-compatible API — Agent knows how to use it
- Free tier: 10 GB storage, 1 million read operations per month

*Agent instruction for Cloudflare R2:*
*"Integrate Cloudflare R2 for file storage. Store credentials as R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, and R2_BUCKET_NAME in Secrets. Use the S3-compatible API (endpoint: https://[account-id].r2.cloudflarestorage.com). Files should be stored with the path: [user_id]/[timestamp]-[sanitized-filename]. Generate a pre-signed URL for serving files rather than serving them directly from the server."*

**Option 3 — Database storage (small files only)**
Binary data can be stored in PostgreSQL as BYTEA fields. Only practical for very small files (under 100KB) — icons, thumbnails, small PDFs. Not for photos, videos, or documents.

---

**The complete file upload specification**

Before asking Agent to implement file uploads, specify all four dimensions:

```
FILE UPLOAD SPECIFICATION: [Feature name]

What files are accepted:
- File types: [image/jpeg, image/png, application/pdf — be specific]
- Max file size: [5MB per file]
- Max files per upload: [1 / up to 5]

Storage:
- Service: [Cloudflare R2 / AWS S3 / database]
- File path pattern: [user_id/timestamp-filename]
- Credentials in Secrets: [R2_ACCESS_KEY_ID, etc.]

Security:
- Authentication required: [yes — use current user's session]
- Access control: [files only accessible to owner / owner and shared users / public]
- File serving: [pre-signed URLs expiring in 1 hour / public CDN URL]

Validation (server-side):
- MIME type verified server-side (not just the file extension or browser claim)
- File size verified after upload, not just from browser claim
- Filename sanitized (no path traversal characters)
- Virus scanning: [yes via [service] / no — acknowledge risk]

Database record:
- Store in: [files] table with columns: id, user_id, filename, storage_key,
  file_size, mime_type, created_at
- Associate with: [which other table — e.g., task_id for task attachments]

Error handling:
- File too large: return 413 with user-friendly message
- Wrong file type: return 415 with allowed types in message
- Storage failure: return 500, log error, do not expose storage details
```

---

**Critical security requirements**

File uploads have specific security vulnerabilities that Agent must address:

**Server-side MIME type validation**
Never trust the browser's reported file type. A malicious user can rename a PHP script to `photo.jpg` and upload it. Server-side validation reads the actual file content (magic bytes) to verify the file type.

*Agent instruction:* "Validate file MIME type server-side using the file's actual content (magic bytes / file signature), not the extension or browser-reported content-type. Use the 'file-type' npm package or equivalent."

**Filename sanitization**
Uploaded filenames can contain path traversal sequences (`../../etc/passwd`) or special characters that create issues. Always sanitize.

*Agent instruction:* "Sanitize uploaded filenames: strip all path components, replace special characters with underscores, limit to 100 characters. Generate a UUID-based storage key rather than using the original filename for the storage path."

**Serving files securely**
For private files, serve them through pre-signed URLs that expire rather than public URLs. This prevents sharing links that work indefinitely.

*Agent instruction:* "Generate pre-signed URLs expiring in [60 minutes] when serving private files. Store only the storage key in the database — generate the URL at request time. Never store permanent public URLs for private files."

---

**The upload flow**

The complete upload flow Agent should implement:

1. User selects file in browser
2. Frontend validates file type and size (client-side check — UX only, not security)
3. Frontend sends file to your server endpoint (`POST /api/upload`)
4. Server validates file type (magic bytes), size, and authentication
5. Server generates a sanitized storage key
6. Server uploads file to external storage (R2/S3)
7. Server creates a database record linking the file to the user and associated entity
8. Server returns the file ID (not the URL — generate URLs on demand)
9. Frontend updates UI to show the uploaded file

---

**Testing file upload implementation**

Five tests for file upload:

1. **Happy path:** upload a valid file of the correct type and size — verify it appears in the UI and is retrievable
2. **Wrong file type:** attempt to upload a disallowed file type — verify rejection with appropriate error message
3. **Oversized file:** attempt to upload a file exceeding the size limit — verify rejection before or immediately after upload
4. **Filename attack:** attempt to upload with a filename containing `../` path traversal — verify it's sanitized
5. **Access control:** attempt to retrieve another user's file using its storage key — verify it's rejected or the pre-signed URL has expired

---

**The mindset:**

File uploads are one of the most common sources of security vulnerabilities in web apps — specifically because they appear simple (just a file input, right?) but touch every security layer. Server-side validation, filename sanitization, access-controlled serving, and external storage all require explicit specification. The file upload specification template in this lesson covers every security requirement that Agent needs to implement correctly.

---

## 🎙️ Audio Script

*"File uploads are deceptively complex. The browser part — choosing a file — is trivial. The server part: validating file type and size, storing securely, serving efficiently, associating with the correct user. Four dimensions require specification.*

*Four dimensions. Validation: file type, max size, quantity limits. Storage: Replit filesystem for development only, external object storage for production. Security: access control, file serving via pre-signed URLs. Performance: serve from CDN, not from your server directly.*

*Storage options. Replit filesystem: not reliable for production — may reset during deployments. External object storage recommended. Cloudflare R2 is particularly suited: no egress fees, S3-compatible API, 10 GB free. Store with path user_id slash timestamp-sanitized-filename.*

*Critical security requirements. Server-side MIME type validation using file content, not extension or browser claim — a renamed PHP script can be uploaded if you only check the extension. Filename sanitization: strip path components, replace special characters, use UUID-based storage key. Pre-signed URLs expiring in 60 minutes for private files — never permanent public URLs.*

*The upload flow: browser selection, client-side UX check, POST to server endpoint, server validates magic bytes and auth, server generates sanitized storage key, uploads to external storage, creates database record, returns file ID only, frontend updates UI.*

*Five tests: happy path, wrong file type, oversized file, filename path traversal attack, and access control on another user's file.*

*File uploads touch every security layer simultaneously. Server-side validation, sanitization, access-controlled serving, external storage — all require explicit specification. The template in this lesson covers every requirement Agent needs to get it right."*

---

## 🖥️ Visual Guide

**Screen 1:** Four dimensions of file upload handling — validation, storage, security, performance.

**Screen 2:** Storage options — Replit filesystem (dev only), Cloudflare R2 (recommended), database (small files) — with characteristics.

**Screen 3:** File upload specification template — four sections with example values.

**Screen 4:** Three critical security requirements — MIME type validation, filename sanitization, pre-signed URLs.

**Screen 5:** The upload flow — nine steps from file selection to UI update.

**Screen 6:** Five file upload tests — with what each verifies.

**Screen 7:** *"File uploads appear simple. They touch every security layer."* Pause. *"Specify all four dimensions."*

---

## 💪 Exercise — Do This Right Now

**Part 1 — Dimension Assessment:** Does your course project need file uploads? If yes, specify each of the four dimensions: what file types, what storage service, what access control, what serving approach.

**Part 2 — R2 Setup:** If using Cloudflare R2, create an account and bucket. Add the four Secrets (account ID, access key, secret key, bucket name) to your Repl.

**Part 3 — Full Specification:** Complete the file upload specification template for your feature.

**Part 4 — Implement and Test:** Ask Agent to implement file uploads using your specification. Run all five tests. Does the filename sanitization test pass?

**Part 5 — The Decision Moment:** After implementing file uploads, check the storage path of an uploaded file. Is it using the user_id/timestamp-UUID pattern? If not, the storage key is predictable — which means anyone who can guess the key can access the file. Verify the pattern and fix if needed before considering file uploads production-ready.

---

## ✅ Quiz

**Question 1:** Why should files not be stored in Replit's filesystem for production apps?

- A) Replit's filesystem has a file size limit that prevents production use
- B) Replit's filesystem may be reset during deployments or platform maintenance — files stored there are not reliably durable; for production apps where uploaded files must persist, external object storage (R2, S3) stores files independently of the Repl's state and guarantees durability ✅
- C) Replit's filesystem doesn't support binary file formats — only text files can be stored
- D) Filesystem storage in Replit doesn't support access control — all stored files are publicly accessible

**Question 2:** Why must MIME type validation happen server-side using magic bytes rather than relying on the browser's reported content type?

- A) Browser-reported content types are encoded differently than server-side content types
- B) The browser's reported MIME type comes from the browser and can be manipulated — a malicious user can rename a PHP script or executable to `photo.jpg` and the browser will report it as `image/jpeg`; magic bytes (the actual binary signature at the start of the file content) cannot be easily faked and are what the file actually is; server-side validation using magic bytes is the only reliable check ✅
- C) Magic byte validation is required by Cloudflare R2's upload API
- D) Browser content-type validation requires user permission that most browsers don't grant by default

**Question 3:** What security risk do permanent public URLs for private files create?

- A) Permanent URLs expose the storage service's internal routing configuration
- B) Permanent public URLs allow indefinite access to files regardless of whether the user's account is still valid, whether sharing was revoked, or whether the file should still be accessible — once a URL is shared or discovered, it provides permanent access; pre-signed URLs that expire after a defined period ensure that access control is re-evaluated at each access attempt ✅
- C) Permanent URLs consume more storage bandwidth than pre-signed URLs
- D) Permanent public URLs don't support HTTPS — they use HTTP only

**Question 4:** What is the "path traversal attack" that filename sanitization prevents?

- A) An attack where the attacker traverses the database schema to access other users' file records
- B) An attack where a malicious filename containing `../../etc/passwd` or similar sequences causes the server to write or read files outside the intended upload directory — on a server that stores uploaded files with their original names, this could overwrite system files or expose sensitive configuration; filename sanitization strips path components and sanitizes special characters before using any part of the original filename ✅
- C) Path traversal refers to the URL routing logic, not filenames — it's a routing vulnerability
- D) An attack that traverses multiple uploads to reconstruct deleted files from partial data

**Question 5:** Why should the server return a file ID rather than the storage URL after a successful upload?

- A) File IDs are shorter than storage URLs, reducing the HTTP response size
- B) The storage URL should be generated on-demand at request time rather than stored — this allows the access control check to happen at serving time (is the requesting user still authorized to access this file?), enables URL expiration for security, and allows the storage service or URL structure to change without updating database records ✅
- C) External storage services don't return URLs until files are served — the URL is only available at retrieval time
- D) Storing storage URLs in the database violates the normalization principles required for PostgreSQL

**Question 6:** What does the "access control" file upload test verify that the happy path test doesn't?

- A) The access control test verifies that file uploads work for non-admin users
- B) It verifies that a user cannot retrieve another user's uploaded file — the happy path confirms you can upload and retrieve your own file; the access control test confirms that User B cannot access User A's files by knowing or guessing the storage key or file ID; this tests server-side access control rather than just the upload functionality ✅
- C) The access control test verifies that uploaded files are encrypted at rest
- D) It tests that file uploads work when the user has restricted permissions in their account

**Question 7:** What is the core mindset this lesson teaches about file upload implementation?

- A) File uploads are simple features that Agent handles correctly without specific instruction
- B) File uploads touch validation, storage, security, and performance simultaneously — each dimension requires explicit specification; the deceptive simplicity of the browser file input hides the complexity of server-side type validation, sanitization, secure storage, access-controlled serving, and efficient delivery; the specification template ensures Agent addresses all four dimensions rather than implementing only the visible parts ✅
- C) File uploads should be avoided — the security complexity makes them too risky for most Replit apps
- D) External storage is optional — Replit's filesystem is sufficient for most production file upload needs

---

## 🔑 Key Takeaways

- Four file upload dimensions: validation (type, size, quantity), storage (where files live), security (access control, serving), performance (CDN vs direct server)
- Replit filesystem: development only — may reset during deployments; use external storage for production
- Cloudflare R2 recommended: no egress fees, S3-compatible, 10 GB free — store as user_id/timestamp-UUID
- Complete specification template covers: accepted types/sizes, storage service + credentials, access control, serving approach, database record structure, error handling
- Three critical security requirements: server-side MIME validation via magic bytes (not extension), filename sanitization (strip paths, special chars, UUID-based storage key), pre-signed expiring URLs for private files
- Upload flow: client UX check → POST to server → server validates (magic bytes + auth) → sanitize key → upload to storage → DB record → return file ID
- Five tests: happy path, wrong type, oversized, path traversal filename, access control on another user's file
- File uploads touch every security layer — explicit specification prevents Agent's defaults from creating vulnerabilities

---

## ➡️ Next Lesson

**Lesson 18 — Replit's 160+ Integrations and MCP Tools**

*"File uploads covered. Lesson 18 goes to Replit's integration layer — the 160+ third-party connections available through OpenInt, how MCP tools extend Agent's capabilities, and the workflow for connecting your app to external services through Replit's built-in integration system rather than building custom API connections."*
