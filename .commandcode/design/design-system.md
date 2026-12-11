# Design system: Clinic Tokens

Extracted from `tokens.css`, `index.html` and `ui.js` after the R8 change. Every value here exists as a CSS custom property that the page actually consumes.

## Register

Product. A one-day desk tool used by clinic staff under time pressure. Trust comes from fast scanning and a clear next action, not decoration.

## Color system

Neutrals are tinted slightly green (hue ~150–160) to match the accent; the surface stays white so rows read as paper.

| Token | Hex | OKLCH | Role | Measured contrast |
| --- | --- | --- | --- | --- |
| `--surface` | `#ffffff` | `oklch(100% 0 90)` | Panels, table, inputs | — |
| `--page` | `#f5f7f4` | `oklch(97.4% 0.004 134.8)` | Page background | ink on page 15.07:1 |
| `--ink` | `#17231c` | `oklch(24.2% 0.022 158.7)` | Body text | on surface 16.23:1 |
| `--muted` | `#55665c` | `oklch(49.3% 0.026 159.5)` | Lede, headers, cancelled text | on surface 6.10:1 |
| `--line` | `#d6ded8` | `oklch(89.3% 0.012 153.7)` | Borders, row dividers | decorative, not text |
| `--accent` | `#1f6f4a` | `oklch(48.4% 0.097 158.9)` | Primary action, called row | accent-ink on accent 6.12:1 |
| `--accent-strong` | `#1a5d3e` | `oklch(42.8% 0.085 159.1)` | Primary hover | white on it 7.84:1 |
| `--accent-ink` | `#ffffff` | `oklch(100% 0 90)` | Text on accent | — |
| `--ok-bg` | `#e3f2e9` | `oklch(94.7% 0.020 159.7)` | Called row, success message | ink on ok-bg 14.03:1 |
| `--error-bg` | `#fbe4e1` | `oklch(93.7% 0.026 26.5)` | Refusal message | — |
| `--error-ink` | `#8a2b1f` | `oklch(43.2% 0.131 30.4)` | Danger text, refused message | on error-bg 7.07:1 |
| `--focus` | `#1f6f4a` | `oklch(48.4% 0.097 158.9)` | Focus ring | on surface 6.12:1 |

Light only. No dark mode in this version; the clinic runs during the day and the page has no theme switch.

## Typography

- **Family:** `--font-body` = `system-ui, -apple-system, "Segoe UI", Arial, sans-serif`. System UI is deliberate for a product screen that must render instantly with no download.
- **Scale:** `--text-h1` 1.75rem (page title), `--text-h2` 1.125rem (section), `--text-base` 1rem (body and inputs), `--text-small` 0.875rem (table headers).
- **Line height:** `--leading` 1.5 for body; the h1 uses 1.2 for a tight title block.
- **Measure:** the page is capped at 760px, which holds body copy inside the 60–76ch band.
- **Not yet tokenized:** the h1 line-height (1.2), the 600 label weight, the 700 token-number weight.

## Spacing

Base unit 4px, named steps only:

| Token | Value | Use |
| --- | --- | --- |
| `--space-1` | 4px | Label to input |
| `--space-2` | 8px | Cell padding, control gaps |
| `--space-3` | 16px | Panel padding, page gutters |
| `--space-4` | 24px | Page top, section break |
| `--space-5` | 36px | Page bottom |

## Shape and target

- `--radius` 6px on panels, inputs, buttons and the table wrapper. One radius per role, not a global pill.
- `--target` 44px minimum height on inputs and buttons.
- **Not yet tokenized:** border width 1px, focus ring `2px` with `2px` offset.

## Components

- **Panel:** white surface, 1px `--line` border, 6px radius, 16px padding. No shadow.
- **Table:** inside a `.table-wrap` that scrolls horizontally at narrow widths. Status is always written as a word, never color alone; a called row also tints to `--ok-bg` and a cancelled row's text drops to `--muted`.
- **Message:** `role="status"`, minimum 44px tall, `--ok-bg` for success and `--error-bg` with `--error-ink` for refusals.
- **Empty state:** a single row spanning the table, telling the desk what to do next.

## Button system

| Variant | Class | Spec |
| --- | --- | --- |
| Primary | `.primary` | `--accent` fill, `--accent-ink` text, hover `--accent-strong` |
| Secondary | (default) | `--surface` fill, `--line` border, `--ink` text, hover border `--muted` |
| Danger | `.danger` | Secondary shape; hover turns text and border `--error-ink` |

Deletion is a row action on a cancelled token only. Waiting rows show Cancel, called rows show no action.

## Motion

No animation in this version. There is nothing to reduce, so `prefers-reduced-motion` needs no override; adding motion later means adding the guard with it.

## Anti-references

No gradients, no glass or blur, no card grids, no pill radii, no drop shadows, no icon decoration, no emoji, no uppercase eyebrow labels, no exclamation points. If it could be swapped into another app unchanged, it is too generic.
