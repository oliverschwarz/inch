# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Version

**Current**: `1.0.0`

Follows [Semantic Versioning](https://semver.org/):
- **0.x.x** — Pre-release / MVP phase
- **1.0.0** — First stable release (with authentication and cloud sync)

### Release Notes Process

For every version bump:
1. Create/update `CHANGELOG.md` in the project root
2. Document changes under the new version heading (Added, Changed, Fixed, Removed)
3. Tag the release in Git: `git tag -a v0.1.0 -m "Release 0.1.0"`
4. Push tags to Codeberg/Git: `git push origin --tags`

Format follows [Keep a Changelog](https://keepachangelog.com/).

## Working on This Project

**Documentation Rule**: Every decision and requirement that gets implemented must be documented in this file automatically. This includes:
- Design decisions with rationale (add to Decision Log)
- New features implemented (update Implementation Status)
- UI/UX choices and their reasoning
- Any changes to the color palette or visual design
- Architectural decisions

Do not wait to be asked — update CLAUDE.md as part of completing any task.

**No Automatic Pushes**: Never push to remote automatically. Always ask the user first or wait for explicit instruction before pushing any commits, tags, or branches.

**Version Every Update**: Every change to the project should result in a version bump following semver:
- **Patch** (0.0.x) — Bug fixes, documentation updates, minor tweaks
- **Minor** (0.x.0) — New features, enhancements
- **Major** (x.0.0) — Breaking changes

**Summarize Complex Requirements**: When the user provides multiple requirements or a complex task in one prompt, summarize understanding back to the user before proceeding to ensure alignment.

**Git Workflow**:

1. **Feature Development**: Always create a feature branch before starting work:
   ```bash
   git checkout -b feature/oliver-your-feature-name
   ```
   All feature branches must use the `feature/oliver-` prefix. Commit to the branch, then create a PR to merge into `main`.

2. **Release Process**: After a version is tested and approved by the user:
   ```bash
   # Create an annotated release tag
   git tag -a v0.1.1 -m "Release 0.1.1"

   # Create a release branch from the tag
   git checkout -b release/v0.1.1

   # Push the tag and branch to remote
   git push origin v0.1.1
   git push origin release/v0.1.1

   # Return to main branch for continued development
   git checkout main
   ```

3. **Release Checklist**:
   - [ ] All features tested and approved by user
   - [ ] CHANGELOG.md updated (see Release Notes Process above)
   - [ ] Version number updated in `package.json` and `CLAUDE.md`
   - [ ] Release tag created (`v0.x.x`)
   - [ ] Release branch created (`release/v0.x.x`)
   - [ ] Tag and branch pushed to remote
   - [ ] Returned to `main` branch

## Project Overview

Inch is a lightweight Progressive Web App for managing recurring personal routines. The core philosophy is "tiny rituals, effortlessly remembered" — the app holds checklists for recurring routines and gently reminds users when it's time to execute them.

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Type-check and build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run format       # Format code with Prettier
```

## Design Philosophy

Four core principles guide all development decisions:

1. **Invisible until needed** — No dashboards or daily check-ins. Appears when triggered, disappears when done.
2. **Zero guilt** — No streak punishments or disappointed notifications. Missed routines are neutral.
3. **Frictionless completion** — One tap per item. No confirmations, no celebration animations.
4. **Your servant, not your coach** — Holds what users tell it; doesn't lecture or optimize.

## Visual Design

**Principle**: A reduced, desaturated color palette that keeps the app calm and leads focus gently to the call-to-action.

### Color Palette (`tailwind.config.js`)

| Color   | Hex       | Usage |
|---------|-----------|-------|
| cream   | `#F6F1E7` | Background, neutral surfaces |
| misty   | `#578FAD` | Primary actions, links, headers |
| desert  | `#CFA763` | Secondary accent, weekday selection |
| sage    | `#7A9E7E` | Routine card color |
| plum    | `#8E6C88` | Routine card color |
| scarlet | `#A6282E` | Destructive actions, alerts |
| slate   | `#6B7280` | Muted text, disabled states |

Each color has `light` and `dark` variants for hover states and emphasis.

### Design Guidelines
- Use **cream** as the dominant background to reduce visual noise
- Reserve **misty** (blue) for primary interactive elements
- Use **scarlet** (red) sparingly — only for delete/destructive actions
- Routine cards cycle through colors (misty, desert, sage, plum, scarlet, slate) for gentle visual distinction without overwhelming

## Technical Stack

- **Framework**: Vue 3 + TypeScript
- **Build**: Vite
- **Styling**: Tailwind CSS
- **State**: Pinia
- **Routing**: Vue Router
- **PWA**: vite-plugin-pwa
- **Storage**: localStorage (device-only, see below)
- **Backend**: Supabase or Firebase (not yet configured)

## Data Storage

**Current approach**: All data is stored in the browser's localStorage.

| Key | Contents |
|-----|----------|
| `inch:routines` | Array of routine objects |
| `inch:completions` | Array of completion records |
| `inch:activeRoutine` | Currently active routine (if any) |
| `inch:hasSeenWelcome` | Boolean flag for onboarding |

**Implications**:
- Data is device/browser-specific — no sync across devices
- Data persists across sessions until browser data is cleared
- No authentication required
- Privacy-friendly (no data leaves the device)

**Future**: Optional account linking with Supabase/Firebase for cross-device sync (see Deferred features).

## MVP Scope

**Included**:
- Create/edit/delete routines (named checklists)
- Time-based triggers (recurring and one-time)
- Push notifications for triggers
- Frictionless checklist completion
- Simple history view (completion dates)
- Pause mode
- Manual triggers
- PWA installable on home screen

**Deferred**: Location-based triggers, calendar integration, templates/sharing, time estimates, native apps.

## Project Structure

```
src/
├── assets/         # CSS and static assets
├── components/     # Reusable Vue components
├── router/         # Vue Router configuration
├── stores/         # Pinia stores
└── views/          # Page-level components
```

## UI Glossary

### Screens (Views)

| Screen | File | Description |
|--------|------|-------------|
| **Home Screen** | `RoutineListView.vue` | Main screen showing all routines in sections (Due now, Earlier today, Other routines). Contains welcome screen for first-time users and footer with import/export controls. |
| **Create Screen** | `RoutineCreateView.vue` | Form for creating a new routine. |
| **Edit Screen** | `RoutineEditView.vue` | Form for editing an existing routine. Also shows completion history and delete option. |
| **Active Screen** | `RoutineActiveView.vue` | Checklist execution view when a routine is started. Shows note, progress bar, and tappable items. |

### Components

| Component | File | Description |
|-----------|------|-------------|
| **Routine Card** | `RoutineCard.vue` | Card displaying a routine on the home screen. Shows name, item count, trigger info, and Start/Edit buttons. |

### Input Fields

| Field | Screen(s) | Description |
|-------|-----------|-------------|
| **Name** | Create, Edit | Text input for routine name (required). |
| **Note** | Create, Edit | Textarea for optional reminder text. 150 character limit with countdown counter. Displayed on Active Screen above progress bar. |
| **Checklist Items** | Create, Edit | List of text inputs for routine steps. Supports drag-and-drop reordering (Edit only). |
| **Trigger Type** | Create, Edit | Toggle between "Manual" and "Scheduled". |
| **Time** | Create, Edit | Time picker for scheduled triggers. |
| **Recurrence** | Create, Edit | Toggle between "Daily", "Weekly", "Monthly". |
| **Weekdays** | Create, Edit | Day-of-week selector for weekly recurrence. |
| **Month Day** | Create, Edit | Day-of-month dropdown for monthly recurrence. |

### UI Sections

| Section | Screen | Description |
|---------|--------|-------------|
| **Due Now** | Home | Routines currently due (within 5 minutes of scheduled time). Cards have pulsing Start button. |
| **Earlier Today** | Home | Routines that were due earlier today but not yet completed. |
| **Other Routines** | Home | All other routines (manual triggers, future scheduled). |
| **History** | Edit | Shows completion count and recent completion dates. |
| **Progress Bar** | Active | Visual indicator of checked items vs total items. |
| **Footer** | Home | Contains Export/Import links and version number. |

## Concept Documents

- `concept/2026-01-13-concept-paper.md` — Full product concept and user stories
- `prompt/2026-01-13-project-handoff-01.md` — Project context and open questions

## Core Mechanics

- **Checklists**: Named, ordered sequences of items for a routine
- **Triggers**: Time-based (recurring/one-time), manual, location-based (future), calendar-based (future)
- **Completion flow**: Tap notification → check items → leave. Auto-resets for next occurrence.

## Anti-Patterns to Avoid

- Do NOT optimize for daily active users (DAU)
- Do NOT measure or display time-in-app
- Do NOT implement streaks or gamification
- Do NOT add confirmation dialogs or celebration animations
- Do NOT show judgmental messaging about missed routines

## Implementation Status

### Completed
- Data model: routines, items, triggers, completions (`src/types/routine.ts`)
- Pinia store with localStorage persistence (`src/stores/routines.ts`)
- Create/edit/delete routines
- Time-based triggers (daily/weekly/monthly)
- Manual triggers
- Frictionless checklist completion flow
- Routine list, create, edit, and active views
- **History view** — per-routine completion history in edit view
- **Clickable hyperlinks** — URLs in routine items are auto-linked and open in new tabs (with truncated display for long URLs)
- **Onboarding tutorial** — welcome screen + "Getting Started" checklist for new users
- **PWA configuration** — manifest, icons, service worker, installable on home screen
- **Extended due window** — routines stay visible in "Earlier today" section until end of day or completion
- **Drag-and-drop item reordering** — checklist items can be reordered in edit mode via drag handles
- **Version display** — app version shown in settings modal
- **App branding** — "inch" displayed in lowercase bold with misty color
- **Data import/export** — backup and restore routines via JSON files (in settings modal)
- **Routine note field** — optional 150-character text field for reminders about a routine's purpose; shown in create/edit views and active view (above progress)
- **Drag-and-drop routine reordering** — routines on home screen can be reordered via drag handles; order persists to localStorage
- **Settings modal** — gear icon in header opens modal with account, data, and about sections
- **What's New page** — in-app release notes with dot badge indicator for new versions
- **Cloud sync** — Supabase integration for cross-device routine sync
- **Magic link authentication** — passwordless email sign-in via Supabase Auth
- **Migration prompt** — offers to upload local data when first signing in
- **New app icon** — geometric checkmark design on misty background

### Remaining Features
- **Push notifications** — Service Worker + Notification API

### Deferred (Someday)
- **Test suite** — Add comprehensive tests after MVP feedback confirms which features to keep/build
- Pause mode (global toggle to silence reminders)
- Message center (notification inbox for missed routines across days)
- Location-based triggers
- Calendar integration
- Templates/sharing
- Time estimates per item
- Native apps

## Decision Log

### 2026-01-16: Extended Due Window ("Earlier Today")

**Context**: The 5-minute "due" window was too short — users who didn't open the app immediately would miss the highlight entirely.

**Decision**: Two-tier due system:
1. **"Due now"** (0–5 min after scheduled time) — Full color button with pulse animation
2. **"Earlier today"** (5+ min after, same day, not completed) — Full color button, no pulse, shows scheduled time

**Implementation**:
- `useRoutineReminders.ts` checks for both states
- Routines in "Earlier today" stay visible until midnight or until completed
- Home screen shows three sections: "Due now", "Earlier today", "Other routines"
- Section headers only appear when relevant (no empty sections)

**Rationale**: Users can catch up on missed routines without guilt. No backlog that grows indefinitely — resets at midnight. Aligns with "zero guilt" philosophy.

**Future consideration**: Message center for reviewing missed routines across multiple days (deferred).

### 2026-01-16: PWA Configuration

**Context**: Make the app installable on home screens and work offline.

**Implementation**:
- vite-plugin-pwa with Workbox for service worker generation
- Manifest with theme_color `#578FAD` (misty) and background_color `#F6F1E7` (cream)
- Icons: 192x192 and 512x512 PNGs with misty blue background and "i" letter
- Offline support via Workbox precaching of all static assets
- Apple-specific meta tags for iOS PWA support

**Icon generation**: `scripts/generate-icons.js` creates icons programmatically using canvas. Run `node scripts/generate-icons.js` if icons need regeneration.

### 2026-01-16: Onboarding Tutorial Approach

**Context**: Need to communicate how the app works without a lengthy tutorial or onboarding flow.

**Decision**: The tutorial IS a routine. New users get a pre-defined checklist that walks them through the app's core features by doing.

**Implementation**:
- On first launch (no existing routines), auto-create a "Getting Started" routine
- Welcome message: "We drafted your first checklist for you. It will lead you through some first steps."
- Checklist items guide the user through: creating a routine, setting a trigger, completing items, etc.
- User can delete it like any other routine once done

**Rationale**: Learning by doing aligns with the "frictionless" philosophy. No modal tutorials, no coach marks — just a checklist they complete and move on from.

### 2026-01-16: Clickable Hyperlinks in Routine Items

**Context**: Users may include URLs in routine items (e.g., links to documents, tools, or resources needed for a task).

**Decision**: Auto-detect URLs in item text and render them as clickable links that open in a new tab.

**Implementation details**:
- URLs starting with `http://`, `https://`, or `www.` are detected
- Links open with `target="_blank"` and `rel="noopener noreferrer"` for security
- Click propagation is stopped so clicking a link doesn't toggle the checkbox
- Links styled with `text-misty underline` to be visible but not distracting

### 2026-01-16: Color Palette

**Context**: Needed a visual language that aligns with the "invisible until needed" and "zero guilt" philosophy.

**Decision**: Reduced, desaturated color palette with cream as the dominant background.

**Rationale**: The app should feel calm, not demanding. Colors guide focus gently toward the call-to-action rather than competing for attention. This supports the core principle of being a quiet servant, not an attention-seeking coach.

### 2026-01-16: History View Design

**Context**: Needed to implement completion history without it feeling like a "report card" (violating zero-guilt principle).

**Decisions**:
1. **Per-routine only** — No global activity dashboard. History is accessed from each routine's edit view.
2. **Last 10 completions** — Simple, bounded scope. No infinite scroll or pagination.
3. **No checked-item tracking** — A completion is a completion. Users may skip items (e.g., "no emails to process today") and that's fine. We don't show partial completion data.
4. **Gentle summary** — Shows total count and most recent date in a kind tone: "You've completed this 12 times. Most recently on Monday, Jan 13."
5. **Date list** — Recent completions shown as simple date chips, no color coding or success indicators.
6. **Entry point** — Lives in RoutineEditView between trigger config and delete section.

**Rationale**: History should feel like flipping through a logbook, not reviewing performance metrics. Show *what happened*, not *how well you did*.

### 2026-01-20: Hyperlink Display Truncation

**Context**: Long URLs in routine items were breaking container layouts, making the UI look broken and harder to read.

**Decision**: Truncate displayed URL text while preserving full href for functionality.

**Implementation**:
- URLs longer than 40 characters are truncated with ellipsis in the middle (e.g., `https://example.com/ver...path/page`)
- Display shows ~60% of start and ~25% of end to preserve recognizable parts
- Full URL remains in `href` attribute and shown on hover via `title` attribute
- Added `word-break: break-all` fallback for edge cases

**Rationale**: Users need to see enough of the URL to recognize where it leads, but not so much that it breaks the layout. The middle-truncation approach preserves the domain (start) and often the filename (end).

### 2026-01-20: Drag-and-Drop Item Reordering

**Context**: Users needed a way to reorder checklist items in edit mode. The previous implementation required deleting and re-adding items to change order.

**Decision**: Add drag-and-drop sorting with visible drag handles using vuedraggable.

**Implementation**:
- Added `vuedraggable@next` dependency for Vue 3 compatibility
- Drag handles use a 6-dot grip pattern (two columns of three dots), styled in slate color
- Handles appear on left side of each item, always visible in edit mode
- Smooth 150ms animation during drag operations
- Ghost class (50% opacity) provides clear feedback during drag
- Item order is saved to Pinia store on save

**Design choices**:
- Handle icon: 6-dot grip (common mobile pattern, unambiguous affordance)
- Handle color: slate (subtle but visible, matches disabled/muted UI elements)
- Handle position: left side (standard list reordering convention)
- No confirmation needed (aligns with "frictionless" philosophy)

**Rationale**: Drag-and-drop is the most intuitive way to reorder items on both desktop and mobile. The subtle drag handle respects the calm aesthetic while providing clear affordance for the interaction.

### 2026-01-20: Version Display and App Branding

**Context**: Users need to know which version of the app they're using, especially for bug reports and to verify updates.

**Decision**: Display version number in a subtle footer on the home screen, and update app name to lowercase bold "inch" for consistent branding.

**Implementation**:
- Version read dynamically from `package.json` via Vite's `define` configuration
- `__APP_VERSION__` global constant exposed at build time
- Type declaration added to `env.d.ts`
- Footer positioned fixed at bottom with subtle slate text styling
- App name in header changed from "Inch" (light) to "inch" (bold, misty color)

**Design choices**:
- Version format: `v0.1.2` (common convention)
- Position: fixed footer, centered, small text
- Color: slate (unobtrusive, doesn't compete with routines)
- Lowercase "inch": modern, approachable branding

### 2026-01-20: Data Import/Export

**Context**: Since data is stored in localStorage (device-only), users need a way to back up their data and transfer it between devices.

**Decision**: Add import/export functionality accessible from the home screen footer.

**Implementation**:
- **Export**: Downloads JSON file with filename `inch-backup-YYYY-MM-DD.json`
- **Import**: File picker for `.json` files with validation
- Export data structure:
  ```json
  {
    "version": "1",
    "exportedAt": "ISO timestamp",
    "routines": [...],
    "completions": [...]
  }
  ```
- Validation checks: JSON structure, version field, routines array, completions array, required routine fields
- Confirmation dialog only shown if user has existing data (keeps it frictionless for empty imports)
- Error messages are user-friendly: "This file doesn't appear to be a valid Inch backup."

**Design choices**:
- Placement: footer area below routines (unobtrusive)
- Styling: small slate text links, matching version display
- No success celebration (aligns with "frictionless" philosophy)
- Simple confirm() dialog for overwrite warning (no custom modal needed)

**Store methods added**:
- `exportData()`: Returns structured backup object
- `validateImportData()`: Validates backup structure before import
- `importData()`: Replaces current data with imported data

### 2026-01-25: Routine Note Field

**Context**: Users wanted a way to add a brief reminder about what a routine is for, without turning it into a full notes feature.

**Decision**: Add an optional note field (150 characters max) to each routine, editable in the edit screen.

**Implementation**:
- Added optional `note?: string` field to Routine type
- 2-line textarea in RoutineCreateView and RoutineEditView below the routine name
- Character counter counts down from 150, turns red when <20 characters remaining
- Input sanitized to strip HTML tags (plain text only)
- Note displayed in RoutineActiveView above progress bar (italic, slate color)
- Note included in export/import automatically (no migration needed)
- Empty notes stored as `undefined` to keep data clean

**Design choices**:
- Character limit: 150 (enforces brevity, aligns with "tiny rituals" philosophy)
- Counter style: subtle slate color, turns scarlet when nearly full
- Placement: below name in forms, above progress in active view
- Display style: italic slate text to differentiate from routine name
- Not shown on home screen list (clutters the view)
- Placeholder: "A short reminder about this routine..."
- No markup support (keeps it simple and focused)

### 2026-01-25: Drag-and-Drop Routine Reordering

**Context**: Users wanted to control the order of routines on the home screen, rather than having them grouped into automatic "Due now" / "Earlier today" / "Other" sections.

**Decision**: Replace the three-section layout with a single unified list that users can freely reorder via drag-and-drop.

**Implementation**:
- Added `reorderRoutines(routineIds: string[])` function to the Pinia store
- Wrapped routine list in RoutineListView with `vuedraggable` component
- Added 6-dot grip drag handle to RoutineCard component (left side)
- Order persists to localStorage via existing `persistRoutines()` mechanism
- Due status (pulse animation, time display) still shown on cards via props

**Design choices**:
- Unified list: User controls order entirely; no automatic grouping by due status
- Drag handle: 6-dot grip pattern (consistent with checklist item reordering)
- Handle position: left side of card, before content
- Handle color: slate (subtle but visible)
- Animation: 150ms smooth transition during drag
- Ghost class: 50% opacity for clear feedback

**Rationale**: Users have different mental models for organizing their routines (by priority, by context, by time of day). Automatic grouping by due status was helpful but restrictive. Giving users full control aligns with the "your servant, not your coach" principle.

### 2026-01-26: Settings Modal (v1.0.0)

**Context**: The footer with import/export and version was taking up screen space and not easily discoverable.

**Decision**: Move all settings functionality into a modal accessible via a gear icon in the header.

**Implementation**:
- `SettingsModal.vue` component with sections: Account, Data, About
- Gear icon in header (slate color, hover state)
- Modal opens on click, closes on backdrop click or X button
- Teleported to body for proper z-index stacking
- Footer completely removed from home screen

**Design choices**:
- Gear icon: universal settings symbol, minimal visual weight
- Modal layout: cream background, rounded corners, subtle shadow
- Section grouping: Account (auth), Data (import/export), About (version, What's New)

### 2026-01-26: What's New Page (v1.0.0)

**Context**: Users need to know what changed in updates, especially for a major release like 1.0.0.

**Decision**: In-app release notes page with version tracking for "new version" indicator.

**Implementation**:
- `WhatsNewView.vue` displays changelog data from `src/data/changelog.json`
- Last seen version tracked in localStorage (`inch:lastSeenVersion`)
- Red dot badge on gear icon when new version available
- Badge clears when user visits What's New page
- Change types (added, changed, fixed, removed) shown with colored badges

**Design choices**:
- Dot badge: subtle but noticeable, matches app's calm aesthetic
- Change type colors: sage (added), misty (changed), desert (fixed), slate (removed)
- Current version marked with "Current" label

### 2026-01-26: Supabase Cloud Sync (v1.0.0)

**Context**: Users needed cross-device sync capability while maintaining privacy and simplicity.

**Decision**: Supabase Cloud for backend with magic link authentication (passwordless).

**Implementation**:
- `src/lib/supabase.ts` — Supabase client configuration
- `src/lib/sync.ts` — sync logic for CRUD operations
- `src/stores/auth.ts` — authentication state management
- Database schema in `supabase/schema.sql`
- Row Level Security policies for user data isolation
- Environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

**Sync strategy**:
- localStorage remains primary for offline use
- On auth state change, sync with server
- On data changes, write to both localStorage (cache) and Supabase
- Conflict resolution: server wins (simple for MVP)

**Migration flow**:
- First login prompts: "Upload your X routines to your account?"
- User can choose to upload or skip (start fresh)
- Migration tracked in localStorage to prevent re-prompting

### 2026-01-26: Magic Link Authentication (v1.0.0)

**Context**: Passwords are friction. Users should be able to sign in without creating/remembering passwords.

**Decision**: Magic link only — enter email, click link, done.

**Implementation**:
- `AuthView.vue` — email input + send magic link button
- Success screen shows "Check your email" message
- Supabase handles email delivery and token verification
- Session persists via Supabase Auth cookies
- Account section in SettingsModal shows email + sign out when logged in

**Rationale**: Aligns with "frictionless" philosophy. No password to forget, no 2FA to configure, no account recovery flows to build.

### 2026-01-26: App Icon Redesign (v1.0.0)

**Context**: The "i" letter icon was not distinctive and didn't convey the app's purpose.

**Decision**: Geometric checkmark icon — simple, recognizable, conveys completion.

**Implementation**:
- Updated `scripts/generate-icons.js` to draw checkmark with canvas
- Checkmark: thick stroke, rounded corners, white on misty background
- Generated sizes: 192x192, 512x512 (PWA), 180x180 (apple-touch-icon)
- SVG favicon also updated to checkmark

**Design choices**:
- Thick stroke (12% of icon size) for visibility at small sizes
- Generous padding (25%) for breathing room
- Rounded line caps/joins for friendly feel
- Consistent misty background across all sizes
