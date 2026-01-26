# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-01-26

### Added
- **Cloud sync** — Sign in with your email to sync routines across devices
- **Magic link authentication** — Passwordless sign-in via email (no passwords needed)
- **Settings modal** — Gear icon in header opens modal with account, data, and about sections
- **What's New page** — In-app release notes with dot badge indicator for new versions
- **Migration prompt** — Offers to upload existing local data when first signing in
- **Supabase integration** — PostgreSQL backend with Row Level Security

### Changed
- **New app icon** — Geometric checkmark design replaces "i" letter
- **Footer removed** — Import/export/version moved to settings modal
- **Version display** — Now shown in settings modal instead of footer

### Technical
- Added `@supabase/supabase-js` dependency
- New files: `src/lib/supabase.ts`, `src/lib/sync.ts`, `src/stores/auth.ts`
- New views: `AuthView.vue`, `WhatsNewView.vue`
- New components: `SettingsModal.vue`, `MigrationPrompt.vue`
- Database schema: `supabase/schema.sql`
- Environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

## [0.4.0] - 2026-01-26

### Added
- **Deployment script** — `helper/deploy.sh` for pushing builds to remote server via scp
- Deployment credentials template (`helper/.env.example`)
- Deployment documentation in readme.md

### Changed
- Updated workflow rules in CLAUDE.md (no auto-push, version every update, summarize complex requirements)
- Feature branches now use `feature/oliver-` prefix

## [0.3.0] - 2026-01-26

### Added
- **Drag-and-drop routine reordering** — Routines on home screen can be reordered via drag handles
- Order persists to localStorage

### Changed
- Home screen now shows a single unified list instead of grouped sections (Due now, Earlier today, Other)
- Users control routine order entirely

## [0.2.0] - 2026-01-25

### Added
- **Routine note field** — Optional 150-character text field for reminders about a routine's purpose
- Note field available in both create and edit views
- Notes displayed in active view above progress bar (reminds user of routine's purpose)
- Character counter shows remaining characters, turns red when nearly full
- Notes included in export/import automatically

## [0.1.2] - 2026-01-20

### Added
- **Version display** - App version number shown in subtle footer on home screen
- **App branding** - "inch" displayed in lowercase bold with misty color in header
- **Data export** - Export all routines and completions as a JSON backup file
- **Data import** - Import routines and completions from a backup file with validation

### Changed
- Home screen now includes a footer with import/export controls and version number
- Footer uses subtle slate color styling to maintain focus on routines

## [0.1.1] - 2026-01-20

### Added
- **Drag-and-drop item reordering** — Checklist items can now be reordered in edit mode via drag handles using vuedraggable
- **URL truncation** — Long URLs in routine items are now truncated in the middle for cleaner display while preserving full functionality

### Changed
- Drag handles use a 6-dot grip pattern styled in slate color for subtle but clear affordance
- URLs longer than 40 characters show truncated display with full URL available on hover

## [0.1.0] - 2026-01-16

### Added
- Initial MVP release
- Create, edit, and delete routines (named checklists)
- Time-based triggers (daily, weekly, monthly, one-time)
- Manual triggers
- Frictionless checklist completion flow
- Per-routine completion history (last 10 completions)
- Clickable hyperlinks in routine items (auto-detected, open in new tab)
- Onboarding tutorial as a "Getting Started" routine
- PWA configuration (installable, offline support)
- Extended due window ("Earlier today" section for missed routines)
- localStorage persistence (device-only storage)
