# Food Manager Pro - Complete Documentation

**Version:** 1.0
**Last updated:** December 5, 2026
**Live app:** https://passservsafenow.com

---

## Contents

1. Overview
2. Quick Start
3. Feature Guide
4. How to Use It - Step by Step
5. Architecture and Tech Stack
6. Data Model
7. API Reference
8. AI Agents
9. Automation
10. Configuration and Secrets
11. Deployment and Publishing
12. Troubleshooting and Known Limitations
13. Glossary

---

## 1. Overview

Food Manager Pro is a study companion for the ServSafe Food Protection Manager
certification exam (9th Edition). It combines a structured curriculum, practice
testing, spaced-repetition flashcards, real kitchen reference tools, and an AI
study assistant in one mobile-first web app.

The app is free to use. It does not gate any study content behind a payment.

### Who it is for

- Restaurant managers and supervisors preparing for certification
- Kitchen managers, sous chefs, and shift leads
- Culinary students and career changers entering food service
- Certified managers who want a refresher and a quick reference on the line

### What makes it different

- A 10-week structured curriculum instead of an unstructured question bank
- A 90-question simulation that mirrors the official exam format
- Spaced repetition (SM-2) so review time goes to the cards you actually forget
- Practical tools you can use during a shift, not just while studying
- Works offline after the first visit, and installs to a phone home screen
- An AI tutor that answers food safety questions and explains why an answer is wrong

### Supported platforms

The app runs in any modern browser on desktop, tablet, iOS, and Android. It is a
single responsive codebase; the same build can also be packaged for the Apple App
Store and Google Play.

---

## 2. Quick Start

### For students

1. Open the app URL in a browser.
2. Sign in or create an account with your email address.
3. Complete the short onboarding tour on the dashboard.
4. Set a daily study goal (default is 15 minutes; you can choose 5 to 120).
5. Open Week 1 in the curriculum and work through the first lesson.
6. Take the Week 1 quiz, then review any missed questions with the AI tutor.
7. Add the app to your phone home screen so it opens full screen and works offline.

### For administrators

1. Sign in with an account that has the admin role.
2. Open the menu and choose Admin Dashboard.
3. Review platform totals, per-user progress, and engagement.
4. Use User Management to review accounts and adjust access.
5. Optional: enable the daily reminder workflow so inactive students get an email.

---

## 3. Feature Guide

### 3.1 Dashboard (Home)

The dashboard is the starting point of every session. It shows:

- A welcome header with your current study streak
- An exam readiness score computed from lessons, quizzes, and practice exams
- Progress rings for curriculum completion and weekly goals
- A Continue card that jumps straight back into your last lesson
- Quick action tiles for flashcards, practice exams, tools, and resources
- A study timer that records focused sessions
- A daily goal banner with your minutes studied today
- Badge and points summary
- The full 10-week curriculum broken into expandable week cards

The dashboard is designed to answer one question in five seconds: what should I do next?

### 3.2 The 10-week curriculum

Weeks 1 through 5 cover the core ServSafe domains:

- Week 1: Food safety fundamentals and the Big 6 pathogens
- Week 2: Personal hygiene and handwashing
- Week 3: Temperature control and the danger zone
- Week 4: Cross-contamination and safe storage
- Week 5: Cleaning, sanitizing, and facility operations

Weeks 6 through 10 go deeper:

- HACCP principles and monitoring
- Advanced temperature management and cooling
- Pest control, equipment, and maintenance
- Leadership, training, and documentation
- Final review and exam strategy

Each week contains:

- Three lessons with written content and infographics
- A weekly quiz with explanations for every answer
- A progress state that is saved to your account

Opening a week shows its lesson list, completion state, and quiz entry point.
Opening a lesson shows the full reading content, visual infographics, and a
completion control. Completing a lesson writes a StudyProgress record and awards
points.

### 3.3 Practice exams

The Practice Exams page offers several study modes:

- Full practice exam: 40 questions across all domains with instant feedback
- Official simulation: 90 questions in the official format, timed like the real test
- Adaptive exam: question mix weighted by your weakest domains, based on both
  weekly quiz history and past practice exam results
- Domain drills: short focused sets for a single domain
- Diagnostic test: a short baseline test used to seed your weak-area analysis

Every question includes an explanation. Results are saved to the PracticeExam
entity with score, question count, correct count, time taken, and pass status.
The passing threshold used throughout the app is 75 percent, matching ServSafe.

### 3.4 Flashcards and spaced repetition

Flashcards are grouped into four categories:

- Pathogens
- Temperatures
- Procedures
- Definitions

The deck uses the SM-2 spaced repetition algorithm. Each card stores a mastery
level (needs review, learning, known), an ease factor, an interval in days, and a
next review date. Cards you mark as difficult come back sooner; cards you know
well move out to longer intervals.

The category screen shows mastery progress per category and a combined study
dashboard with total cards, total reviews, and overall mastery percentage.

### 3.5 Interactive Lab

The Interactive Lab turns recall into practice with short interactive modules and
quizzes. Each module presents a scenario or a question set, gives immediate
feedback, and explains the correct answer. It is the fastest way to warm up before
a longer study session.

### 3.6 Scenario practice

Scenarios present realistic kitchen situations - a cook returning from a break, a
cooler running warm, a delivery arriving late - and ask you to choose the correct
action. Every option has an explanation, including the wrong ones, so a mistake
teaches the rule behind it.

### 3.7 Kitchen tools

These tools are built for use during a shift, not just for studying.

**Temp Checker**
Enter a temperature or select a food category to validate cooking, hot holding,
cold holding, and two-stage cooling. It shows the correct target and flags
out-of-range readings. It also includes a reference panel for the danger zone,
cooking minimums, and cooling time limits.

**Smart Fridge**
A drag-and-drop exercise that teaches cooler organization. Arrange items from
top shelf to bottom shelf using the required cooking temperatures (ready-to-eat at
the top, poultry at the bottom). The app validates the arrangement and explains
each violation.

**Sanitation Station**
A five-step, progress-tracked walkthrough of the three-compartment sink method:
scrape, wash, rinse, sanitize, air dry. It includes a reference table for
chlorine, iodine, and quaternary ammonium concentrations, water temperatures, and
contact times.

**Staff Health**
A decision tool for the Big 6 reportable symptoms and diagnoses. Select a symptom
to see whether the correct action is to exclude, exclude and report, or restrict,
along with the required follow-up checklist and a pathogen reference.

**TCS Tracker**
Tracks time and temperature control for safety foods against the 7-day rule. Add
an item with a prep or open date, and the app calculates the discard date, shows
days remaining, and warns when an item is expired. Entries are stored per user and
survive going offline.

**Crisis Mode**
A guided response checklist for a suspected foodborne illness complaint. It walks
through identifying and removing the suspected food, isolating the lot code,
notifying the person in charge, documenting staff health, preserving samples, and
recording the incident. It is a training and documentation aid, not a substitute
for your local regulatory requirements.

### 3.8 AI study assistant

The AI Assistant is a chat interface backed by in-app AI agents. It can:

- Explain any food safety concept at the depth you ask for
- Generate custom quizzes on a topic you choose
- Analyze your quiz and exam history and name your weakest areas
- Build a study plan around your exam date
- Walk through a scenario step by step
- Create memory tricks and mnemonics

The assistant can read your progress data (lessons, quiz scores, practice exams,
flashcards) so its advice is specific to you rather than generic.

### 3.9 Training modules and certificates

Training Modules are longer, structured units with a quiz at the end:

- HACCP Principles
- Temperature Control
- Cross-Contamination

Completing a module and passing its quiz unlocks a certificate. Certificates are
generated as PDF files server-side and include your name, the module, the score,
and the completion date. Completing the full curriculum also unlocks a course
completion certificate.

### 3.10 Resources and printable forms

The Resources page collects reference material in one place and provides
downloadable, printable food safety logs:

- Cooler temperature log
- Freezer temperature log
- Pest control log
- Equipment maintenance log
- Fire suppression log
- Employee illness log

Each form is generated as a PDF on demand. The page also provides offline
download controls so material is available without a connection.

### 3.11 Achievements, points, and streaks

Points are awarded for meaningful actions: completing a lesson, mastering a
flashcard, passing a quiz, passing an exam, and finishing a week. Each action is
deduplicated by its related record, so replaying the same lesson does not farm
points.

Badges unlock at milestones and are shown with their description and unlock state.
Streaks track consecutive days with study activity, with current and longest
streak displayed. Week completion triggers a celebration screen.

### 3.12 Study Path

Study Path analyzes your lessons, quiz scores, and practice exam results and
produces a personalized plan:

- The recommended week to focus on next
- Specific lessons to prioritize
- Weak areas and strengths
- Your study pace (slow, moderate, fast, advanced)
- Your next milestone
- An estimate of days until you are exam ready

The analysis is saved to the StudyPath entity so it persists between visits.

### 3.13 Schedule Exam

A guide to registering for the official ServSafe Manager exam. It compares online
proctored and in-person testing center options, lists what to bring, explains the
format and passing score, and links to the official booking site. It makes clear
that this app prepares you for the exam but does not issue the certification.

### 3.14 Profile and settings

- Choose a preset avatar or upload your own image
- Set a display name
- Set a daily study goal in minutes
- Toggle dark mode from the header
- Delete your account data, which clears your records across all study entities

### 3.15 Offline mode and installation

The app registers a service worker and caches study content so lessons,
flashcards, and tools remain available without a connection. Pending progress is
queued and synced when the connection returns. An offline indicator shows the
current state.

Installation without an app store:

- iPhone or iPad: open the site in Safari, tap Share, then Add to Home Screen
- Android: open the site in Chrome, open the menu, then Install app or Add to Home screen
- Desktop Chrome or Edge: use the install icon in the address bar

Once installed it opens full screen with its own icon, without browser chrome.

### 3.16 Admin tools

**Admin Dashboard**
Platform-wide view of users, study progress, quiz scores, practice exams,
flashcards, points, and badges. Includes per-user completion rates and exam
performance, plus tabs for overview, users, curriculum completion, and engagement.

**Admin Analytics**
Deeper performance views: weak-area analysis, time-on-task, comparison across
users, and performance trends over time.

**User Management**
Searchable user list with expandable detail. Shows activity and study metrics per
account, allows editing plan and access status, and supports banning or unbanning
an account.

Access to all admin pages requires the admin role. Non-admin users are redirected.

---

## 4. How to Use It - Step by Step

### 4.1 Your first seven days

**Day 1 - Set up (10 minutes)**

1. Create your account and sign in.
2. Complete the onboarding tour.
3. Set your daily goal to a number you will actually hit. Fifteen minutes is a good start.
4. Take the diagnostic test so the app knows your baseline.
5. Install the app to your home screen.

**Day 2 - Week 1 (25 minutes)**

1. Open Week 1 from the dashboard.
2. Read Lesson 1 fully, including the infographics.
3. Mark the lesson complete.
4. Take the Week 1 quiz.
5. Open the AI assistant and ask it to explain every question you missed.

**Day 3 - Flashcards (15 minutes)**

1. Open Flashcards and choose the Pathogens category.
2. Review the cards that are due.
3. Mark each card honestly. Honest marking is what makes spaced repetition work.

**Day 4 - Week 1 continued (25 minutes)**

1. Read Lesson 2 and Lesson 3.
2. Retake the Week 1 quiz. Aim for 80 percent or higher before moving on.

**Day 5 - Tools (15 minutes)**

1. Open Temp Checker and test the cooking and holding limits from memory.
2. Open Smart Fridge and arrange the shelves correctly without hints.
3. Open Staff Health and read the Big 6 reference.

**Day 6 - Practice (30 minutes)**

1. Take a domain drill on the topic you scored lowest on.
2. Review every explanation, including for questions you answered correctly.

**Day 7 - Consolidate (20 minutes)**

1. Review all flashcards that are due.
2. Open Study Path and read the recommendation.
3. Start Week 2.

### 4.2 A normal 30-minute study session

1. Two minutes: check the dashboard for your next recommended action.
2. Ten minutes: read one lesson section and mark it complete.
3. Eight minutes: review due flashcards.
4. Ten minutes: take a short quiz or a domain drill and read the explanations.

### 4.3 Two weeks before your exam

1. Take the full 40-question practice exam and note your score.
2. Open Study Path and follow the recommended weak-area lessons.
3. Take the 90-question simulation under timed conditions, once per week.
4. Review only the topics scoring below 75 percent.
5. Two days before: stop taking new material, review flashcards, and rest.

### 4.4 Admin: daily routine

1. Open Admin Dashboard and check active users and new sign-ups.
2. Check the engagement tab for users who have gone quiet for a week.
3. Use sendDailyReminders to email students who have not studied today.
4. Review any low quiz scores to spot curriculum sections that need clarification.

### 4.5 Admin: reviewing one student

1. Open User Management and search for the student by email.
2. Expand the row to see lessons completed, quiz averages, and exam results.
3. Compare their exam readiness with their goal date.
4. If they are stalled, open Study Path on their behalf or send a direct email.

---

## 5. Architecture and Tech Stack

### 5.1 Stack

- React 18 with Vite as the build tool
- React Router for navigation
- Tailwind CSS with shadcn/ui components
- TanStack Query for server state and caching
- Framer Motion for animation
- Recharts for charts
- jsPDF for client-side PDF generation and document downloads
- Base44 platform backend: authentication, entities, backend functions, AI agents, workflows

### 5.2 Project structure

```
src/
  pages/                 Route-level screens
  components/
    curriculum/          Curriculum data and lesson rendering
    dashboard/           Dashboard widgets
    exams/               Exam engine, question banks, generator
    study/               Flashcards, SRS algorithm, quiz, timer
    gamification/        Points, badges, streaks, celebrations
    interactive/         Interactive lab, scenarios, hazard game
    infographics/        Visual explainers
    offline/             Service worker, caching, sync queue
    mobile/              Mobile navigation and transitions
    navigation/          Bottom navigation bar
    ui/                  shadcn/ui primitives
  lib/                   Auth context, query client, utilities
  api/                   Pre-initialized Base44 SDK client
base44/
  entities/              Data schemas and row-level security
  functions/             Backend functions (serverless)
  agents/                AI agent configurations
  workflows/             Scheduled and event-driven automations
```

### 5.3 Navigation

Routing is defined in `src/pages.config.js` and rendered in `src/App.jsx`. The
main page is Home. Every page is wrapped by `src/Layout.jsx`, which renders the
header, the account menu, the bottom navigation on mobile, and page metadata.

### 5.4 State and data fetching

Server data is fetched with TanStack Query using the Base44 SDK. Writes go through
the same SDK and invalidate the relevant query keys. Local UI state stays in React
state. Offline writes are queued and replayed.

### 5.5 Theming

Colors, radii, and typography are defined as CSS custom properties in
`src/index.css` and mapped to Tailwind utilities in `tailwind.config.js`. Dark mode
uses the `dark` class on the document root and defaults to the operating system
preference on first visit.

### 5.6 Design language

A neobrutalist system: heavy black borders, hard offset shadows, high contrast,
large tap targets, and a purple and blue palette. It is deliberately bold and
readable at a glance, including on a phone held at arm's length in a kitchen.

---

## 6. Data Model

All entities include the built-in fields `id`, `created_date`, `updated_date`, and
`created_by_id`. Row-level security restricts each record to its creator unless
noted otherwise.

### StudyProgress
Tracks lesson completion.
- week_number (number, required)
- lesson_id (string, required)
- completed (boolean)
- completion_date (date-time)
- description (string, up to 1000 characters)

### QuizScore
Stores weekly quiz results.
- week_number (number, required)
- quiz_type (string, required): weekly, practice, final
- score (number, required): percentage 0 to 100
- total_questions (number)
- correct_answers (number)

### PracticeExam
Stores full and domain practice exam results.
- exam_type (string, required): full, domain_specific
- domain (string)
- score (number, required)
- total_questions (number, required)
- correct_answers (number, required)
- time_taken_seconds (number)
- passed (boolean): true at 75 percent or higher

### FlashcardProgress
One record per card per user, driving spaced repetition.
- card_id (string, required)
- category (string, required): pathogens, temperatures, procedures, definitions
- mastery_level (string): needs_review, learning, known
- times_reviewed (number)
- last_reviewed (date-time)
- next_review_date (date-time)
- ease_factor (number, default 2.5)
- interval_days (number)
- consecutive_correct (number)

### StudyStreak
One record per day with activity.
- date (date, required)
- activities_count (number, minimum 1)

### StudySession
Focused study time recorded by the timer.
- duration_minutes (number, required)
- session_date (date, required)
- completed (boolean)

### UserPoints
Points ledger. Each entry is deduplicated by related_id.
- action_type (string, required): lesson_complete, flashcard_mastered,
  quiz_passed, exam_passed, week_complete
- points_earned (number, required, 0 to 1000)
- related_id (string, required)

### UserBadge
- badge_id (string, required)
- badge_name (string, required)
- badge_description (string)
- icon (string)

### StudyPath
Saved result of the latest study plan analysis.
- study_pace (string, required): slow, moderate, fast, advanced
- recommended_week (number)
- recommended_lessons (array of strings)
- weak_areas (array of strings)
- strengths (array of strings)
- next_milestone (string)
- estimated_days_to_ready (number)

### TrainingModule
- module_id (string, required): haccp, temperature_control, cross_contamination
- completed (boolean)
- quiz_score (number)
- completion_date (date-time)
- certificate_url (string)
- time_spent_minutes (number)

### TCSFood
Time and temperature control log.
- item_name (string, required)
- prep_date (date, required)
- discard_date (date, required): prep date plus seven days
- storage_location (string)
- category (string): prepared, opened, cooked
- last_updated_at (date-time)

### FridgeItem
Cooler organization practice data.
- item_name (string, required)
- category (string, required): ready_to_eat, seafood, whole_cuts, ground_meat, poultry
- shelf_position (number, required): 1 is the top shelf, 5 is the bottom
- temperature (number)
- date_stored (date)

### FoodSafetyLimit
Reference data for safe temperatures. Readable by all users; writable by admins.
- food_category (string, required)
- minimum_temp_fahrenheit (number, required)
- hold_time_seconds (number)
- description (string)
- examples (string)

### AnalyticsEvent
Product analytics events.
- event_type (string, required): lesson_viewed, lesson_completed, ai_query,
  practice_exam_started, practice_exam_completed, practice_exam_passed,
  flashcard_session_started, week_completed, curriculum_completed,
  ai_tutor_session_started, ai_tutor_session_ended, crisis_coach_used, last_activity
- metadata (object)
- session_duration_seconds (number)

### User
Extends the built-in user with:
- avatar (string)
- daily_study_goal_minutes (number, default 15, range 5 to 120)
- onboarding_completed (boolean)
- subscription_status, subscription_plan, subscription_end_date
- stripe_customer_id, stripe_subscription_id

---

## 7. API Reference

### 7.1 Authentication

All backend functions require a signed-in user. The SDK attaches the session
token automatically when called from the app. When calling from outside the app,
send the token in an `Authorization: Bearer <token>` header.

Base URL for external calls:

```
https://serv-safe-pro-c3dfd462.base44.app/functions/<functionName>
```

From inside the app, always use the SDK rather than an absolute URL:

```js
import { base44 } from '@/api/base44Client';

const response = await base44.functions.invoke('generateFoodSafetyForms', {
  formType: 'cooler-temp'
});
```

A backend function returns either JSON or a binary body. For PDF functions, read
`response.data` and build a Blob:

```js
const blob = new Blob([response.data], { type: 'application/pdf' });
const url = URL.createObjectURL(blob);
```

### 7.2 POST generateCertificate

Generates a landscape PDF certificate for completing the full curriculum.

- Auth: any signed-in user
- Request body: none
- Success: 200, `application/pdf`, attachment named
  `ServSafe-Certificate-<Name>.pdf`
- Failure: 400 if the completion requirement is not met, with a JSON body
  containing `error`, `message`, `completed`, and `total`
- Failure: 401 if not signed in

Example failure body:

```json
{
  "error": "Certificate not available yet",
  "message": "Complete all 15 lessons to earn your certificate. You have 6/15 done.",
  "completed": 6,
  "total": 15
}
```

Note: the completion threshold in this function is a fixed value of 15 lessons.
If the curriculum length changes, update that constant.

### 7.3 POST generateModuleCertificate

Generates a landscape PDF certificate for a completed training module.

- Auth: any signed-in user
- Request body:

```json
{
  "module_title": "HACCP Principles",
  "score": 92
}
```

- Success: 200, `application/pdf`
- Failure: 401 if not signed in, 500 on server error

### 7.4 POST generateFoodSafetyForms

Generates a printable food safety log as a PDF.

- Auth: any signed-in user
- Request body:

```json
{ "formType": "cooler-temp" }
```

- Allowed formType values:
  - cooler-temp
  - freezer-temp
  - pest-control
  - equipment-maintenance
  - fire-suppression
  - employee-illness
- Success: 200, `application/pdf`, attachment named `<formType>-log.pdf`
- Failure: 500 with `{"error": "Invalid form type"}` for an unknown value
- Failure: 401 if not signed in

### 7.5 POST getAnalytics

Returns the full user list for the admin dashboard.

- Auth: admin only. Returns 403 for other roles.
- Request body:

```json
{ "type": "users" }
```

- Success: 200

```json
{ "users": [ { "id": "...", "email": "...", "full_name": "...", "role": "user" } ] }
```

- Failure: 400 for an unsupported type, 403 if not an admin

### 7.6 POST sendWelcomeEmail

Sends the branded welcome email to the signed-in user.

- Auth: any signed-in user
- Request body: none
- Success: 200 `{ "success": true, "message": "Welcome email sent successfully" }`
- Failure: 500 with an `error` message

### 7.7 POST sendDailyReminders

Emails every user who has no study activity recorded today, including their
current streak and next lesson.

- Auth: admin only
- Request body: none
- Success: 200

```json
{ "success": true, "sent": 12, "skipped": 30, "total": 42 }
```

- Failure: 403 if not an admin, 500 on server error

### 7.8 POST sendFraudAlert

Scans trial sign-ups for shared IP addresses, plus-addressed and numbered
duplicate emails, and expired trials, then emails a summary to the requesting
admin.

- Auth: admin only
- Request body: none
- Success: 200

```json
{
  "success": true,
  "alert_sent": true,
  "suspicious_ips": 0,
  "suspicious_emails": 1,
  "expired_trials": 0
}
```

- Failure: 403 if not an admin, 500 on server error

### 7.9 Entity API quick reference

The Base44 SDK exposes every entity with the same shape:

```js
import { base44 } from '@/api/base44Client';

// Read one page
const page = await base44.entities.QuizScore.filter(
  { week_number: 3 },
  { sort: '-created_date', limit: 20 }
);
page.items;        // array of records
page.has_more;     // boolean
page.next_cursor;  // pass as { cursor } to load the next page

// Count
const total = await base44.entities.StudyProgress.count({ completed: true });

// Aggregate
const rows = await base44.entities.PracticeExam.aggregate({
  query: { passed: true },
  groupBy: 'exam_type',
  avg: ['score']
});

// Create, update, delete
await base44.entities.StudyProgress.create({ week_number: 1, lesson_id: 'w1l1', completed: true });
await base44.entities.StudyProgress.update(id, { completed: true });
await base44.entities.StudyProgress.delete(id);
```

Supported filter operators: `$in`, `$nin`, `$gt`, `$gte`, `$lt`, `$lte`, `$ne`,
`$exists`, `$or`, and `$regex` for text search.

### 7.10 Frontend SDK calls used in this app

```js
// Current user
const user = await base44.auth.me();

// Save profile fields
await base44.auth.updateMe({ daily_study_goal_minutes: 30 });

// Invite a user (admin only)
await base44.users.inviteUser('student@example.com', 'user');

// Upload a private file, then create a temporary link
const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
const { signed_url } = await base44.integrations.Core.CreateFileSignedUrl({ file_uri });

// Ask the AI
const answer = await base44.integrations.Core.InvokeLLM({
  prompt: 'Explain the two-stage cooling process for a new line cook.'
});

// Realtime updates
const unsubscribe = base44.entities.StudyProgress.subscribe((event) => {
  // event.type is create, update, or delete
});
```

---

## 8. AI Agents

Four agents are configured in `base44/agents/`.

### study_buddy
A friendly tutor that answers food safety questions, explains concepts simply,
creates practice scenarios, and adapts advice to the user's progress. It cites
specific temperatures and procedures and asks clarifying questions when a request
is vague. It has read access to progress, quiz, exam, and flashcard data.

### exam_prep_coach
An analytical coach. It reviews scores, identifies patterns, builds a study
schedule around the exam date, and reports readiness honestly. It reads
StudyProgress, QuizScore, PracticeExam, FlashcardProgress, and UserPoints.

### practice_exam_generator
Generates custom quizzes and full 40-question exams on demand, with explanations
and adjustable difficulty. It reads QuizScore, PracticeExam, and StudyProgress so
questions can target weak areas.

### content_marketing
An internal agent for producing blog posts, social content, email campaigns, and
ad copy. It is not exposed to students.

To use an agent from the app, open the AI Assistant page and start a conversation.
Agent tools are limited to the permissions listed in each agent file.

---

## 9. Automation

**Daily Study Reminders** (`base44/workflows/Daily Study Reminders.jsonc`)

Runs on a daily schedule. For each user it checks whether any study activity was
recorded that day. Users who already studied are skipped. Everyone else receives
a reminder email with their current streak and a link back to the app. The same
logic is available on demand through the `sendDailyReminders` function.

---

## 10. Configuration and Secrets

### Environment variables (local development)

```
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_APP_BASE_URL=your_backend_url
```

### Secrets

Set these in the app dashboard under Secrets. They are available to backend
functions as `process.env.<NAME>`.

- STRIPE_SECRET_KEY
- STRIPE_PRICE_ID_LIFETIME_BASIC
- STRIPE_WEBHOOK_SECRET

The current app does not gate content on payment. These values are retained for
any future billing work and are not required for study features to function.

### App metadata

`base44/config.jsonc` sets the app name and build commands. `index.html` sets the
document title, viewport, manifest link, and favicon.

---

## 11. Deployment and Publishing

1. Make changes in the editor or push them to the connected repository.
2. Click Publish in the editor. Publishing is only done from the Publish button.
3. The app is served at the published URL, and at the custom domain if one is
   connected in the dashboard under Domains.
4. Publish again after every change that should reach users.

The same codebase can be packaged for the App Store and Google Play from the
platform. Store submission requires developer accounts, review, and store fees;
installing through Add to Home Screen requires none of that.

---

## 12. Troubleshooting and Known Limitations

**The app shows a blank screen after sign-in**
Check that the user record exists. A signed-in account without an app user record
shows the not-registered screen; invite the user from App Users in the dashboard.

**Progress does not save**
Confirm the user is signed in. Writes are queued while offline and replay when the
connection returns; the offline indicator shows the current state.

**A page is missing from navigation**
Routes come from `src/pages.config.js`. A new page file must be registered there
or added as an explicit route in `src/App.jsx`.

**The certificate will not generate**
The completion check requires 15 completed lessons. Confirm the count on the
dashboard matches the requirement in the function.

**PDF download does nothing**
PDF generation runs in the browser and can be blocked by a strict popup or
download blocker. Allow downloads for the site and try again.

**Known limitations**
- The certificate completion threshold is a fixed constant, not derived from the
  current curriculum length.
- Admin analytics load full record sets for aggregation; very large user counts
  will need server-side aggregation.
- Crisis Mode is a training and documentation aid, not legal or regulatory advice.

---

## 13. Glossary

- **TCS food**: Time and temperature control for safety food. Foods that support
  pathogen growth if left in the danger zone.
- **Danger zone**: 41 degrees Fahrenheit to 135 degrees Fahrenheit.
- **Big 6**: Norovirus, Hepatitis A, Salmonella Typhi, Shigella, E. coli, and
  nontyphoidal Salmonella. Reportable pathogens with exclusion requirements.
- **FIFO**: First in, first out. Rotate stock so the oldest product is used first.
- **HACCP**: Hazard Analysis Critical Control Point. A seven-principle system for
  preventing food safety hazards.
- **SM-2**: A spaced repetition scheduling algorithm that sets the next review
  date from the ease factor, interval, and answer quality.
- **PWA**: Progressive Web App. A website that can be installed to a home screen
  and work offline.

---

Food Manager Pro is an independent study tool. It is not affiliated with, endorsed
by, or sponsored by the National Restaurant Association or ServSafe.
