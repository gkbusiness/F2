# BusinessOS Global Design and Motion System

## 1. Design direction
Create an original BusinessOS identity using the clarity and craft principles associated with Apple, Stripe, Linear, Vercel, and Notion without copying protected layouts, assets, logos, or trademarks.

- Light theme first; optional dark theme.
- White and soft-neutral surfaces with restrained blue/violet accents.
- Strong typography hierarchy and readable information density.
- Consistent spacing and alignment.
- Subtle borders; restrained shadows and radii.
- No random gradients, excessive glass effects, unnecessary 3D, or decorative clutter.
- Design for real workflows, not screenshots.

## 2. Absolute navigation constraint
**No sidebar in any form.** This prohibits desktop sidebars, mobile drawer sidebars, hidden sidebars, and collapsible sidebars.

Desktop:
- Horizontal top-level navigation.
- Contextual tabs and dropdowns.
- Breadcrumbs where useful.
- Command/search access where appropriate.
- Content-focused layouts.

Mobile:
- Compact responsive top navigation.
- Adaptive bottom navigation for primary destinations when useful.
- Contextual tabs and touch-friendly controls.
- Full-screen or anchored dialogs where they improve usability; do not disguise a drawer sidebar as a menu.

## 3. Initial token proposal
Tokens are starting values and must be validated in implemented screens.

### Color roles
- `--color-bg`: page background.
- `--color-surface`: primary content surface.
- `--color-surface-muted`: secondary surface.
- `--color-text`: primary text.
- `--color-text-muted`: supporting text.
- `--color-border`: subtle boundaries.
- `--color-primary`: restrained blue action color.
- `--color-accent`: restrained violet accent.
- `--color-success`, `--color-warning`, `--color-danger`, `--color-info`: semantic states.

Use semantic tokens rather than hardcoding colors per component. Confirm contrast against WCAG 2.2 AA targets before release.

### Spacing scale
Use a consistent 4px base rhythm: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px. Avoid arbitrary one-off spacing unless a documented layout need exists.

### Typography
Use a readable system font stack initially to avoid unnecessary font downloads. Define roles for display, page title, section title, body, label, caption, and tabular numbers. Support Hindi glyph coverage and verify chosen fonts on Android and desktop.

### Layout
Use a responsive content container with fluid gutters. Avoid fixed widths that cause mobile overflow. Tables may scroll within their own region when necessary; the whole page must not overflow horizontally.

### Components
Buttons; links; text inputs; selects; checkboxes; radio groups; date inputs; tables; cards; tabs; breadcrumbs; dropdowns; dialogs; toasts; badges; tooltips; skeletons; empty states; error states; pagination; file pickers; charts only when backed by real data.

Every component needs default, hover, focus-visible, active, disabled, loading, success, and error behavior where applicable.

## 4. Responsive behavior
Define and test breakpoints based on content needs rather than device labels. Test narrow Android widths, iPhone-sized widths, tablet, laptop, and wide desktop. Navigation must adapt without creating any sidebar. Touch targets should be comfortably usable and focus indicators remain visible.

## 5. Motion architecture
Centralize motion in shared tokens and reusable interaction patterns. Do not scatter arbitrary animation durations across components.

Suggested tokens:
- `--motion-fast`: 120ms.
- `--motion-standard`: 180ms.
- `--motion-emphasis`: 240ms.
- `--ease-standard`: cubic-bezier(0.2, 0, 0, 1).
- `--ease-enter`: cubic-bezier(0, 0, 0.2, 1).
- `--ease-exit`: cubic-bezier(0.4, 0, 1, 1).

These are initial proposals; validate with real interaction testing.

### Motion patterns
- Button press/hover feedback: immediate, subtle.
- Dropdown/dialog: opacity and small transform; no large travel.
- Tabs: restrained indicator transition.
- Page changes: short, optional transition; never delay access to content.
- Scroll reveals: selective and progressive enhancement only; content remains visible if scripting/motion is unavailable.
- Data updates: subtle value/status transitions; no misleading count-up animation for unverified metrics.
- Loading: skeletons for known layout; clear progress for long tasks.
- Mobile: respect touch response and avoid hover-dependent behavior.

### Reduced motion
Honor `prefers-reduced-motion: reduce`. Disable non-essential transforms, parallax, stagger, and scroll reveals. Keep state changes understandable without animation. Never rely on motion alone to communicate status.

## 6. Accessibility
Semantic HTML; logical heading order; keyboard operation; visible focus; labels and descriptions; error association; sufficient contrast; screen-reader announcements for asynchronous updates; reduced-motion support; zoom/reflow; accessible tables; non-color status cues. Run automated checks plus keyboard and screen-reader review.

## 7. Quality gate
A page is not approved because it looks polished in one screenshot. Review:
- Hierarchy and task clarity.
- Mobile and desktop layouts.
- Empty/loading/error/success states.
- Keyboard and screen-reader behavior.
- Focus and contrast.
- Reduced-motion behavior.
- Performance and layout stability.
- No sidebar at any route or viewport.
- No fake data presented as real business data.
