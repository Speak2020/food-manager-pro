# Prompts for Food Manager Pro

This file contains reusable prompts: a step-by-step sequence for building the app,
prompts for extending it, and a master prompt for regenerating this documentation.

Copy a prompt, paste it into the builder, and adjust anything in square brackets.

---

## Part 1 - How to use these prompts

1. Work in order. Each phase ends with a working app you can test before moving on.
2. One phase per message. Do not paste the whole sequence at once.
3. Test after every phase. Fix what is broken before adding the next layer.
4. Keep the vocabulary consistent. Use the same page names, entity names, and
   feature names across prompts so the builder does not create duplicates.
5. Ask for the change, then ask for a check. For example: "Now verify that
   completing a lesson writes a progress record and updates the dashboard."

---

## Part 2 - Step-by-step build prompts

### Phase 1 - Foundation

```
Build the foundation for a ServSafe Food Protection Manager study app called Food
Manager Pro.

Stack: React, Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query, and the
Base44 SDK for auth and data.

Requirements:
- Email sign-in with a public landing page and a signed-in dashboard
- A shared layout with a header, an account menu, and a bottom navigation bar on
  mobile
- Dark mode that defaults to the system preference on first visit
- A neobrutalist design system: heavy black borders, hard offset shadows, high
  contrast, large tap targets, purple and blue palette
- Define all colors as CSS custom properties in index.css and map them in
  tailwind.config.js. No hardcoded hex values in components.

Create the Home dashboard as the main page with placeholder widgets for streak,
readiness, progress, and quick actions.
```

### Phase 2 - Curriculum data and lesson pages

```
Add a 10-week ServSafe curriculum.

Weeks 1 to 5 cover food safety fundamentals, personal hygiene, temperature
control, cross-contamination, and cleaning and sanitizing. Weeks 6 to 10 cover
HACCP, advanced temperature management, pest control and maintenance, leadership
and documentation, and final review.

Each week has three lessons. Each lesson has a title, a summary, written content
broken into short sections, and one or more infographic components. Each week has
a quiz with at least five multiple-choice questions, four options each, one correct
answer, and a written explanation for every option.

Create:
- curriculumData with the five core weeks and a separate file for the advanced
  weeks, combined into one exported array
- A WeekDetail page listing the week's lessons and quiz
- A lesson view that renders the full content and marks completion
- A quiz component that shows the explanation after each answer and a score at
  the end

Store lesson completion in a StudyProgress entity and quiz results in a QuizScore
entity. Never hardcode the number of weeks in any component; always read the
curriculum length.
```

### Phase 3 - Practice exams

```
Add practice exam modes:
- Full exam: 40 questions across all domains
- Official simulation: 90 questions, timed, mirroring the official format
- Adaptive exam: question selection weighted by the user's weakest domains,
  based on both weekly quiz history and past practice exam results
- Domain drills: short focused sets per domain
- Diagnostic test: a short baseline test

Every question must include an explanation. Build a reusable ExamSession
component with a timer, question navigation, a review screen, and a results screen
showing score, pass or fail at 75 percent, time taken, and a per-question review.

Save each completed attempt to a PracticeExam entity with exam_type, score,
total_questions, correct_answers, time_taken_seconds, and passed.
```

### Phase 4 - Flashcards and spaced repetition

```
Add a flashcards system with four categories: pathogens, temperatures, procedures,
and definitions. Include at least 20 cards per category.

Implement the SM-2 spaced repetition algorithm in a shared module used by every
flashcard surface. Track per card: mastery level (needs review, learning, known),
ease factor, interval in days, consecutive correct answers, times reviewed, last
reviewed, and next review date.

Build a category screen showing mastery progress per category, a study deck with
flip and grade controls, and a summary dashboard with total cards, reviews, and
overall mastery.
```

### Phase 5 - Kitchen tools

```
Add six reference tools, each on its own page:
- Temp Checker: validate cooking, hot holding, cold holding, and two-stage cooling
- Smart Fridge: drag-and-drop cooler organization game validated by cooking
  temperature, top shelf to bottom
- Sanitation Station: five-step three-compartment sink walkthrough with a
  sanitizer concentration reference
- Staff Health: Big 6 symptom decision tool with exclude, exclude and report, and
  restrict outcomes plus a follow-up checklist
- TCS Tracker: 7-day rule log with calculated discard dates and expiry warnings
- Crisis Mode: guided foodborne illness response checklist

All temperature and time values must match ServSafe standards. Each tool must work
on a phone with one hand.
```

### Phase 6 - Gamification

```
Add points, badges, and streaks.

Award points for completing a lesson, mastering a flashcard, passing a quiz,
passing a practice exam, and completing a week. Deduplicate by related record so
repeating the same action does not award points twice.

Create a badge catalog with at least ten badges, each with an id, name,
description, and icon. Track daily study activity in a StudyStreak entity and show
current and longest streak. Show a celebration screen when a week is completed.

Create a shared hook that every feature calls after a meaningful action so points
and streaks stay in sync everywhere.
```

### Phase 7 - AI assistant

```
Add an AI study assistant page with a chat interface.

Create four agents:
- study_buddy: a friendly tutor with read access to progress, quiz, exam, and
  flashcard data
- exam_prep_coach: performance analysis and study planning with read access to
  the same entities
- practice_exam_generator: custom quizzes and exams with explanations
- content_marketing: internal marketing copy generator, not exposed to students

The assistant must reference the user's real scores when giving advice, cite exact
temperatures, and explain why a wrong answer is wrong.
```

### Phase 8 - Certificates, forms, and resources

```
Add server-side PDF generation:
- generateCertificate: course completion certificate, blocked until the lesson
  requirement is met, returning a clear message with the completed and total count
- generateModuleCertificate: training module certificate with module title and score
- generateFoodSafetyForms: printable logs for cooler temperature, freezer
  temperature, pest control, equipment maintenance, fire suppression, and employee
  illness

Add a Training Modules page with three modules (HACCP, Temperature Control,
Cross-Contamination), each with a quiz and a certificate on completion.

Add a Resources page that collects the reference tools and offers each printable
form as a download.
```

### Phase 9 - Offline and installation

```
Make the app installable and usable offline.

- Register a service worker and cache the app shell, curriculum content, and
  flashcards
- Queue writes made while offline and replay them when the connection returns
- Show an offline indicator
- Add a manifest with name, icons, theme color, and display mode standalone
- Add an in-app prompt explaining Add to Home Screen for iOS and Android

Verify that lessons, flashcards, and the kitchen tools open with no connection
after one online visit.
```

### Phase 10 - Admin and analytics

```
Add admin tools restricted to the admin role:
- Admin Dashboard: platform totals, per-user progress, quiz and exam performance,
  engagement, with tabs for overview, users, curriculum completion, and trends
- Admin Analytics: weak-area analysis, time on task, comparison across users, and
  performance over time
- User Management: searchable user list with expandable detail, plan and access
  editing, and ban or unban

Redirect non-admin users away from these pages. Add a scheduled daily reminder
workflow that emails users who have not studied that day.
```

---

## Part 3 - Prompts for extending the app

### Add a feature

```
Add [feature] to [page or area].

It must:
- Use the existing design system and components, not new styling patterns
- Persist data to [entity] and refresh the list after saving
- Show a loading state and an empty state
- Work at 390px wide and at desktop width
- Reuse the existing shared logic for points and streaks if the action earns points

Do not change any other feature.
```

### Fix a bug

```
On [page], when I [action], [what happens] instead of [what should happen].

Find the cause in the code that governs this behavior, fix the root cause, and
confirm the fix by tracing the full action from the button to the saved record.
Do not change unrelated features.
```

### Improve mobile layout

```
Review [page] on a phone at 390px wide.

Fix: crowded tap targets under 44px, text that wraps awkwardly, tables that
overflow, and any control that requires two hands. Keep the desktop layout as it
is. Do not change the content or the logic.
```

### Add a study mode

```
Add a new study mode called [name] to the Practice Exams page.

It should [describe the behavior, question count, timing, and scoring]. Use the
existing exam engine and question bank where possible. Save results to
PracticeExam with exam_type [value]. Add an explanation to every question.
```

---

## Part 4 - The documentation prompt

Use this to regenerate or update the documentation for the app. It produces a
complete markdown file plus a README.

```
You are writing the complete documentation for a web app.

First, read the app to learn what it actually does. Do not invent features. Inspect
the page list, the routing configuration, every entity schema, every backend
function, every AI agent, and every workflow. Note which features are real and
which are placeholders.

Write two files.

FILE 1: DOCUMENTATION.md

Use these sections, in this order:

1. Overview - what the app does, who it is for, what makes it different, supported
   platforms
2. Quick Start - separate numbered steps for end users and for administrators
3. Feature Guide - one subsection per feature. For each: what it does, what the
   user sees, where the data is stored, and any limits. Group related tools
   together. Name the page where the feature lives.
4. How to Use It - Step by Step - realistic routines, not a feature list. Include
   a first-week plan, a normal session, a pre-exam plan, and admin routines.
5. Architecture and Tech Stack - libraries, folder structure, navigation, data
   fetching, theming, design language
6. Data Model - every entity, its fields, types, defaults, enums, and its
   row-level security rule in plain language
7. API Reference - every backend function with method, auth requirement, request
   body, success response, error responses, and a working code example. Include
   the entity SDK quick reference.
8. AI Agents - each agent, its role, and the data it can read
9. Automation - each workflow, its trigger, and what it does
10. Configuration and Secrets - environment variables and secret names, never
    secret values
11. Deployment and Publishing - the real steps
12. Troubleshooting and Known Limitations - honest, specific entries
13. Glossary - domain terms a new reader would not know

Rules:
- Write in plain, direct language. Short sentences.
- Prefer bullet lists over tables.
- Use code blocks for payloads, commands, and paths.
- Every claim must be traceable to the code. If something is a fixed constant that
  will break when the app changes, say so under Known Limitations.
- Do not include pricing, guarantees, or marketing claims.
- Do not describe features that do not exist.
- Use ASCII characters only, so the file renders correctly in any viewer and
  converts cleanly to PDF.

FILE 2: README.md

Include: project name and one-line description, live URL, a bullet list of major
features, quick start commands, environment variables, scripts, project structure,
a list of backend functions with one-line purposes, a short data and security
note, publishing steps, and a disclaimer. Link to DOCUMENTATION.md.

Finally, list anything you could not verify from the code.
```

### The short version of the documentation prompt

```
Document this app for a new developer and for its end users.

Read the actual code first: pages, entities, backend functions, agents, and
workflows. Then write DOCUMENTATION.md covering overview, quick start, every
feature with how to use it, step-by-step routines, architecture, data model, a full
API reference with request and response examples, agents, automation, secrets,
deployment, troubleshooting, and a glossary. Write README.md as a short entry
point that links to it.

Do not invent features. Mark anything you could not verify.
```

---

## Part 5 - Prompt writing tips

- Name the page, entity, or component you mean. "The dashboard" is ambiguous in a
  ten-page app.
- State what must not change. Most regressions come from an unstated scope.
- Describe the behavior, not the implementation. Say "the streak resets when a day
  is missed", not "add a useEffect".
- Ask for one layer at a time. Data model, then screen, then wiring, then polish.
- Ask for verification in the same prompt: "then confirm that saving refreshes the
  list and that the record appears in the database".
- When something breaks, quote the exact action and the exact wrong result. Do not
  say "it is broken".
