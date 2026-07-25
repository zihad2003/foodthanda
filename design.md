# foodThanda Customer Storefront - Design & System Foundations

## Mission
Deliver implementation-ready design system guidance for **foodThanda**—the premiere 100% temperature-controlled cold-chain food & grocery delivery platform operating in Bangladesh. Optimized for consistency, WCAG 2.2 AA accessibility, fast delivery, and high visual impact.

## Brand & Theme Identity ("Chilled & Fresh")
The visual identity completely eliminates warm/pink tones and adopts an icy, cool, frost-driven palette:
- **Brand Primary (Frost Ocean Blue)**: `#0083B0`
- **Brand Secondary (Glacier Aqua)**: `#00B4DB`
- **Brand Highlight (Electric Cyan)**: `#00E5FF`
- **Text Primary (Deep Slate)**: `#1A232A` (WCAG AA compliant 12:1 ratio)
- **Text Secondary**: `#007B99`
- **Text Inverse/Muted**: `#5A6B7C`
- **Surface Base**: `#FFFFFF`
- **Surface Raised (Card BG)**: `#F0F6F9` (Ice Cool Tint)
- **Surface Muted (Borders)**: `#E1EBF0`
- **Dark Surface (Night Freeze)**: `#0D151C`
- **Error / Warning**: `#D32F2F`

## Style Foundations
- **Primary Font**: Open Sans, Arial, sans-serif
- **Typography Scale**:
  - `font.xs`: 14px (lh: 20px)
  - `font.sm`: 16px (lh: 25.6px, weight: 300)
  - `font.md`: 18px (lh: 28px, weight: 600)
  - `font.lg`: 32px (lh: 40px, weight: 700)
- **Spacing Scale**: `4px`, `8px`, `12px`, `15px`, `16px`, `24px`, `36px`, `44px`
- **Corner Radius**: `xs: 4px`, `sm: 8px`, `md: 9999px (Pill)`
- **Shadow Tokens**:
  - `shadow.cold`: `0 4px 20px -2px rgba(0, 180, 219, 0.15)`
  - `shadow.raised`: `0 10px 30px -5px rgba(0, 131, 176, 0.2)`
- **Motion Tokens**: `100ms instant`, `150ms ease fast`, `200ms normal`
- **Touch Targets**: Minimum `44px x 44px` for all interactive elements.

## Mandatory 7 Component States
Every interactive element (Buttons, Input Fields, Category Chips, Quantity Adjusters, Cards) MUST implement all 7 states:
1. **Default**: Standard neutral/brand resting state.
2. **Hover**: Smooth color transition using 150ms ease.
3. **Focus-Visible**: Mandatory high-contrast outline (`0 0 0 3px rgba(0, 229, 255, 0.6)`) for keyboard navigation.
4. **Active / Pressed**: Scale down slightly (`scale-95`) or color shift for tactile feedback.
5. **Disabled**: `opacity: 0.5`, `cursor: not-allowed`, `pointer-events: none`.
6. **Loading**: Interaction disabled, displaying animated icy spinner (`Loader2`).
7. **Error**: Border changes to `#D32F2F` with inline error messages/tooltips.

## Accessibility Requirements (WCAG 2.2 AA)
- Contrast ratio minimum 4.5:1 for normal text, 3:1 for large headers (Text Primary `#1A232A` provides 12:1 ratio).
- Keyboard-first interaction via `Tab`, `Shift+Tab`, triggered via `Enter` or `Space`.
- Focus outlines must NEVER be hidden (`outline: none` without `focus-visible` replacement is prohibited).
- Screen-reader dynamic updates using `aria-live="polite"` for cart changes.

## Quality Gates
- Every non-negotiable rule must use "must".
- Interactive components must document keyboard, pointer, and touch behavior.
- Currency display must strictly use Bangladeshi Taka `৳` (BDT).
