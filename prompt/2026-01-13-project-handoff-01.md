# Inch — Project Handoff & Continuation Brief

*Use this document to resume work on the Inch project in a new conversation.*

---

## Quick Context Prompt

> You are helping me develop **Inch**, a lightweight Progressive Web App for managing recurring personal routines. The core philosophy is "tiny rituals, effortlessly remembered" — the app holds checklists for recurring routines (like "Monday morning inbox processing" or "pre-flight packing") and gently reminds users when it's time to execute them. Unlike habit trackers that gamify and guilt, Inch is invisible until needed, zero-guilt, and frictionless. The name "Inch" reflects the idea of moving forward inch by inch, seamlessly unnoticed. We have a concept paper (attached) defining the vision, six core user stories with testable assumptions, MVP scope, and a 12-week roadmap. We're now moving toward [USER RESEARCH / PAPER PROTOTYPING / DEVELOPMENT / etc.].

---

## What We've Established

### The Vision
Inch is a "routine companion" — not a productivity tool, not a habit tracker. It externalizes the cognitive load of remembering recurring tasks so users can simply *do* them instead of *remembering* them.

**Tagline**: *"Move forward, inch by inch, seamlessly unnoticed."*

### Core Philosophy (Four Design Principles)
1. **Invisible until needed** — No dashboards, no daily check-ins. Appears when triggered, disappears when done.
2. **Zero guilt** — No streak punishments, no disappointed notifications. Missed routines are simply neutral.
3. **Frictionless completion** — One tap per item. No confirmations, no celebrations.
4. **Your servant, not your coach** — Holds what you tell it; doesn't lecture or optimize.

### Core Mechanics
- **Checklists**: Named, ordered sequences of items for a routine
- **Triggers**: Time-based (recurring/one-time), location-based, manual, or calendar-based (future)
- **Completion**: Tap notification → check items → leave. Auto-resets for next occurrence.

### Target User
Thoughtful professionals and individuals who already know what to do — they just want help remembering to do it consistently. People who value calm reliability over aggressive optimization.

### Technical Direction
- **PWA first** (Progressive Web App) for rapid validation
- **Proposed stack**: Svelte or Vue 3 + Tailwind CSS + Supabase or Firebase
- **Native wrapper** (Capacitor) deferred until post-validation

### MVP Scope Defined
**In scope**: Create/edit/delete routines, time-based triggers, push notifications, frictionless completion, simple history, pause mode, manual triggers, PWA installable.

**Deferred**: Location-based triggers, calendar integration, templates/sharing, time estimates, native apps.

### Six Core User Stories (with Assumptions to Test)
1. **Creating a Routine** — Assumption: Users can articulate routines as ordered checklists
2. **Setting a Time-Based Trigger** — Assumption: Time is the primary trigger type needed
3. **Completing a Routine** — Assumption: Friction is the enemy; effortless = engagement
4. **Viewing Routine History** — Assumption: Neutral history builds awareness without guilt
5. **Pausing All Routines** — Assumption: Supporting interruptions builds trust
6. **Manual Trigger** — Assumption: Event-based (non-scheduled) routines are a real use case

### Success Metrics
- Routine completion rate (target: >60%)
- Return usage over 4 weeks (target: >40%)
- Time-to-complete (target: <2 min for 5-item list)
- Qualitative: Do users describe it as "calm," "helpful," "unobtrusive"?

### Anti-Metrics (What We Avoid)
- NOT optimizing for DAU
- NOT measuring time-in-app
- NOT celebrating streaks

---

## What We Discussed (Conversation History)

1. **Initial ideation**: User described the core problem (recurring routines, cognitive load) and the desire for a lightweight, unobtrusive solution.

2. **Vision & philosophy development**: We articulated the "invisible until needed" approach and contrasted it with existing habit trackers and to-do apps.

3. **Enhancement ideas explored**:
   - Soft streaks (informative, not punishing)
   - Contextual triggers (time, location, manual, calendar)
   - Templates & community sharing
   - Progressive disclosure for power users
   - Pause mode
   - Micro-timing per item
   - Quiet analytics

4. **Implementation options reviewed**: PWA recommended over native-first or pure web app.

5. **Naming exploration**: Considered names like Hum, Nudge, Steady, Glide, Tend, Tide, Pebble. User selected **Inch**.

6. **Concept paper created**: Full document with executive summary, problem statement, philosophy, mechanics, user stories, MVP scope, tech approach, success metrics, risks, and 12-week roadmap.

7. **Formats delivered**: Word document (.docx) and Markdown (.md).

---

## Open Questions to Address

### Product & Design
- [ ] **What does the UI actually look like?** No wireframes or prototypes yet. Paper prototyping is the next step.
- [ ] **How minimal is too minimal?** Will users perceive Inch as "too simple" and undervalue it?
- [ ] **Onboarding flow**: How do we communicate the philosophy without a long tutorial?
- [ ] **First routine experience**: Should we offer a template to start, or always start blank?
- [ ] **Notification wording**: What does a "gentle reminder" actually say? Tone matters.
- [ ] **History visualization**: How do we show completion history without it feeling like a report card?

### Technical
- [ ] **iOS PWA push notifications**: How reliable are they in practice? Need real-device testing.
- [ ] **Offline support**: How important is offline functionality for the MVP?
- [ ] **Data model**: What's the schema for routines, triggers, completions?
- [ ] **Authentication**: Email/password? Social login? Magic link? Or anonymous-first?

### Validation & Research
- [ ] **Who exactly is the target user?** Need to define a more specific persona or segment.
- [ ] **What routines do real users have?** We assume they exist — need to validate.
- [ ] **Why have other apps failed them?** Need qualitative interviews to understand.
- [ ] **Does the "guilt-free" positioning resonate?** Core differentiator needs validation.

### Business & Strategy
- [ ] **Monetization model**: Free forever? Freemium? One-time purchase? Subscription?
- [ ] **Competitive positioning**: How do we explain Inch vs. Todoist, Habitica, Streaks, etc.?
- [ ] **Growth strategy**: How will users discover Inch?
- [ ] **Long-term vision**: What does Inch become in 2-3 years if successful?

---

## The Potential

### Why This Could Work

1. **Underserved niche**: The "routine holder" space sits between habit trackers (motivational) and to-do apps (transactional). Neither serves it well.

2. **Counter-positioning**: In a market of loud, gamified apps, "quiet and guilt-free" is a genuine differentiator — if it resonates.

3. **Low switching cost**: Inch doesn't ask users to abandon their existing tools. It complements them.

4. **Sticky by nature**: If a user successfully offloads routines to Inch, leaving means re-internalizing that cognitive load. Natural retention.

5. **Expansion potential**: Start with time-based triggers, expand to location, calendar, integrations. Platform potential over time.

6. **Technical simplicity**: MVP is achievable by a solo developer or tiny team in 4-6 weeks. Low investment to validate.

### Why This Could Fail

1. **"Just a checklist"**: Users may not see enough value to adopt a new tool.

2. **Behavior change required**: Users must remember to *use* Inch before Inch can help them remember routines.

3. **Notification fatigue**: Users are bombarded with notifications. Another app pinging them may be unwelcome.

4. **iOS PWA limitations**: If push notifications don't work reliably, the core mechanic breaks.

5. **Crowded market perception**: Even if Inch is different, users may assume it's "another habit app."

---

## Suggestions for Project Setup

### Immediate Next Steps

1. **Conduct 5-8 user interviews (Week 1-2)**
   - Recruit people who seem like target users (professionals, thoughtful about routines)
   - Ask about their current routines, tools they've tried, pain points
   - Test the "quiet, guilt-free" positioning — does it resonate?
   - Document quotes and patterns

2. **Create paper prototypes (Week 2-3)**
   - Sketch the core flows: create routine, set trigger, receive notification, complete checklist, view history
   - Use Figma, Balsamiq, or literal paper
   - Test with 3-5 users — watch where they struggle

3. **Define the data model**
   - Routines (id, name, items[], trigger, createdAt, updatedAt)
   - Trigger (type, schedule, location?, enabled)
   - Completions (routineId, completedAt, itemsChecked[])
   - Keep it simple for MVP

4. **Choose the stack and set up the project**
   - Recommended: Vite + Vue 3 or Svelte + Tailwind + Supabase
   - Set up CI/CD early (Vercel or Netlify)
   - Configure PWA manifest and service worker from day one

### Project Management Approach

- **Work in 1-week sprints** with clear goals
- **Maintain a simple backlog** (Notion, Linear, or a markdown file)
- **Prioritize ruthlessly** — only MVP features until validated
- **Ship early, learn fast** — get something in users' hands by Week 6

### Documentation to Maintain

- **Concept paper** (created) — update as decisions evolve
- **User research notes** — quotes, patterns, insights
- **Decision log** — why we chose X over Y
- **Changelog** — what shipped when

### Team/Solo Considerations

**If solo**:
- Timebox design work — don't over-polish before validation
- Use component libraries (e.g., Headless UI, Radix) to move faster
- Prioritize the "complete a routine" flow — it's the core experience

**If small team**:
- Split: one person on UI/UX, one on backend/notifications
- Daily async check-ins (Slack/Discord)
- Weekly sync to review progress and blockers

---

## Attachments Referenced

- `Inch_Concept_Paper_v1.docx` — Full concept paper (Word format)
- `Inch_Concept_Paper_v1.md` — Full concept paper (Markdown format)

---

## Prompt Templates for Continuing Work

### For User Research
> "Help me prepare for user research interviews for Inch. I want to validate whether our target users have recurring routines they struggle to remember, what tools they've tried, and whether the 'guilt-free, invisible' positioning resonates. Draft an interview guide with 8-10 open-ended questions."

### For Paper Prototyping
> "Help me design paper prototypes for Inch. I need to sketch the core flows: (1) creating a new routine, (2) setting a time-based trigger, (3) receiving a notification and completing a checklist, (4) viewing routine history. For each flow, describe the screens and key interactions."

### For Technical Setup
> "Help me set up the technical foundation for Inch, a PWA for recurring routines. I'm using [Vue 3 / Svelte] + Tailwind + Supabase. Walk me through project setup, PWA configuration, and the initial data model for routines, triggers, and completions."

### For MVP Development
> "I'm building Inch, a PWA for recurring routines. Here's the concept paper [attach]. I'm starting MVP development. Help me break down User Story 1 (Creating a Routine) into implementation tasks and write the initial code for the routine creation flow."

---

*Last updated: January 2026*
*Project status: Concept defined, ready for user research and prototyping*
