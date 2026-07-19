# Premium Responsive Renderers Implementation Plan

## Goal Description

Upgrade all custom block renderer components to a premium, professional design that works seamlessly in both dark and light modes. The renderers should be fully responsive, using the established design system (rounded containers, subtle borders, glass‑morphism floating toolbars, and consistent typography). This will ensure a cohesive, high‑end look across the content editor.

## User Review Required

> [!IMPORTANT]
> Review the proposed class changes and any new utilities. Approve to proceed with bulk updates.

## Open Questions

> [!WARNING]
>
> - Do you want any custom color overrides for specific blocks (e.g., accent colors for `CalloutRenderer`)?
> - Should we add any animation/micro‑interaction classes (e.g., `transition-all`, `hover:shadow-md`)?
> - Are there any blocks that need a different layout on mobile (e.g., `TwoColumnRenderer` should stack vertically)?

## Proposed Changes

### Design Tokens

- Ensure `bg-card`, `border-border/40`, `rounded-2xl`, `shadow-sm`, `hover:shadow-md`, and `transition-all` are applied to all root containers.
- Add `dark:` variants where needed (e.g., `bg-card` already adapts via CSS variables).

### Component Updates

#### CalloutRenderer

- Replace `my-6 flex gap-4 rounded-xl border p-4 not-prose ${style}` with
  `my-8 flex gap-4 rounded-2xl border p-6 not-prose ${style} bg-card shadow-sm transition-all duration-300 hover:shadow-md`

#### QuoteHighlightRenderer

- Update root `<figure>` to
  `my-10 flex flex-col items-center text-center rounded-2xl border border-border/40 bg-card p-8 shadow-sm not-prose transition-all duration-300 hover:shadow-md`

#### ProcessTimelineRenderer

- Change root `<div>` to
  `my-8 space-y-6 not-prose bg-card rounded-2xl border border-border/40 p-6 shadow-sm transition-all duration-300 hover:shadow-md`
- Ensure timeline steps use `bg-muted/10` for inner boxes and adapt to dark mode.

#### MetricGridRenderer

- Root container: `my-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4 not-prose bg-card rounded-2xl border border-border/40 p-6 shadow-sm transition-all duration-300 hover:shadow-md`
- Each metric card: `flex flex-col gap-2 rounded-xl border border-border/30 bg-muted/20 p-5 shadow-sm text-center transition-colors`

#### ImageCaptionRenderer

- Root `<figure>`: `my-8 flex flex-col max-w-4xl not-prose ${wrapperClass} bg-card rounded-2xl border border-border/40 p-6 shadow-sm transition-all duration-300 hover:shadow-md`

#### FeatureGridRenderer

- Root container: `my-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 not-prose bg-card rounded-2xl border border-border/40 p-6 shadow-sm transition-all duration-300 hover:shadow-md`
- Feature card: `flex flex-col gap-4 rounded-xl border border-border/50 bg-card p-6 shadow-sm`

#### ComparisonTableRenderer

- Outer `<div>`: `my-10 overflow-x-auto not-prose bg-card rounded-2xl border border-border/40 shadow-sm transition-all duration-300 hover:shadow-md`
- Table: `w-full min-w-[600px] border-collapse rounded-xl overflow-hidden shadow-sm border border-border text-left bg-background`
- Header/footer colors use `bg-muted/30` and `text-muted-foreground`.

#### TwoColumnRenderer

- Root container: `my-8 grid md:grid-cols-2 gap-8 md:gap-12 not-prose bg-card rounded-2xl border border-border/40 p-6 shadow-sm transition-all duration-300 hover:shadow-md`
- Each column: `space-y-4`

#### VideoEmbedRenderer

- Root `<div>`: `my-8 relative w-full pt-[56.25%] rounded-xl overflow-hidden shadow-lg border border-border/40 bg-black transition-all duration-300 hover:shadow-md`

#### CustomVideoRenderer

- Root `<div>`: `my-8 relative w-full rounded-xl overflow-hidden shadow-lg border border-border/40 bg-black transition-all duration-300 hover:shadow-md`

#### CustomAudioRenderer

- Root `<div>`: `my-8 w-full p-6 bg-card border border-border rounded-xl shadow-sm not-prose flex flex-col gap-4 transition-all duration-300 hover:shadow-md`

#### CustomFileRenderer

- Root `<div>`: `my-8 flex items-center justify-between p-4 bg-card border border-border rounded-xl shadow-sm not-prose transition-all duration-300 hover:shadow-md`

### Verification Plan

- Run `npm run dev` and manually inspect each block in the editor (both light and dark mode) for responsive behavior.
- Ensure tables stretch full width and stack correctly on small screens.
- Verify hover states and glass‑morphic toolbar appearance remain intact.

---

_Please review the plan and approve or provide any adjustments._
