# Project Instructions — JMVV Technologies

## 1. Project Overview

JMVV Technologies is an enterprise-focused technology company providing software engineering, AI solutions, automation, and digital transformation services.

The website must communicate the credibility, technical expertise, professionalism, and delivery capabilities of an established global IT consulting and technology services company.

The objective is to build and maintain a premium, production-ready enterprise website.

All development decisions must prioritize:

- Professional enterprise presentation.
- Consistent design and user experience.
- Maintainable and reusable code.
- Performance and accessibility.
- Responsive behavior across all devices.
- Reliable functionality.

## 2. Design System & Visual Direction

- Always read and follow `DESIGN.md` before creating or modifying any UI component, page, layout, or stylesheet.
- Treat `DESIGN.md` as the single source of truth for the website's visual identity.
- Follow its color palette, typography, spacing, container widths, component styling, responsive rules, and interaction guidelines.
- Maintain a premium global enterprise consulting aesthetic.
- Prioritize generous whitespace, clear visual hierarchy, restrained color usage, crisp hairline dividers, and balanced layouts.
- Use consistent full-width background bands and properly aligned content containers.
- Maintain visual consistency across all pages and sections.
- Never introduce arbitrary colors, gradients, typography, spacing, shadows, or border radii.
- Never introduce generic SaaS styling, playful illustrations, excessive glassmorphism, neon colors, or unnecessary decorative elements.
- Avoid heavy drop shadows, rainbow gradients, excessive rounded cards, and inconsistent component styling.
- Ensure all text remains clearly readable against its background.
- Maintain appropriate contrast in both light and dark themes.
- Use existing visual references within the project when matching or extending a particular section.

## 3. Content Integrity

Preserve existing website content unless explicitly instructed to modify it.

The following must remain intact:

- All JMVV Technologies company copy and descriptions.
- Existing service names and service content (`01–06`).
- Methodology and process steps (`STEP 01–06`).
- Company metrics (`45+`, `99.9%`, `40%`).
- FAQ questions and answers.
- Testimonials and their associated content.
- Existing contact information and placeholders.
- Existing navigation labels and page content.

Additional rules:

- Do not invent company achievements, client names, certifications, partnerships, statistics, or testimonials.
- Do not remove important content simply to simplify a layout.
- Preserve existing content structure and data sources wherever possible.
- Keep contact placeholders (`[your@email.com]`, `[+XX XXXXX XXXXX]`) until actual details are provided.
- Only rewrite, shorten, expand, or replace copy when explicitly requested.
- Maintain professional, clear, enterprise-oriented language.

## 4. Code Architecture & Conventions

- Inspect the existing project structure before implementing changes.
- Follow the established Astro architecture and existing project conventions.
- Reuse existing layout containers, components, buttons, section wrappers, utilities, and design tokens.
- Prefer reusable components over duplicated markup.
- Keep components modular, maintainable, and appropriately scoped.
- Separate content data from presentation when the existing architecture supports it.
- Avoid unnecessary dependencies.
- Do not introduce additional libraries when existing project functionality can achieve the same result.
- Avoid unnecessary refactoring of unrelated files.
- Preserve existing integrations and functionality.
- Use semantic HTML and appropriate accessibility attributes.
- Maintain clean, readable, and consistent code.
- Avoid conflicting CSS declarations, duplicated styles, and unnecessary overrides.
- Remove obsolete styling only when it is confirmed to be unused and safe to remove.

## 5. Existing Functionality & Content Preservation

Before modifying any section:

1. Inspect its existing implementation.
2. Identify its component dependencies and content sources.
3. Understand its current behavior and styling.
4. Identify any duplicated, broken, or conflicting implementations.
5. Make the smallest appropriate architectural change.

Preserve existing functionality, including:

- Header and navigation.
- Mobile navigation drawer.
- Page routing and internal links.
- FAQ accordions.
- Contact forms.
- CTAs and buttons.
- Existing animations and transitions.
- Video integrations.
- Meeting scheduling integrations.
- Theme switching.
- Existing data-driven content rendering.

Do not replace working functionality with static mockups or decorative elements.

## 6. Responsive Design

Every implementation must work correctly across desktop, tablet, and mobile.

- Prevent horizontal overflow at every viewport width.
- Use responsive layouts and fluid sizing.
- Maintain proper content alignment.
- Ensure typography scales appropriately.
- Prevent text clipping and overlapping elements.
- Ensure images and videos scale without distortion.
- Adapt cards, grids, and interactive components to smaller screens.
- Maintain usable spacing and touch targets.
- Ensure navigation remains functional on mobile.
- Avoid fixed dimensions that cause responsive breakage.

Follow the breakpoints and responsive rules defined in `DESIGN.md`.

## 7. Animations & Interactions

- Use purposeful, smooth, and restrained animations.
- Follow the motion guidelines in `DESIGN.md`.
- Preserve existing working animations unless changes are explicitly requested.
- Ensure animations do not interfere with usability or readability.
- Provide appropriate hover, focus, active, and disabled states.
- Ensure interactive components support keyboard and touch interaction.
- Respect `prefers-reduced-motion`.
- Avoid unnecessary animation libraries and performance-heavy effects.
- Ensure carousel autoplay, navigation, and other interactive behaviors work reliably when implemented.

## 8. Accessibility & Performance

### Accessibility

- Use semantic HTML.
- Maintain a logical heading hierarchy.
- Provide descriptive labels for interactive elements.
- Ensure keyboard accessibility.
- Provide visible focus states.
- Maintain sufficient color contrast.
- Add appropriate alternative text to meaningful images.
- Ensure controls are usable on touch devices.
- Avoid relying exclusively on color to communicate information.

### Performance

- Avoid unnecessary JavaScript execution.
- Optimize images and media where appropriate.
- Prevent layout shifts.
- Avoid unnecessary dependencies.
- Preserve efficient Astro rendering patterns.
- Load resources appropriately.
- Ensure animations remain smooth.
- Avoid performance-heavy effects that provide little user value.

## 9. Modification & Scope Control

When asked to modify a particular section or component:

- Work exclusively within the requested scope unless additional changes are necessary to make the implementation function correctly.
- Do not redesign unrelated homepage sections or pages.
- Do not modify global styles unnecessarily.
- Do not duplicate existing sections or components.
- Do not remove existing content or functionality without authorization.
- Reuse existing components and content data wherever possible.
- Preserve the website's established visual identity.
- Fix the underlying implementation issue instead of hiding it with additional CSS overrides.
- Ensure changes do not introduce regressions elsewhere.

When a requested change conflicts with an existing implementation, inspect the underlying structure and resolve the conflict cleanly.

## 10. Verification & Quality Control

After implementing changes:

1. Review all modified files.
2. Check for broken imports and missing dependencies.
3. Verify component rendering and data binding.
4. Check for duplicated sections and unintended content.
5. Verify responsive behavior across desktop, tablet, and mobile.
6. Check text readability and color contrast.
7. Test all relevant interactions and navigation.
8. Check browser console errors where browser testing is available.
9. Run the project's available build and validation commands.
10. Fix errors introduced by the changes before considering the task complete.

Do not claim that something has been tested unless it has actually been tested.

Do not silently ignore build errors or existing issues that directly affect the requested implementation.

## 11. Development Workflow

For every development task, follow this workflow:

### Step 1 — Understand

- Read `CLAUDE.md` and `DESIGN.md`.
- Inspect the relevant files and existing implementation.
- Understand dependencies, content sources, and component relationships.

### Step 2 — Plan

- Identify the actual problem or requested change.
- Determine which files need modification.
- Reuse existing components and established patterns.
- Avoid unnecessary architectural changes.

### Step 3 — Implement

- Make focused, production-quality changes.
- Follow the design system.
- Preserve existing content and functionality.
- Ensure responsive and accessible implementation.

### Step 4 — Verify

- Review the resulting implementation.
- Test relevant interactions and layouts.
- Run available validation and build commands.
- Resolve any issues introduced by the implementation.

### Step 5 — Report

Provide a concise summary containing:

- What was changed.
- Which files were modified.
- Important implementation decisions.
- Any verification performed.
- Any remaining issues or limitations.

---

## Final Development Principle

Think and work like a senior enterprise software architect and UI engineer.

Do not merely make the website look different. Make it structurally sound, visually consistent, accessible, responsive, maintainable, and production-ready.

**Priority order:**

1. Functional correctness.
2. Content integrity.
3. Design system consistency.
4. Responsive behavior.
5. Accessibility.
6. Performance.
7. Visual refinement.

When in doubt, prioritize clean architecture, professional clarity, and long-term maintainability over unnecessary visual complexity.

