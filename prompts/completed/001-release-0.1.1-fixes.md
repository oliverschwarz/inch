<objective>
Implement two improvements for Inch release 0.1.1:

1. **Fix hyperlink overflow in routine items** — Long URLs in checklist items currently break the container layout. Truncate the visible URL text while keeping the full hyperlink functional.

2. **Add drag-and-drop sorting for routine items** — In edit mode, allow users to reorder checklist items by dragging. Display a small grab handle icon on each item.

These changes improve usability and fix a visual bug before the next release.
</objective>

<context>
Inch is a lightweight PWA for managing recurring personal routines. The app follows a "calm, minimal" design philosophy with a desaturated color palette.

**Tech stack**: Vue 3 + TypeScript + Tailwind CSS + Pinia

**Key files to examine**:
- `./CLAUDE.md` — Project conventions, color palette, design philosophy
- `./src/components/` — Look for components that render routine items and item lists
- `./src/views/` — Find the edit view where items are managed

**Design constraints**:
- Use the existing color palette (misty, cream, slate, etc.)
- Keep interactions frictionless — no confirmation dialogs
- Maintain the calm, minimal aesthetic
</context>

<requirements>

## 1. Hyperlink Overflow Fix

- Long URLs in routine item text should be visually truncated (e.g., `https://example.com/very/long/path...`)
- The full URL must remain as the clickable link target
- Use CSS `text-overflow: ellipsis` or similar approach
- Ensure the truncation works responsively across screen sizes
- The item text itself should not be truncated — only the URL portion

## 2. Sortable List Items in Edit Mode

- Add a drag handle icon to each item in the routine edit view
- Use a grip/hamburger icon (≡ or ⠿) positioned on the left side of each item
- Handle should be styled subtly (slate color) and only appear in edit mode
- Implement drag-and-drop functionality to reorder items
- Update the routine's item order in the Pinia store when items are reordered
- Consider using a library like `vuedraggable` or native HTML5 drag-and-drop
- Ensure the drag interaction feels smooth and provides visual feedback (e.g., slight opacity change while dragging)

</requirements>

<implementation>

1. First, read CLAUDE.md to understand project conventions
2. Explore the components to find where routine items are rendered
3. Identify the edit view component
4. Fix the hyperlink overflow issue with appropriate CSS
5. Add the drag-and-drop sorting functionality
6. Test both changes work correctly
7. Update CLAUDE.md with any design decisions made

**For drag-and-drop**: If adding a new dependency, use `vuedraggable` (Vue 3 compatible) as it integrates well with Vue's reactivity. Install with `npm install vuedraggable@next`.

</implementation>

<output>
Modify existing files as needed. Expected changes:
- Component(s) rendering routine items — add URL truncation styles
- Edit view component — add drag handles and sorting functionality
- `./package.json` — add vuedraggable dependency if used
- `./CLAUDE.md` — document any design decisions in the Decision Log
</output>

<verification>
Before declaring complete, verify:
1. Create or edit a routine with an item containing a very long URL (50+ characters)
2. Confirm the URL displays truncated but the link still works when clicked
3. In edit mode, confirm drag handles are visible on each item
4. Drag an item to a new position and confirm the order persists
5. Run `npm run build` to ensure no TypeScript errors
6. Run `npm run lint` to check for linting issues
</verification>

<success_criteria>
- Long hyperlinks no longer break the item container layout
- URLs are visually truncated with ellipsis but remain fully clickable
- Drag handles appear on items in edit mode
- Items can be reordered via drag-and-drop
- New item order is saved to the store
- Build and lint pass without errors
- CLAUDE.md updated with relevant design decisions
</success_criteria>
