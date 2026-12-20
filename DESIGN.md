# JMVV Technologies — Design System (`DESIGN.md`)

## 1. Visual Direction
- Enterprise consulting aesthetic modeled on Capgemini India: generous whitespace, calm hierarchy, restrained color usage, and crisp hairline dividers.
- Avoid heavy drop shadows, neon/rainbow gradients, cluttered nested boxes, and inconsistent card heights.

## 2. Layout & Container System
- **Max content width:** `1280px` (allow `1440px` for wide hero/header bars)
- **Horizontal outer padding:**
  - Mobile (`< 640px`): `20px–24px`
  - Tablet (`640px–1023px`): `32px–40px`
  - Desktop (`>= 1024px`): `48px–80px`
- **Vertical section padding (top & bottom):**
  - Mobile: `56px–64px`
  - Desktop: `80px–112px`
- **Band cadence:** Alternate full-bleed backgrounds (`#FFFFFF`, `#F4F6F9`, and deep slate/navy `#0B1220` for hero/feature contrast or footer). Zero margin between stacked bands.

## 3. Spacing Scale (8px Grid)
- Micro (label ↔ title, icon ↔ text): `8px`–`12px`
- Compact (intra-card paragraph gaps, bullet spacing): `16px`
- Default (grid/flex gaps between cards & columns): `24px`–`28px`
- Header-to-content gap (section eyebrow/heading ↔ cards/body): `36px`–`48px`
- Large split-column gap (hero text ↔ visual, feature splits): `48px`–`64px`

## 4. Card & Component Padding
- **Service cards (`01–06`) & step tiles (`STEP 01–06`):** `24px–32px` internal padding, `1px solid` hairline border (`#E2E8F0` on light, `rgba(255,255,255,0.12)` on dark). Equal-height columns with bottom CTAs (`Learn more →`) anchored at the bottom.
- **Buttons / CTAs:** `12px 24px` (primary) or `14px 28px` (hero); `12px–16px` gap between adjacent buttons.
- **Header:** Single-row sticky or clean static bar (`height: 72px–80px`), brand left, nav links center/right, single primary CTA far right.
- **Footer:** `64px–80px` top padding, `32px–48px` bottom padding, `32px–48px` column gap.

## 5. Typography Scale & Rhythm
- **Eyebrow / overline:** `12px–13px`, uppercase, tracked out (`0.08em`), medium/semibold.
- **Hero H1:** `clamp(2.25rem, 4.5vw, 3.75rem)`, line-height `1.08–1.15`, max-width `18–20ch`.
- **Section H2:** `clamp(1.75rem, 3vw, 2.5rem)`, line-height `1.15–1.2`.
- **Card H3:** `20px–22px`, line-height `1.3`.
- **Body copy:** `16px–17px`, line-height `1.6`, readable measure `60–70ch`.
- **KPI numbers (`45+`, `99.9%`, `40%`):** `clamp(2rem, 3.5vw, 3rem)`, tight tracking.

## 6. Breakpoints & Responsive Rules
- No horizontal overflow at any viewport width.
- Grids/flex rows collapse cleanly: 3 columns (desktop) → 2 columns (tablet) → 1 column (mobile).
- Navigation collapses cleanly to a mobile drawer/menu on smaller screens.