# Task 3: Semantic HTML5 & Accessible Component Architecture

This is a static, front-end demonstration for the RabTech Task 3 brief.

## Pages
- `index.html` — dashboard overview, summary cards, activity table, and native modal dialog.
- `users.html` — user directory table and accessible add-user form.

## Accessibility features included
- Semantic landmarks: `header`, `nav`, `aside`, `main`, `section`, and `footer`.
- Skip link to main content.
- Navigation labels and `aria-current` page state.
- Keyboard-visible focus indicators.
- Native HTML table captions and scoped headers.
- Form labels, `fieldset`, `legend`, `required`, `minlength`, `type=email`, and help text.
- Native `<dialog>` modal.
- Status message using `role=status` and `aria-live=polite`.

## Run locally
Open `index.html` in a browser. Use the Overview and Users links to move between pages.

## Scope
This is a front-end static demo. It does not include a backend, database, authentication, or persistent form submission. The form validates in the browser and displays a demo confirmation.
