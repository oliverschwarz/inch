<objective>
Implement version 0.1.2 features for the Inch PWA: version display, data import/export, and branding update.

This release adds quality-of-life features that help users track app versions and manage their routine data across devices or as backups.
</objective>

<context>
Inch is a lightweight PWA for managing recurring personal routines. Read CLAUDE.md for full project context, design philosophy, and color palette.

Key files to examine:
- `src/views/RoutineListView.vue` - Main home screen where version footer will be added
- `src/stores/routines.ts` - Pinia store with localStorage persistence
- `package.json` - Source of version number
- `tailwind.config.js` - Color palette reference
</context>

<requirements>

## 1. Version Number in Footer
- Display the app version from `package.json` in a subtle footer on the home screen (RoutineListView)
- Format: `v0.1.2` (or current version)
- Style: Small text in slate color, positioned at bottom of viewport
- Should not interfere with the routine list or call-to-action buttons
- Version should be read dynamically (not hardcoded)

## 2. App Name Branding
- Update the app name display to show "inch" in lowercase, bold font
- Apply this to the header/title area in the main views
- Use the existing misty color for the app name
- Font weight: bold (font-bold in Tailwind)

## 3. Import/Export Functionality
- Add import and export buttons in an appropriate location (suggest: settings area or a new settings section on the home screen)
- **Export**: Download all routines and completions as a JSON file
  - Filename format: `inch-backup-YYYY-MM-DD.json`
  - Include: routines array, completions array, export timestamp
  - Use browser's download API (create blob, trigger download)
- **Import**: Allow users to upload a JSON backup file
  - Validate the JSON structure before importing
  - Ask for confirmation before overwriting existing data (use a simple confirm dialog - keep it frictionless)
  - Handle errors gracefully with user-friendly messages
  - After successful import, refresh the view to show imported data

</requirements>

<implementation>

### Version Display
- Import version from package.json using Vite's import.meta or a build-time constant
- Create a small footer component or add directly to RoutineListView
- Position with Tailwind: fixed bottom, centered, with appropriate padding

### Import/Export UI Placement
- Add a small settings/menu area at the bottom of the home screen, above the version footer
- Use subtle styling (slate text, small icons) to keep focus on routines
- Export button: triggers immediate download
- Import button: opens file picker for .json files

### Data Structure for Export
```json
{
  "version": "1",
  "exportedAt": "ISO timestamp",
  "routines": [...],
  "completions": [...]
}
```

### Error Handling
- Invalid JSON: "This file doesn't appear to be a valid Inch backup."
- Missing data: "This backup file is missing required data."
- Success: Brief confirmation, then show updated routine list

</implementation>

<constraints>
- Follow the "frictionless" philosophy: minimal confirmations, no celebration animations
- Maintain the calm, reduced aesthetic - import/export should be subtle, not prominent
- Do not add new dependencies unless absolutely necessary
- Keep all styling consistent with existing color palette (cream, misty, slate)
</constraints>

<output>
Modify or create files as needed:
- `src/views/RoutineListView.vue` - Add version footer, import/export UI, app name update
- `src/stores/routines.ts` - Add import/export methods if needed
- Any new components should go in `src/components/`

After implementation:
1. Update CLAUDE.md with implementation details in the appropriate sections
2. Update the version in `package.json` to `0.1.2`
3. Update the version in CLAUDE.md to `0.1.2`
4. Add entries to CHANGELOG.md under a new `## [0.1.2]` section
</output>

<verification>
Before completing, verify:
1. Version number displays correctly in footer and updates when package.json changes
2. App name shows as "inch" in lowercase bold
3. Export downloads a valid JSON file with all routine data
4. Import successfully restores data from an exported file
5. Import handles invalid files gracefully with clear error messages
6. All styling matches existing design language
7. Run `npm run build` to ensure no TypeScript errors
</verification>

<success_criteria>
- Version number visible in home screen footer, styled subtly in slate
- "inch" displayed in lowercase bold where app name appears
- Export produces a downloadable JSON backup file
- Import restores routines from a backup file with confirmation
- All features work on both desktop and mobile PWA
- Documentation updated (CLAUDE.md, CHANGELOG.md, package.json version)
</success_criteria>
</content>
</invoke>