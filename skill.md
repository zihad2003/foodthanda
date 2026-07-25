---
name: design-system-foodthanda-coldchain-delivery
description: Creates implementation-ready design-system guidance with tokens, 7 component states, cold-chain branding, and WCAG 2.2 AA accessibility standards for foodThanda storefront.
---

# foodThanda Cold-Chain Storefront - Design System & Component Rules

## Mission
Deliver implementation-ready design system guidance for **foodThanda**—the premiere cold-chain food & grocery delivery platform operating in Bangladesh.

## Brand Identity ("Chilled & Fresh")
- **Brand Primary (Frost Ocean Blue)**: `#0083B0`
- **Brand Secondary (Glacier Aqua)**: `#00B4DB`
- **Brand Highlight (Electric Cyan)**: `#00E5FF`
- **Text Primary**: `#1A232A` (Deep Slate / WCAG AA 12:1 ratio)
- **Text Secondary**: `#007B99`
- **Text Muted**: `#5A6B7C`
- **Surface Base**: `#FFFFFF`
- **Surface Raised**: `#F0F6F9` (Ice Cool Tint)
- **Surface Muted**: `#E1EBF0`
- **Dark Surface**: `#0D151C`

## Foundations
- **Typography Scale**: `xs: 14px`, `sm: 16px`, `md: 18px`, `lg: 32px` (Primary Font: Open Sans, Arial, sans-serif)
- **Spacing Scale**: `4px`, `8px`, `12px`, `15px`, `16px`, `24px`, `36px`, `44px`
- **Corner Radius**: `xs: 4px`, `sm: 8px`, `md: 9999px (Pill)`
- **Touch Target**: Minimum `44px x 44px` for mobile elements.

## Mandatory 7 Component States
1. **Default**: Resting neutral/brand state.
2. **Hover**: Smooth color transition (150ms ease).
3. **Focus-Visible**: High-contrast glow outline (`0 0 0 3px rgba(0, 229, 255, 0.6)`).
4. **Active/Pressed**: Tactile scale down (`scale-95`).
5. **Disabled**: `opacity: 0.5`, `cursor: not-allowed`, `pointer-events: none`.
6. **Loading**: Interactive lock + animated icy spinner (`Loader2`).
7. **Error**: `#D32F2F` highlight + clear validation feedback.

## Accessibility (WCAG 2.2 AA)
- Keyboard navigation via `Tab`, `Shift+Tab`, `Enter`, `Space`.
- Live announcements via `aria-live="polite"` for cart/search changes.
- High contrast compliant typography and clear target boundaries.
