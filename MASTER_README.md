# ReviewReply AI — Master Project README

> **IMPORTANT: This file is the master instruction and progress tracker for this project.**
>
> AI coding assistants must read this entire file before writing any code.
>
> Work on ONLY ONE STEP at a time. Never move to the next step without my explicit verification.

---

# 1. Project Overview

**Project Name:** ReviewReply AI

**Project Type:** AI-powered SaaS for Google Business Profile Review Management.

**Target Market:** India

**Main Goal:**

Build a SaaS platform that automatically fetches Google Business Profile reviews, generates professional AI replies using Claude API, and manages automatic posting and owner approvals.

The platform should support:
- Hindi reviews
- Hinglish reviews
- English reviews

### Main Workflow

1. User visits the landing page.
2. User creates an account or logs in.
3. User completes business onboarding.
4. User connects Google Business Profile.
5. Application fetches Google reviews.
6. Claude AI analyses each review.
7. AI generates an appropriate reply.
8. Safe reviews can be automatically posted.
9. Risky reviews require owner approval.
10. Owner can approve, reject, edit or regenerate replies.
11. Dashboard displays review and reply analytics.

---

# 2. Technology Stack

Use the following technologies:

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Frontend and backend |
| TypeScript | Programming language |
| Tailwind CSS | Styling |
| Supabase | PostgreSQL database |
| Supabase Auth | Authentication |
| Claude API | AI review analysis and reply generation |
| Google Business Profile API | Fetching and replying to reviews |
| Vercel | Deployment |
| Vercel Cron | Scheduled review fetching |

### Important Development Rules

- Use Next.js App Router.
- Use TypeScript everywhere.
- Use reusable React components.
- Keep API keys on the server.
- Never expose Google refresh tokens to the browser.
- Use Supabase Row Level Security.
- Use responsive mobile-first design.
- Write beginner-friendly, maintainable code.
- Do not add unnecessary dependencies.
- Do not use dummy functionality when implementing real features.
- Explain every important implementation in simple Hindi-English.

---

# 3. PROJECT DEVELOPMENT RULES (VERY IMPORTANT)

AI MUST FOLLOW THESE RULES STRICTLY.

### Rule 1: One Step at a Time

Complete only the currently active step.

For example:

- Current step: STEP 1
- AI must implement STEP 1 only.
- AI must not start STEP 2 automatically.

### Rule 2: Wait for My Verification

After completing a step:

1. Explain what was created.
2. List all modified and created files.
3. Give commands to run the project.
4. Give manual testing instructions.
5. Provide a verification checklist.
6. STOP and wait for my confirmation.

Do not continue automatically.

### Rule 3: Verification Commands

I will send one of these messages:

**To approve a step:**

`VERIFIED STEP 1`

**To report a problem:**

`STEP 1 FAILED: [describe error]`

**To request a correction:**

`FIX STEP 1: [describe required changes]`

Only when I send the correct VERIFIED message can you start the next step.

### Rule 4: Update This README

After completing each step, update the progress tracker below.

Change:
- PENDING → IN PROGRESS when starting.
- IN PROGRESS → COMPLETED only after my verification.

Never mark a step completed just because you generated its code.

### Rule 5: Do Not Skip Steps

- Do not create future-step functionality early.
- Do not generate the entire project in one response.
- Do not assume a feature is working without testing.
- Do not overwrite existing working code unnecessarily.
- If something from a previous step needs modification, explain why.

### Rule 6: Explain Simply

I have basic coding knowledge.

Explain:
- What we are building.
- Why we are building it.
- Which files are involved.
- How the code works.
- How to test it.

Use simple Hindi-English.

---

# 4. PROJECT PROGRESS TRACKER

This is the single source of truth for development progress.

| Step | Module | Status |
|---|---|---|
| 01 | Project Setup + Landing Page | COMPLETED |
| 02 | Login, Signup,forgot password  + Authentication | PENDING |
| 03 | Protected Routes + User Dashboard Layout | PENDING |
| 04 | Business Onboarding Wizard | PENDING |
| 05 | Supabase Database + RLS | PENDING |
| 06 | Business Settings Page | PENDING |
| 07 | Google OAuth Integration | PENDING |
| 08 | Google Business Location Selection | PENDING |
| 09 | Google Reviews Fetching | PENDING |
| 10 | Claude AI Integration | PENDING |
| 11 | AI Reply Generation + Risk Detection | PENDING |
| 12 | Review Approval Dashboard | PENDING |
| 13 | Approve, Reject + Regenerate | PENDING |
| 14 | Google Reply Posting | PENDING |
| 15 | Automatic Review Polling | PENDING |
| 16 | DRY_RUN + Error Logging | PENDING |
| 17 | Analytics Dashboard | PENDING |
| 18 | Billing + Subscription Foundation | PENDING |
| 19 | Security + Complete Testing | PENDING |
| 20 | Vercel Production Deployment | PENDING |

**Current Active Step: STEP 2**

**Last Verified Step: STEP 1**

**Next Allowed Step: STEP 2**

---

# 5. STEP-BY-STEP DEVELOPMENT PLAN

## STEP 1 — Project Setup + Landing Page

**Status: COMPLETED**

Goal: Create the initial Next.js application and a professional SaaS landing page.

### Tasks

- Initialize Next.js with TypeScript.
- Configure Tailwind CSS.
- Create reusable components.
- Create responsive navbar.
- Create hero section.
- Create features section.
- Create How It Works section.
- Create pricing section.
- Create FAQ section.
- Create footer.
- Add Login and Get Started links.

### Landing Page Sections

1. Navbar
2. Hero section
3. Problem and solution
4. Features
5. How It Works
6. Supported languages
7. Pricing
8. FAQ
9. Footer

### Design Direction

- Premium SaaS design.
- Clean and professional.
- White/light background.
- Green as primary accent.
- Modern typography.
- Mobile-first responsive layout.
- Avoid unnecessary animations.
- Do not make it look like a generic AI-generated template.

### Acceptance Criteria

- [ ] Next.js project runs successfully.
- [ ] Landing page loads.
- [ ] Navbar works.
- [ ] All sections are visible.
- [ ] Mobile layout works.
- [ ] No major console errors.
- [ ] Login and Signup navigation links are ready.

### STOP CONDITION

After finishing STEP 1, stop and wait for:

`VERIFIED STEP 1`

Do not implement authentication yet.

---

## STEP 2 — Login, Signup and Authentication

**Status: PENDING**

Goal: Implement real user authentication with Supabase.

### Tasks

- Configure Supabase client.
- Create Signup page.
- Create Login page.
- Create Forgot Password page.
- Implement email and password authentication.
- Implement email verification.
- Handle authentication errors.
- Implement logout.
- Add protected authentication session handling.

### Acceptance Criteria

- [ ] New user can register.
- [ ] Existing user can log in.
- [ ] Invalid credentials show errors.
- [ ] Password reset works.
- [ ] Session persists correctly.
- [ ] Logout works.

### STOP CONDITION

Wait for `VERIFIED STEP 2`.

---

## STEP 3 — Protected Routes and Dashboard Layout

**Status: PENDING**

Goal: Create the authenticated application interface.

### Dashboard Navigation

- Overview
- Reviews
- Pending Replies
- Auto Replies
- Analytics
- Business Settings
- Google Integration
- AI Settings
- Billing
- Profile
- Logout

### Acceptance Criteria

- [ ] Dashboard accessible after login.
- [ ] Unauthenticated users redirected to login.
- [ ] Sidebar works.
- [ ] Mobile navigation works.
- [ ] Dashboard layout is reusable.

Wait for `VERIFIED STEP 3`.

---

## STEP 4 — Business Onboarding Wizard

**Status: PENDING**

Goal: Collect business information after first signup.

### Onboarding Fields

- Business name
- Owner name
- Business phone
- Business category
- Business address
- Reply tone
- Business policies / knowledge sheet
- Preferred language
- Minimum auto-post rating

### Onboarding Flow

1. Welcome screen.
2. Business details.
3. Owner contact details.
4. AI reply preferences.
5. Auto-post configuration.
6. Save business information.
7. Continue to dashboard.

Wait for `VERIFIED STEP 4`.

---

## STEP 5 — Supabase Database and RLS

**Status: PENDING**

Goal: Create the database structure and secure data access.

### Tables

- profiles
- businesses
- business_members
- google_connections
- reviews
- replies
- activity_logs

### Requirements

- Create SQL migrations.
- Add foreign keys.
- Add indexes.
- Add unique constraints.
- Enable Row Level Security.
- Ensure owners access only their businesses.
- Test access with two separate users.

Wait for `VERIFIED STEP 5`.

---

## STEP 6 — Business Settings

**Status: PENDING**

Goal: Allow business owners to manage their information.

### Settings

- Business name
- Owner name
- Phone number
- Business policies
- AI reply tone: Formal / Friendly
- Auto-post minimum rating
- Preferred language

Changes must be saved in Supabase.

These settings must automatically become available to the AI reply generation system.

Wait for `VERIFIED STEP 6`.

---

## STEP 7 — Google OAuth Integration

**Status: PENDING**

Goal: Connect Google Business Profile securely.

### Requirements

- Google Cloud configuration.
- OAuth 2.0.
- Business Profile API access.
- business.manage scope.
- Secure access token storage.
- Secure refresh token storage.
- Token refresh handling.
- Disconnect Google account functionality.

Wait for `VERIFIED STEP 7`.

---

## STEP 8 — Google Business Location Selection

**Status: PENDING**

Goal: Allow users to select their Google Business Profile location.

### Requirements

- Fetch accessible accounts.
- Fetch business locations.
- Display location details.
- Allow location selection.
- Save selected account and location.
- Handle permission errors.

Wait for `VERIFIED STEP 8`.

---

## STEP 9 — Google Reviews Fetching

**Status: PENDING**

Goal: Fetch reviews from the selected Google Business Profile location.

### Requirements

- Fetch existing reviews.
- Fetch new reviews.
- Store reviews in Supabase.
- Prevent duplicate reviews.
- Store rating, text, reviewer name and timestamp.
- Handle pagination.
- Handle API errors and quotas.

Wait for `VERIFIED STEP 9`.

---

## STEP 10 — Claude AI Integration

**Status: PENDING**

Goal: Integrate Claude API.

### Requirements

- Configure Claude API.
- Store API key in environment variables.
- Create prompts/reply.txt.
- Send review and business context to Claude.
- Parse structured JSON response.
- Handle invalid JSON.
- Handle API errors.

Wait for `VERIFIED STEP 10`.

---

## STEP 11 — AI Reply Generation and Risk Detection

**Status: PENDING**

Goal: Generate safe and appropriate review replies.

### AI Response Format

{
  "language": "Hindi",
  "sentiment": "positive",
  "topics": [],
  "risk_flags": [],
  "reply": "Generated reply"
}

### Supported Languages

- Hindi
- Hinglish
- English

### Reply Rules

- Match reviewer's language.
- Mention specific review details.
- Keep replies warm and professional.
- Normally use 2–3 lines.
- Avoid promises about refunds, discounts, guarantees or free services.
- Never disclose customer personal information.
- Do not invent business facts.
- Negative reviews should receive an apology and the configured business contact number.

### Routing Rules

- 4–5 stars with no risk flags: AUTO_POST.
- 3 stars: APPROVAL by default, configurable.
- 1–2 stars: APPROVAL.
- Billing, legal, medical or abuse flags: APPROVAL.
- Prohibited promises in generated reply: BLOCK and regenerate.

Always apply a final server-side safety check before posting.

Wait for `VERIFIED STEP 11`.

---

## STEP 12 — Review Approval Dashboard

**Status: PENDING**

Goal: Show pending AI replies to business owners.

### Review Card

- Reviewer name
- Star rating
- Review text
- AI-generated reply
- Reply editing area
- Review date
- Risk indicator

### Requirements

- Mobile-first UI.
- Pending review filters.
- Review list.
- Empty state.
- Loading state.

Wait for `VERIFIED STEP 12`.

---

## STEP 13 — Approve, Reject and Regenerate

**Status: PENDING**

Goal: Allow business owners to manage AI-generated replies.

### Buttons

1. Approve and Post
2. Reject
3. Regenerate

### Requirements

- Save edited replies.
- Validate reply before posting.
- Regenerate with Claude.
- Store status changes.
- Log owner actions.
- Prevent duplicate posting.

Wait for `VERIFIED STEP 13`.

---

## STEP 14 — Google Reply Posting

**Status: PENDING**

Goal: Post or update replies using Google Business Profile API.

Create:

postReply(reviewName, text)

### Requirements

- Use the correct Google review resource.
- Post reply.
- Update existing reply when supported.
- Handle API rejection.
- Log errors.
- Update Supabase status.
- Prevent duplicate requests.

Wait for `VERIFIED STEP 14`.

---

## STEP 15 — Automatic Review Polling

**Status: PENDING**

Goal: Automatically check for new reviews every five minutes.

### Workflow

1. Fetch new reviews.
2. Check duplicates.
3. Save new reviews.
4. Generate AI reply.
5. Run decideRoute().
6. AUTO_POST reviews get posted.
7. Other reviews become pending drafts.
8. Save all results.

Use Vercel Cron or an appropriate secure scheduled job.

Wait for `VERIFIED STEP 15`.

---

## STEP 16 — DRY_RUN and Error Logging

**Status: PENDING**

Goal: Test automatic posting safely.

### Requirements

- DRY_RUN environment variable.
- No real Google posting in dry-run mode.
- Log intended posting actions.
- Log API errors.
- Log AI generation failures.
- Log polling failures.
- Log posting failures.

Wait for `VERIFIED STEP 16`.

---

## STEP 17 — Analytics Dashboard

**Status: PENDING**

Goal: Show useful business statistics.

### Metrics

- Total reviews
- Average rating
- Pending replies
- Posted replies
- Auto-posted replies
- Approval-based replies
- Reviews by sentiment
- Reviews by language

Wait for `VERIFIED STEP 17`.

---

## STEP 18 — Billing and Subscription Foundation

**Status: PENDING**

Goal: Prepare SaaS subscription management.

### Requirements

- Free plan foundation.
- Paid plan foundation.
- Subscription status.
- Usage tracking.
- Monthly review limits.
- Payment integration preparation.

Use a suitable India-compatible payment provider such as Razorpay when implementing live payments.

Wait for `VERIFIED STEP 18`.

---

## STEP 19 — Security and Complete Testing

**Status: PENDING**

Goal: Prepare for real clients.

### Testing

- Signup and login.
- Password reset.
- Business onboarding.
- Google OAuth.
- Token refresh.
- Review fetching.
- Duplicate prevention.
- AI reply generation.
- Hindi/Hinglish/English replies.
- Risk detection.
- Approval workflow.
- Auto-posting.
- DRY_RUN.
- RLS isolation.
- Mobile responsiveness.
- API error handling.

Wait for `VERIFIED STEP 19`.

---

## STEP 20 — Production Deployment

**Status: PENDING**

Goal: Deploy the application to production.

### Deployment

- Push project to GitHub.
- Connect GitHub to Vercel.
- Configure production environment variables.
- Configure Supabase production settings.
- Configure Google OAuth redirect URLs.
- Deploy application.
- Configure cron.
- Test production functionality.
- Verify logs.
- Prepare first client onboarding.

Wait for `VERIFIED STEP 20`.

---

# 6. REQUIRED ENVIRONMENT VARIABLES

Create `.env.local` when the corresponding integrations are implemented.

Expected variables:

SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

ANTHROPIC_API_KEY=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=

ENCRYPTION_KEY=

DRY_RUN=true

Never commit `.env.local` to GitHub.

Never expose secret keys using NEXT_PUBLIC_ prefixes.

Only create and configure variables when their corresponding development step requires them.

---

# 7. FINAL PRODUCT REQUIREMENTS

The final application must:

1. Support multiple business owners.
2. Keep business data isolated.
3. Support multiple Google locations where appropriate.
4. Generate Hindi, Hinglish and English replies.
5. Automatically post only eligible safe replies.
6. Require owner approval for risky reviews.
7. Prevent duplicate review records.
8. Log important actions and failures.
9. Support mobile devices.
10. Be deployable to Vercel.
11. Protect Google tokens and API secrets.
12. Provide a simple experience for non-technical business owners.

---

# 8. AI ASSISTANT STARTUP INSTRUCTIONS

Whenever you start working on this repository:

1. Read this complete MASTER_README.md.
2. Read the PROJECT PROGRESS TRACKER.
3. Identify the current active step.
4. Check existing project files before making changes.
5. Do not recreate already completed work.
6. Implement only the current step.
7. Test the implementation.
8. Explain the result in simple Hindi-English.
9. Update the README status only according to the verification rules.
10. Stop and wait for my approval.

### How to identify the next step

If no step has been verified:

Start STEP 1.

If STEP 1 is verified:

Start STEP 2.

If STEP 2 is verified:

Start STEP 3.

Continue the same process until STEP 20.

### STRICT FINAL RULE

**NEVER START THE NEXT STEP WITHOUT MY EXPLICIT VERIFIED MESSAGE.**

Do not write multiple steps in one response.

Do not assume my approval.

Do not skip verification.

The user controls the development process.

---

# CURRENT SESSION

**Current Active Step:** STEP 1 — Project Setup + Landing Page

**Last Verified Step:** NONE

**Instruction:** Read the README, inspect the repository, and start STEP 1 only.

**After STEP 1:** Stop and wait for `VERIFIED STEP 1`.