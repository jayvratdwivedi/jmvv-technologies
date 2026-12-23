# JMVV Technologies — Design System

## 1. Visual Direction

- Design language: Premium global enterprise technology consultancy, inspired by Capgemini's enterprise-level presentation and visual restraint.
- Prioritize clarity, confidence, precision, generous whitespace, strong typography, and structured layouts.
- Use a sophisticated combination of white, cool light grey, deep navy, and restrained blue accents.
- Every section must feel like part of one cohesive corporate website.
- Avoid generic SaaS aesthetics, excessive rounded cards, playful illustrations, decorative blobs, neon colors, rainbow gradients, excessive glassmorphism, and unnecessary animations.
- Avoid oversized empty spaces that make sections feel unfinished.
- Use subtle borders, controlled surface contrast, and carefully considered visual depth.
- Design should communicate technical expertise, reliability, scalability, and enterprise credibility.
- Maintain a consistent visual identity across all pages, sections, and components.

## 2. Color System

Use a consistent corporate color palette throughout the website.

### Core Palette

| Token             | Color     | Usage                                          |
| ----------------- | --------- | ---------------------------------------------- |
| Primary           | `#0B1F3A` | Primary brand elements, headings, important UI |
| Primary Light     | `#2563A6` | Links, interactive elements, subtle accents    |
| Accent            | `#3B82C4` | Small highlights and active states             |
| Background        | `#FFFFFF` | Main section backgrounds                       |
| Surface           | `#F4F6F9` | Alternate section backgrounds                  |
| Surface Secondary | `#EAF0F6` | Subtle card and component surfaces             |
| Text Primary      | `#172B45` | Headings and primary content                   |
| Text Secondary    | `#526174` | Paragraphs and descriptions                    |
| Text Muted        | `#718096` | Supporting information                         |
| Border            | `#DCE3EB` | Dividers, card borders, outlines               |
| Dark Background   | `#0B1220` | Dark feature sections and footer               |
| Dark Text         | `#FFFFFF` | Text on dark surfaces                          |

### Color Application Rules

- Maintain consistent colors across all sections and components.
- Use dark navy for important headings instead of pure black.
- Use cool grey backgrounds to establish section separation.
- Blue should be an intentional accent, not a dominant decorative element.
- Never use low-contrast grey text on light backgrounds.
- Never use dark text on dark surfaces or white text on light surfaces without checking contrast.
- Maintain WCAG AA contrast wherever practical.
- Avoid introducing new colors without a clear design-system reason.
- Do not use gradients unless explicitly required by an existing approved design.
- Never arbitrarily change the established color palette when redesigning individual sections.
- Ensure all text, icons, buttons, and interactive elements have sufficient contrast against their backgrounds.
- Dark and light themes must use appropriate corresponding surface, text, border, and accent colors.

## 3. Layout & Container System

### Content Width

- Standard maximum content width: `1280px`.
- Allow up to `1440px` for wide hero sections, header bars, and full-width visual compositions where appropriate.
- Maintain consistent horizontal alignment across all homepage sections.
- Avoid unnecessarily narrow containers for enterprise content.

### Horizontal Outer Padding

- Mobile (`< 640px`): `20px–24px`
- Tablet (`640px–1023px`): `32px–40px`
- Desktop (`>= 1024px`): `48px–80px`

### Vertical Section Padding

- Mobile: `56px–64px`
- Tablet: `64px–80px`
- Desktop: `80px–112px`

### Background Bands

- Alternate full-width backgrounds using:
  - White: `#FFFFFF`
  - Light grey: `#F4F6F9`
  - Deep navy: `#0B1220`
- Section backgrounds must extend edge-to-edge across the viewport.
- Inner content must remain aligned with the standard content container.
- Zero unintended margins between stacked background bands.
- Use background transitions to create a natural visual rhythm.
- Avoid unnecessary gradients, overlapping background effects, and decorative separators.

## 4. Section Composition

- Every homepage section must have a clear visual purpose and consistent hierarchy.
- Use full-width background bands with an internally constrained content container.
- Standard content width: `1280px`.
- Section backgrounds must extend edge-to-edge across the viewport.
- Keep section transitions clean, without unintended gaps, overlapping backgrounds, or inconsistent margins.
- Use consistent section padding and heading alignment.
- Section headings should have a clear hierarchy:
  1. Optional eyebrow label.
  2. Main section heading.
  3. Supporting description where necessary.
  4. Main content.
- Centered headings should have controlled maximum widths.
- Left-aligned headings should align with the content grid.
- Avoid repeating the same heading or section content.
- Do not force every section into a card-based layout.
- Use open layouts, split layouts, grids, and full-width compositions where appropriate.
- Alternate white and light-grey backgrounds to create a natural visual rhythm.
- Maintain consistent spacing between section headings and their content.
- Avoid unnecessary decorative elements that compete with the primary content.
- Ensure sections feel complete and visually balanced without excessive empty space.

## 5. Spacing Scale

Follow an 8px-based spacing system wherever practical.

| Spacing           | Recommended Value | Usage                                     |
| ----------------- | ----------------- | ----------------------------------------- |
| Micro             | `8px–12px`        | Eyebrow-to-title, icon-to-text            |
| Compact           | `16px`            | Intra-card paragraph gaps, bullet spacing |
| Default           | `24px–28px`       | Card and column gaps                      |
| Header-to-content | `36px–48px`       | Section headings to content               |
| Large             | `48px–64px`       | Hero text-to-visual, feature splits       |

Additional rules:

- Maintain consistent spacing between similar components.
- Avoid arbitrary spacing values when an established spacing token is available.
- Use responsive spacing rather than fixed dimensions that cause overflow.
- Ensure vertical rhythm remains consistent throughout the website.

## 6. Card & Component System

### Standard Cards

- Use restrained rectangular surfaces with consistent internal padding.
- Internal padding: `24px–32px`.
- Border: `1px solid #DCE3EB` on light surfaces.
- Border: `1px solid rgba(255,255,255,0.12)` on dark surfaces.
- Use subtle corner radii, generally `8px–12px`.
- Avoid excessive shadows and unnecessary decorative elements.
- Maintain consistent typography, spacing, and alignment.
- Grid-based cards should have consistent heights where appropriate.
- Anchor card CTAs consistently at the bottom where applicable.
- Use subtle hover interactions rather than exaggerated transformations.

### Interactive Cards & Carousels

- Carousel cards are exempt from standard equal-height grid requirements.
- Use scale, perspective, and positional hierarchy to establish the active card.
- Active cards may be larger than neighboring cards.
- Transitions must be smooth and controlled.
- Ensure inactive cards remain visually readable.
- Navigation controls must be clearly visible and consistently styled.
- Never compromise content readability to achieve a visual effect.
- Avoid unnecessary card decorations, heavy shadows, and excessive rounded corners.
- Ensure carousel content remains properly aligned across screen sizes.

### Buttons & CTAs

- Primary button padding: `12px 24px`.
- Hero CTA padding: `14px 28px`.
- Adjacent button gap: `12px–16px`.
- Maintain consistent button heights, typography, and corner radii.
- Primary buttons should use established brand colors.
- Secondary buttons should have restrained borders and backgrounds.
- Hover and focus states must be visually clear.
- Avoid oversized, playful, or excessively rounded button designs.

### Header

- Single-row sticky or clean static navigation bar.
- Recommended height: `72px–80px`.
- Brand positioned on the left.
- Navigation links positioned centrally or towards the right.
- Single primary CTA positioned at the far right.
- Maintain clear alignment and sufficient spacing.
- Avoid unnecessary header decorations and visual clutter.

### Footer

- Top padding: `64px–80px`.
- Bottom padding: `32px–48px`.
- Column gap: `32px–48px`.
- Use a cohesive dark or light surface consistent with the website's overall design.
- Maintain clear hierarchy between company information, navigation, and contact details.

## 7. Typography Scale & Rhythm

Use a clean, modern, professional typography system.

### Eyebrow / Overline

- Font size: `12px–13px`.
- Uppercase styling.
- Letter spacing: `0.08em`.
- Font weight: `500–600`.

### Hero H1

- Font size: `clamp(2.25rem, 4.5vw, 3.75rem)`.
- Line height: `1.08–1.15`.
- Maximum width: `18–20ch`.
- Use strong, controlled typography.
- Avoid unnecessarily long heading lines.

### Section H2

- Font size: `clamp(1.75rem, 3vw, 2.5rem)`.
- Line height: `1.15–1.2`.
- Maintain consistent font weight and hierarchy.
- Use appropriate maximum widths for centered headings.

### Card H3

- Font size: `20px–22px`.
- Line height: `1.3`.

### Body Copy

- Font size: `16px–17px`.
- Line height: `1.6`.
- Readable measure: `60–70ch`.
- Use secondary text colors for supporting descriptions.
- Avoid overly small text and excessively long paragraphs.

### KPI Numbers

- Font size: `clamp(2rem, 3.5vw, 3rem)`.
- Use tight letter spacing.
- Maintain consistent styling across statistics and metrics.

### Typography Rules

- Use the project's established font family consistently.
- Maintain a clear distinction between headings, descriptions, labels, and supporting information.
- Avoid excessive font-weight variation.
- Do not use decorative fonts for enterprise content.
- Ensure text remains readable on every background.
- Avoid unnecessarily large headings that disrupt section proportions.

## 8. Motion & Interaction

- Use subtle, purposeful animations.
- Prefer smooth transitions between `200ms–400ms`.
- Use consistent easing curves.
- Avoid excessive movement, bouncing, or playful animation.
- Hover states should provide clear but restrained visual feedback.
- Interactive elements must have visible hover, focus, and active states.
- Carousels may use automatic rotation where appropriate.
- Automatic carousel transitions should not be distracting.
- Provide manual navigation controls whenever automatic rotation is enabled.
- Pause automatic rotation when users interact with the carousel or hover over it.
- Respect `prefers-reduced-motion`.
- Avoid layout shifts during animations.
- All interactions must remain usable on touch devices.
- Animations must enhance usability rather than interfere with content consumption.
- Avoid adding animations to every element simply for visual effect.

## 9. Breakpoints & Responsive Rules

### Breakpoints

- Mobile: `< 640px`.
- Tablet: `640px–1023px`.
- Desktop: `>= 1024px`.

### Responsive Layout

- No horizontal overflow at any viewport width.
- Desktop grids: typically 3 columns.
- Tablet grids: typically 2 columns.
- Mobile grids: typically 1 column.
- Navigation must collapse cleanly into a mobile drawer or menu.
- Maintain consistent section spacing across breakpoints.
- Images and media must scale without distortion.
- Text must wrap naturally without clipping.
- Buttons and interactive elements must remain accessible on touch devices.
- Avoid fixed widths that cause layout breakage.
- Ensure cards and carousel elements adapt to available screen space.
- Reduce unnecessary visual effects on smaller screens where appropriate.
- Test layouts at actual mobile, tablet, and desktop viewport sizes.

## 10. Accessibility & Usability

- Maintain WCAG AA contrast wherever practical.
- Use semantic HTML elements and appropriate heading hierarchy.
- Interactive controls must be keyboard accessible.
- Provide visible keyboard focus indicators.
- Use descriptive labels for buttons and interactive elements.
- Do not rely exclusively on color to communicate information.
- Provide appropriate alternative text for meaningful images.
- Ensure text remains readable without requiring hover interactions.
- Respect reduced-motion preferences.
- Avoid interactions that create accessibility barriers.

## 11. Design Consistency & Implementation

- Treat this document as the single source of truth for visual styling.
- Reuse existing design tokens, components, and established patterns.
- Do not introduce arbitrary colors, spacing values, typography scales, or border radii.
- Do not create duplicate components when existing components can be extended.
- Do not change the visual identity of unrelated sections when implementing a localized change.
- Preserve existing functionality unless explicitly instructed otherwise.
- Ensure light and dark themes maintain appropriate contrast and visual consistency.
- Test all modified sections across desktop, tablet, and mobile viewports.
- Prioritize production-ready layouts over experimental visual effects.
- When an existing section is provided as a visual reference, match its actual colors, typography, spacing, and surface treatment rather than interpreting the reference loosely.
- Inspect the existing project architecture before implementing changes.
- Follow existing Astro, component, CSS, and JavaScript conventions.
- Avoid unnecessary dependencies and duplicated styling.
- Do not introduce new design patterns without a clear reason.
- Keep code maintainable, reusable, and production-ready.
- Ensure all changes remain consistent with the overall JMVV Technologies brand identity.

---

## Final Design Principle

JMVV Technologies should look and feel like an established global enterprise technology and consulting company.

Every design decision should reinforce:

- **Credibility:** Professional, structured, and trustworthy presentation.
- **Clarity:** Clear communication without unnecessary visual complexity.
- **Consistency:** Unified typography, colors, spacing, and component behavior.
- **Precision:** Carefully aligned layouts and purposeful interactions.
- **Scalability:** A reusable design system that works consistently across pages and devices.

When choosing between visual decoration and professional clarity, always prioritize professional clarity.