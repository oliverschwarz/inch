# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-01-16

### Added

- **Routines**: Create, edit, and delete named checklists with ordered items
- **Triggers**: Time-based (daily, weekly, monthly) and manual triggers
- **Completion flow**: Frictionless one-tap item checking with progress indicator
- **Due detection**: "Due now" (5-minute window) and "Earlier today" sections
- **History**: Per-routine completion history showing last 10 completions
- **Clickable hyperlinks**: URLs in routine items auto-link and open in new tabs
- **Onboarding**: Welcome screen with "Getting Started" tutorial checklist
- **PWA**: Installable on home screen, offline-capable via service worker
- **Visual design**: Calm, desaturated color palette (cream, misty, desert, sage, plum, scarlet, slate)
- **localStorage persistence**: Device-local storage for routines, completions, and settings

### Technical

- Vue 3 + TypeScript + Vite
- Tailwind CSS for styling
- Pinia for state management
- vite-plugin-pwa for PWA functionality
- Icon generation script (`scripts/generate-icons.js`)
