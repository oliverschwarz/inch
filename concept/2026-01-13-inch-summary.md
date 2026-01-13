# Inch

## Concept Paper v1.0

*"Move forward, inch by inch, seamlessly unnoticed."*

---

## Executive Summary

Inch is a lightweight personal checklist companion for recurring routines. Unlike productivity apps that demand attention and gamify self-improvement, Inch operates on a different philosophy: it holds your routines quietly in the background, appearing only when relevant, then stepping aside.

The app serves people who already know what they need to do—they just want help remembering to do it. By externalizing the mental load of recurring tasks, Inch frees cognitive bandwidth for what actually matters: living your life.

We will launch as a Progressive Web App (PWA) to enable rapid user testing and validation of our core assumptions before investing in native development.

---

## The Insight: Why Inch Exists

There is a quiet truth that most productivity culture ignores: sustainable change rarely comes from dramatic transformation. It comes from tiny, repeated actions—so small they feel almost insignificant in the moment, yet compound into something meaningful over time.

Consider the Monday morning routine: checking inboxes, reviewing the week's calendar, processing emails across multiple accounts, setting priorities. These aren't hard tasks. They don't require motivation or willpower. What they require is simply remembering to do them, in the right order, at the right time.

This is cognitive overhead—the mental energy spent holding patterns in your head instead of executing them. And it's exhausting in a way that's hard to articulate.

Inch exists to eliminate this overhead. Not by optimizing you, but by serving you.

---

## The Problem We Are Solving

### The Burden of Remembering

Every recurring routine you maintain occupies mental real estate:

- "Did I check the backup logs this week?"
- "What's my pre-flight packing sequence again?"
- "I always forget to water the plants on Sundays."

These micro-anxieties accumulate. They create a persistent background hum of things-to-remember that fragments attention and drains energy—even when you're not actively thinking about them.

### Existing Solutions Miss the Mark

Current habit and task apps fail this use case in predictable ways:

**Habit trackers** are motivational tools. They use streaks, badges, and social accountability to push you toward new behaviors. But if you already have a routine and just need a reminder, the gamification becomes noise—or worse, a source of guilt when you inevitably break a streak.

**To-do apps** are transactional. They excel at one-off tasks but handle recurrence poorly. Recreating your "Monday morning" checklist every week is exactly the friction we're trying to eliminate.

**Calendar apps** are time-bound but lack structure. You can set a reminder for "Weekly Review," but the calendar doesn't hold the checklist of what that review contains.

What's missing is a tool that combines the recurrence of a habit tracker, the structure of a checklist, and the gentleness of a thoughtful assistant—without the noise of any of them.

---

## Our Approach: The Inch Philosophy

### Design Principles

| Principle | Description |
|-----------|-------------|
| **Invisible Until Needed** | Inch has no dashboard demanding your attention. There are no daily check-ins, no "How are you feeling?" prompts. The app lives in the background and surfaces only when a routine is triggered. When you're done, it disappears. |
| **Zero Guilt** | Missed a routine? That's fine. Life happens. Inch won't punish you with broken streak warnings or disappointed notifications. If you want to see your history, you can—but it's presented as neutral information, not a report card. |
| **Frictionless Completion** | One tap per item. No confirmation dialogs. No celebratory animations. No "Great job!" popups. The interaction should be so smooth that checking off your routine feels like nothing at all—which is exactly the point. |
| **Your Servant, Not Your Coach** | Inch doesn't have opinions about your habits. It doesn't suggest improvements or compare you to other users. It simply holds what you tell it to hold, and reminds you when you ask to be reminded. The app serves your intentions; it doesn't impose its own. |

---

## How Inch Works

### Core Concept: Checklists with Triggers

An Inch routine consists of two elements:

1. **A Checklist**: An ordered sequence of items you want to complete.
   
   *Example: "Monday Morning" → Check personal inbox, Check work inbox, Review calendar, Set three priorities for the week, Process Slack messages.*

2. **A Trigger**: The condition that activates the checklist.
   
   *Triggers can be time-based ("Every Monday at 8:00am"), location-based ("When I arrive at the gym"), or manual ("When I tap the 'Just bought something' button").*

### Trigger Types

#### Time-Based Triggers
- **Recurring**: "Every Monday at 8am," "Daily at 7pm," "First of every month"
- **One-time**: "Next Tuesday at 3pm" (for non-recurring checklists)

#### Location-Based Triggers
- **Arrival**: "When I arrive at [saved location]"
- **Departure**: "When I leave [saved location]"

#### Manual Triggers
- **User-initiated**: A button or widget the user taps to trigger a checklist on demand
- Useful for event-based routines: "I just bought something," "A guest is coming over," "I'm about to have a difficult conversation"

#### Calendar-Based Triggers (Future Enhancement)
- Detect specific calendar event types and offer associated checklists
- *Example: A "1:1 Meeting" event triggers your "1:1 Prep" checklist 15 minutes before*

### The Completion Experience

When a routine is triggered, Inch sends a gentle notification. Tapping it opens the checklist in a clean, focused interface. Each item can be checked off with a single tap. There's no submit button—progress saves automatically.

Users can pause mid-routine and return later. The checklist remembers where they left off.

Once complete (or whenever the user is done), they simply leave. The routine resets for its next occurrence automatically.

---

## Core User Stories

The following user stories define our assumptions about user needs. Each story represents a hypothesis we intend to validate through user testing.

---

### Story 1: Creating a Routine

**User Story**

> "As a user, I want to create a named checklist with multiple items so that I can capture a recurring routine in one place."

**Acceptance Criteria**

- User can create a new routine with a custom name
- User can add multiple checklist items in sequence
- User can reorder items via drag-and-drop
- User can edit or delete items after creation
- Creation flow completes in under 60 seconds for a 5-item routine

**Assumption Being Tested**

Users have identifiable, repeatable routines that can be articulated as ordered checklists. They will invest the upfront effort to capture these routines if the process is simple enough.

---

### Story 2: Setting a Time-Based Trigger

**User Story**

> "As a user, I want to set a recurring time for my routine so that I'm reminded when it's time to begin."

**Acceptance Criteria**

- User can set a specific day(s) and time for the trigger
- User can choose recurrence patterns: daily, specific weekdays, weekly, monthly
- Notification is delivered within 1 minute of scheduled time
- User can modify or disable the trigger at any time

**Assumption Being Tested**

Time is the primary trigger type users need. Most routines are anchored to specific moments in the day or week, rather than locations or events.

---

### Story 3: Completing a Routine

**User Story**

> "As a user, I want to tap through my checklist items quickly so that I can complete my routine with minimal friction."

**Acceptance Criteria**

- Tapping a notification opens the active checklist immediately (< 1 second)
- Each item is checkable with a single tap
- No confirmation dialogs or animations interrupt the flow
- Progress persists if user leaves and returns
- Completed routine auto-resets for next occurrence

**Assumption Being Tested**

Friction is the enemy. Users will engage more consistently with a checklist that feels effortless than one that feels like an "app experience."

---

### Story 4: Viewing Routine History

**User Story**

> "As a user, I want to see when I last completed a routine so that I have a sense of my consistency without feeling judged."

**Acceptance Criteria**

- User can view a simple history: dates when routine was completed
- Display is neutral and factual (no streaks, no comparisons, no scoring)
- History is optional—user must navigate to see it, not shown by default

**Assumption Being Tested**

Users want access to their history for self-awareness, but presenting it in a judgmental or gamified way undermines the sense of calm reliability we're building.

---

### Story 5: Pausing All Routines

**User Story**

> "As a user, I want to pause all reminders temporarily so that I can take a break without being disturbed or feeling guilty."

**Acceptance Criteria**

- User can activate "Pause Mode" with one tap
- User sets duration (1 day, 3 days, 1 week, custom)
- No notifications are sent during pause
- No guilt messaging when returning ("You missed X routines")
- Routines resume automatically when pause ends

**Assumption Being Tested**

Acknowledging that life has interruptions—and supporting them gracefully—builds trust and long-term engagement more than relentless consistency pressure.

---

### Story 6: Manual Trigger

**User Story**

> "As a user, I want to trigger a routine manually so that I can use checklists for event-based activities, not just scheduled ones."

**Acceptance Criteria**

- User can create a routine with no time/location trigger
- Routine appears in a "Manual" section of the app
- User can start the routine with a single tap
- Optional: Add widget to home screen for one-tap access

**Assumption Being Tested**

Not all routines are time-bound. Users have significant use cases for on-demand checklists (packing for a trip, preparing for a guest, processing a purchase).

---

## MVP Scope

### Included in MVP

- Create, edit, and delete routines (checklists with names)
- Time-based triggers (recurring and one-time)
- Push notifications for triggers
- Frictionless checklist completion
- Simple history view (completion dates)
- Pause Mode
- Manual triggers
- PWA installable on home screen

### Deferred to Post-MVP

- Location-based triggers (adds significant complexity)
- Calendar integration
- Checklist templates and sharing
- Time estimates per item
- Native app wrappers for app stores

This scope allows us to validate our core assumptions with minimal development investment.

---

## Technical Approach: Progressive Web App

### Why PWA?

A Progressive Web App aligns perfectly with Inch's philosophy:

| Benefit | Description |
|---------|-------------|
| **Lightweight by nature** | PWAs are fast, minimal, and don't consume significant device resources. |
| **Cross-platform from day one** | A single codebase works on desktop, iOS, Android, and any modern browser. |
| **Installable** | Users can add Inch to their home screen for an app-like experience. |
| **No app store gatekeeping** | We can iterate and deploy instantly without approval delays. |
| **Lower development cost** | Faster path to user testing and validation. |

The primary limitation is push notification reliability on iOS, which has improved significantly with recent Safari updates but remains less consistent than native. We accept this tradeoff for MVP, with the option to wrap the PWA in a native container (via Capacitor) for app store distribution later.

### Proposed Technology Stack

**Frontend**
- Framework: Svelte or Vue 3 (lightweight, fast, excellent developer experience)
- Styling: Tailwind CSS (utility-first, rapid prototyping)
- PWA: Vite PWA plugin for service worker and manifest generation

**Backend**
- Option A: Supabase (PostgreSQL + Auth + Realtime, generous free tier)
- Option B: Firebase (Firestore + Auth + Cloud Messaging)
- Both options provide authentication, database, and push notification infrastructure

**Hosting**
- Vercel or Netlify for frontend deployment
- Backend hosted by chosen BaaS (Supabase/Firebase)

This stack enables a small team (or solo developer) to move quickly while maintaining quality.

---

## Success Metrics

We will measure success not by engagement volume, but by sustainable, low-friction usage.

### Primary Metrics

| Metric | Target |
|--------|--------|
| **Routine completion rate** | % of triggered routines that are completed | >60% |
| **Return usage** | % of users who complete at least one routine per week over 4 weeks | >40% |
| **Time-to-complete** | Average time from opening a routine to finishing it | <2 min for 5-item list |

### Qualitative Signals

- **User interviews**: Do users describe Inch as "calm," "helpful," "unobtrusive"?
- **Organic routines**: Are users creating routines we didn't anticipate? (signals product-market fit)
- **Pause Mode usage**: Are users returning after pausing? (signals trust, not abandonment)

### Anti-Metrics (What We're Avoiding)

- We do NOT optimize for daily active users (DAU) as a primary goal
- We do NOT measure "time in app" (less is better)
- We do NOT celebrate streak lengths (creates guilt when broken)

---

## Risks and Mitigations

### Risk 1: iOS Push Notification Limitations

PWAs on iOS have historically had unreliable push notifications. While recent iOS versions have improved support, this remains a risk.

**Mitigation**: Accept limitation for MVP; plan native wrapper (Capacitor) if user testing shows this is a blocking issue.

### Risk 2: Too Simple to Be Valued

Users may perceive Inch as "just a checklist" and undervalue it, or fail to form a habit of using it.

**Mitigation**: Focus marketing on the philosophy (cognitive load reduction), not features. Let simplicity be the differentiator, not a weakness.

### Risk 3: Competitive Market

Many habit and task apps exist. Users may default to tools they already use.

**Mitigation**: Position Inch clearly as a complement, not a replacement. It's not a to-do app. It's not a habit tracker. It's a routine companion.

### Risk 4: Insufficient Differentiation

If the "quiet, guilt-free" philosophy doesn't resonate, Inch may not stand out.

**Mitigation**: Validate philosophy early in user interviews. If it doesn't resonate, pivot before significant development investment.

---

## Next Steps

### 1. User Research (Week 1-2)

Conduct 5-8 interviews with target users to validate:
- Do they have recurring routines they struggle to remember?
- Have they tried other apps? Why did those fail?
- Does the "quiet, guilt-free" positioning resonate?

### 2. Paper Prototyping (Week 2-3)

Design low-fidelity mockups of:
- Routine creation flow
- Trigger configuration
- Checklist completion experience
- History view

Test with 3-5 users using paper or Figma prototypes.

### 3. MVP Development (Week 4-8)

- Build functional PWA covering all MVP user stories
- Deploy to small group of beta users (10-20 people)

### 4. Beta Testing and Iteration (Week 9-12)

- Gather feedback through usage data and interviews
- Iterate on friction points
- Validate or invalidate core assumptions

### 5. Decision Point (Week 12)

Based on learnings, decide whether to:
- Continue with current direction
- Pivot approach based on user feedback
- Invest in native development for app store launch

---

## Closing Thought

Inch is not about doing more. It's about doing what you already intend to do—reliably, calmly, without the mental overhead of remembering.

In a world of apps shouting for attention, Inch whispers. It's there when you need it, invisible when you don't. That restraint is not a limitation—it's the entire point.

*Move forward, inch by inch, seamlessly unnoticed.*

---

**Document Version**: 1.0  
**Last Updated**: January 2026
