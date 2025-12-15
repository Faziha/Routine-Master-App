# Design Guidelines: Daily Routine & Meal Tracker To-Do App

## Design Approach
**System-Based Design** inspired by modern productivity tools (Linear, Todoist, Notion)
- Clean, minimal interface that prioritizes functionality
- Clear information hierarchy for quick task scanning
- Organized layout that reduces cognitive load
- Mobile-first responsive design

## Layout System

### Spacing Scale
Use Tailwind spacing units: **2, 3, 4, 6, 8, 12, 16** for consistency
- Tight spacing (p-2, gap-2): Within component elements
- Standard spacing (p-4, gap-4): Between related items
- Generous spacing (p-6, p-8): Section separation
- Large spacing (p-12, p-16): Major layout divisions

### Container Structure
```
Main App Container: max-w-4xl mx-auto px-4
Task Cards: Full width with p-4 internal padding
Sidebar (if used): w-64 fixed or w-1/4 on desktop
Mobile: Full viewport width with px-4 padding
```

## Typography Hierarchy

**Primary Font**: Inter or DM Sans (Google Fonts)
**Accent Font**: Manrope or Space Grotesk for headings

- **App Title/Logo**: text-2xl font-bold
- **Section Headers**: text-xl font-semibold
- **Task Titles**: text-base font-medium
- **Meal Names**: text-base font-medium
- **Time Labels**: text-sm font-medium
- **Meta Info** (calories, notes): text-sm text-gray-600
- **Body Text**: text-base font-normal

## Component Library

### Navigation/Header
- Top header bar with app title and primary actions
- Quick add task button prominently placed
- Tab navigation for switching between: All Tasks, Meals, Routines
- Current date/day display with text-lg font-semibold

### Task Cards
**Structure**: Rounded cards with subtle shadow (shadow-sm), border, rounded-lg
- Checkbox: Large, custom-styled with smooth check animation
- Task content area with flex layout
- Time badge: Pill-shaped with text-xs, px-3 py-1, rounded-full
- Priority indicator: Vertical accent bar (left border with border-l-4)
- Action buttons: Edit and delete icons on hover/tap

### Meal Tracker Cards
Enhanced task cards with:
- Meal type indicator (Breakfast, Lunch, Dinner, Snack)
- Calorie count displayed prominently
- Scheduled time with clock icon
- Completion checkbox with meal-specific styling
- Macro breakdown (optional expansion)

### Routine Templates
- Grid layout for routine cards: grid-cols-1 md:grid-cols-2 gap-4
- Each routine shows: name, associated tasks count, frequency
- Quick activate button to add to today's schedule

### Forms & Inputs
**Add/Edit Task Form**:
- Clean modal overlay or slide-in panel
- Input fields: border, rounded-md, p-3, focus:ring treatment
- Time picker: Native input type="time" with custom styling
- Category selector: Segmented control or dropdown
- Save/Cancel buttons: Primary and secondary variants

**Input Specifications**:
- Text inputs: h-10, px-4, rounded-md, border
- Textareas: min-h-24, p-3, rounded-md, border
- Select dropdowns: Styled consistently with inputs
- Focus states: ring-2, ring-offset-2 for accessibility

### Time Display
- 12-hour format with AM/PM
- Small clock icon (from Heroicons) paired with time
- Overdue items: Visual differentiation with subtle alert styling

### Empty States
- Centered layout with illustration placeholder
- Encouraging text: "No tasks yet! Add your first task to get started"
- Primary CTA button to add first item
- Icon: Large (w-20 h-20) with muted treatment

### Status Indicators
- Completed tasks: Strikethrough text with reduced opacity
- Overdue: Subtle red accent (don't specify exact color, but reference semantic meaning)
- Upcoming: Default state
- In progress: Optional visual indicator

## Interaction Patterns

### Task Management
- Swipe gestures on mobile: Swipe right to complete, swipe left to delete
- Long press on mobile for quick actions menu
- Click/tap checkbox for instant completion toggle
- Smooth expand/collapse for task details

### Data Organization
- Default view: Tasks grouped by time (Morning, Afternoon, Evening)
- Alternative views: By category, by priority
- Filter options: All, Active, Completed
- Sort options: By time, by priority, by creation date

## Layout Patterns

### Desktop Layout (lg:)
```
Two-column layout:
- Left: Task list with scrollable content
- Right: Sidebar with stats, quick add, routines
OR
Single column centered (max-w-4xl) with all content stacked
```

### Mobile Layout (base)
```
Single column, full width:
- Fixed header at top
- Scrollable task list
- Bottom action bar with quick add button (sticky)
- Floating action button (FAB) for quick task creation
```

### Meal Schedule View
- Timeline visualization showing meals throughout the day
- Horizontal or vertical timeline with meal cards attached
- Current time indicator showing progress through day

## Key Features Layout

**Daily Overview**:
- Date selector/calendar picker at top
- Progress indicator: "5 of 8 tasks completed"
- Calorie goal vs consumed for the day
- Task completion percentage with visual progress bar

**Quick Stats Panel**:
- Total tasks today
- Meals logged
- Calories consumed/target
- Streak counter for daily completion

## Accessibility
- Clear focus indicators on all interactive elements
- Sufficient contrast ratios for text readability
- Icon buttons include aria-labels
- Keyboard navigation support
- Screen reader friendly labels

## Icons
**Library**: Heroicons (CDN)
- Check: CheckIcon
- Clock: ClockIcon  
- Calendar: CalendarIcon
- Utensils/Food: BeakerIcon or custom food icon
- Plus: PlusIcon
- Trash: TrashIcon
- Edit: PencilIcon

## Images
No hero images required. This is a utility application focused on functionality over visual storytelling.

**Optional Visual Elements**:
- Empty state illustrations (simple, minimal line art)
- Meal type icons (simple, consistent icon set)