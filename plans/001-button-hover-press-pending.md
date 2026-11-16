# 001 — Add hover, press and pending (loading) feedback to Button

- **Status**: DONE
- **Commit**: 8dae80a
- **Severity**: MEDIUM
- **Category**: Physicality & origin (press feedback), Missed opportunities (pending state)
- **Estimated scope**: 5 files — `src/styles/globals.css`, `src/components/button/styles.ts`, new `src/components/button/spinner.tsx`, both implementation files, plus one assertion in the contract test. ~60 lines.

## Problem

Button is the most frequently pressed control in the system, and it gives almost no physical feedback.

1. **Press**: nothing happens on `:active`. A press only shows as the hover color that was already there.
2. **Hover**: the color change itself is fine, but it still applies while the button is pending (ui-sdk), so a busy button reacts like an idle one.
3. **Pending (loading)**: the only signal is `opacity-70` + `cursor-wait`. Touch and keyboard users see a dimmed button with no sign of activity. The two implementations also disagree: Base UI sets `data-disabled` while pending (it passes `disabled={disabled || pending}`), so it renders at `opacity-50`, while ui-sdk renders at `opacity-70`.

```ts
// src/components/button/styles.ts:3-6 — current
const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap transition-colors select-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus " +
  "data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pending:cursor-wait data-pending:opacity-70"

// src/components/button/styles.ts:8-14 — current (one line per variant)
  default: "bg-primary text-on-primary hover:not-data-disabled:bg-primary-hover",
  secondary: "bg-secondary text-on-secondary hover:not-data-disabled:bg-secondary-hover",
  outline: "border border-input bg-canvas text-default hover:not-data-disabled:bg-muted",
  ghost: "text-default hover:not-data-disabled:bg-muted",
  destructive: "bg-destructive text-on-destructive hover:not-data-disabled:bg-destructive-hover",
```

```tsx
// src/components/button/ui-sdk/button.tsx:6-8 — current
export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <UiSdkButton {...props} type={type} className={buttonClassName(variant, size, className)} />
}
```

```tsx
// src/components/button/base-ui/button.tsx:30-40 — current
    <BaseButton
      {...props}
      type={type}
      disabled={disabled || pending}
      focusableWhenDisabled={focusableWhenDisabled || pending}
      aria-busy={pending || undefined}
      data-pending={pending ? "" : undefined}
      onClick={handleClick}
      className={buttonClassName(variant, size, className)}
    />
```

`"isLoading"` in this codebase is the `data-pending` state. It is set on the button element by both implementations while the Promise returned from `onClick` runs. This plan styles `data-pending` only. It does NOT add an `isLoading` prop.

## Target

| State | Effect | Property | Duration / curve |
| --- | --- | --- | --- |
| Hover | Fill color change (unchanged), only when idle | `background-color` | 160ms `cubic-bezier(0.23, 1, 0.32, 1)` |
| Press | `scale: 0.97`, only when idle and motion is allowed | `scale` | 160ms `cubic-bezier(0.23, 1, 0.32, 1)` |
| Pending | Label fades to `opacity: 0` (keeps width and accessible name); a spinner fades and scales in from `0.9` to `1`, centered over the label | `opacity`, `scale` | 160ms `cubic-bezier(0.23, 1, 0.32, 1)`; entering waits 100ms; leaving starts immediately |
| Pending, reduced motion | Spinner still rotates, slowed to 6s per turn; no scale on press | — | — |

The 160ms / ease-out values are already the Tailwind defaults in this repo, so no `duration-*` / `ease-*` class is needed:

```css
/* src/styles/tokens.css — existing, do not edit */
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--transition-duration-press: 160ms;
--default-transition-duration: var(--transition-duration-press);
--default-transition-timing-function: var(--ease-out);
```

Why each choice:
- **No hover lift or scale.** Buttons are hit constantly in a crisp UI. Color is enough. Tailwind v4's `hover:` is already wrapped in `@media (hover: hover)`, so touch doesn't get sticky hover.
- **Press at 0.97** sits in the 0.95–0.98 range. Smaller values feel rubbery.
- **Enter delay of 100ms on the spinner only**: actions that settle in under ~100ms never flash a spinner. Leaving has no delay, so the label comes back immediately. CSS transitions use the delay of the state being entered, so put `delay-100` only on the pending selector.
- **Label uses `opacity-0`, never `invisible` / `visibility: hidden` / `display: none`.** Hidden text drops out of the accessible name. `opacity: 0` keeps the button named "Save" and keeps its width, so nothing shifts.
- **Spinner is an `aria-hidden` SVG, not `<progress>`.** It lives inside a `<button>`, whose children are presentational. ui-sdk already sets `aria-busy` and announces "Loading" after 1s.
- **Transitions, not keyframes**, for every state change. Pending can end mid-fade and must reverse from where it is. The spinner's rotation is the only keyframe animation.

## Repo conventions to follow

- Shared Tailwind classes live in `src/components/button/styles.ts`. Both implementations import from there. Each implementation only maps its library's API to the shared contract.
- State is styled from `data-*` attributes. The custom variants live in `src/styles/globals.css`:
  ```css
  @custom-variant data-pending (&[data-pending]);
  @custom-variant data-disabled (&[data-disabled]);
  ```
- Tailwind 4.3.5: `scale-97` emits the individual `scale` property, `in-data-pending:` matches descendants of a `[data-pending]` element, `motion-safe:` / `motion-reduce:` wrap `prefers-reduced-motion`, and `animate-spin` uses `@keyframes spin { to { transform: rotate(360deg) } }`. `scale` and `transform` are separate properties, so the spin keyframes and the scale transition can share one element.
- Comments are in English and explain why, not what.

## Steps

1. **`src/styles/globals.css`** — add one variant after the two existing `@custom-variant` lines:
   ```css
   /* Idle: neither disabled nor busy. Hover and press feedback only apply here. */
   @custom-variant interactive (&:not([data-disabled], [data-pending]));
   ```
   Don't name it `enabled`. Tailwind already has an `enabled:` variant for `:enabled`.

2. **`src/components/button/styles.ts`** — replace `base`, the five `variants` entries, and add two exports. Final file:
   ```ts
   import type { ButtonSize, ButtonVariant } from "./types"

   const base =
     "relative inline-flex items-center justify-center rounded-control font-medium whitespace-nowrap select-none " +
     "transition-[color,background-color,border-color,scale] motion-safe:active:interactive:scale-97 " +
     "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus " +
     // Base UI also sets data-disabled while pending; pending must look busy, not unavailable.
     "data-disabled:not-data-pending:cursor-not-allowed data-disabled:not-data-pending:opacity-50 data-pending:cursor-wait"

   const variants: Record<ButtonVariant, string> = {
     default: "bg-primary text-on-primary hover:interactive:bg-primary-hover",
     secondary: "bg-secondary text-on-secondary hover:interactive:bg-secondary-hover",
     outline: "border border-input bg-canvas text-default hover:interactive:bg-muted",
     ghost: "text-default hover:interactive:bg-muted",
     destructive: "bg-destructive text-on-destructive hover:interactive:bg-destructive-hover",
   }

   const sizes: Record<ButtonSize, string> = {
     sm: "h-8 px-3 text-sm",
     md: "h-10 px-4 text-sm",
     lg: "h-12 px-6 text-base",
   }

   // opacity, not visibility: hidden text would drop out of the accessible name and the width would collapse.
   export const buttonLabelClassName =
     "inline-flex items-center justify-center gap-2 transition-opacity in-data-pending:opacity-0"

   // Enter waits 100ms so quick actions never flash a spinner; leaving has no delay.
   export const buttonSpinnerClassName =
     "pointer-events-none absolute inset-0 m-auto size-4 scale-90 opacity-0 transition-[opacity,scale] " +
     "in-data-pending:scale-100 in-data-pending:opacity-100 in-data-pending:delay-100 " +
     "in-data-pending:animate-spin motion-reduce:[animation-duration:6s]"

   export function buttonClassName(variant: ButtonVariant = "default", size: ButtonSize = "md", className?: string) {
     return [base, variants[variant], sizes[size], className].filter(Boolean).join(" ")
   }
   ```
   `gap-2` moves from the button to the label span, because the button's direct children are now the label and the absolutely positioned spinner.

3. **Create `src/components/button/spinner.tsx`**:
   ```tsx
   import { buttonSpinnerClassName } from "./styles"

   export function ButtonSpinner() {
     return (
       <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={buttonSpinnerClassName}>
         <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
         <path d="M14.5 8A6.5 6.5 0 0 0 8 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
       </svg>
     )
   }
   ```
   It draws in `currentColor`, so it follows each variant's `text-on-*` color.

4. **`src/components/button/ui-sdk/button.tsx`** — wrap the children:
   ```tsx
   import { Button as UiSdkButton } from "@ui-sdk/react/button"
   import { ButtonSpinner } from "../spinner"
   import { buttonClassName, buttonLabelClassName } from "../styles"
   import type { ButtonProps } from "../types"

   export function Button({ variant, size, className, type = "button", children, ...props }: ButtonProps) {
     return (
       <UiSdkButton {...props} type={type} className={buttonClassName(variant, size, className)}>
         <span className={buttonLabelClassName}>{children}</span>
         <ButtonSpinner />
       </UiSdkButton>
     )
   }
   ```

5. **`src/components/button/base-ui/button.tsx`** — same wrapping. Destructure `children` from props, add the two imports (`ButtonSpinner` from `"../spinner"`, `buttonLabelClassName` from `"../styles"`), and render:
   ```tsx
       <BaseButton
         {...props}
         type={type}
         disabled={disabled || pending}
         focusableWhenDisabled={focusableWhenDisabled || pending}
         aria-busy={pending || undefined}
         data-pending={pending ? "" : undefined}
         onClick={handleClick}
         className={buttonClassName(variant, size, className)}
       >
         <span className={buttonLabelClassName}>{children}</span>
         <ButtonSpinner />
       </BaseButton>
   ```
   Leave the pending logic and the top comment unchanged.

6. **`src/components/button/button.contract.test.tsx`** — in the test `"a returned Promise makes it busy, keeps focus and ignores presses until it settles"`, add this assertion right after `await expect.element(button).toHaveAttribute("data-pending")`:
   ```ts
   await expect.element(button).toHaveAccessibleName("Save")
   ```
   This guards the one non-visual risk: the spinner or a hidden label leaking into, or dropping out of, the accessible name while pending.

## Boundaries

- Do NOT add an `isLoading` / `loading` prop or change `types.ts`. Pending stays driven by the Promise from `onClick`.
- Do NOT touch `src/styles/tokens.css`, `src/index.css`, `src/App.css` or `src/App.tsx`.
- Do NOT add hover transforms, shadows or lifts.
- Do NOT use `transition-all`, `@keyframes` for state changes, or `invisible` on the label.
- Do NOT add dependencies (no icon library — the SVG is inline).
- If any "current" excerpt above doesn't match the file (drift since 8dae80a), STOP and report instead of improvising.

## Verification

- **Mechanical**:
  - `npx tsc -b` → no errors.
  - `npm run lint` → no errors.
  - `npx vitest run` → all tests pass in both projects, including the new accessible-name assertion for both implementations.
  - In the running Storybook iframe (`http://localhost:6006/iframe.html?id=atoms-button--default`), `getComputedStyle(button).transitionProperty` reads `color, background-color, border-color, scale`, with duration `0.16s` and timing `cubic-bezier(0.23, 1, 0.32, 1)`.
- **Feel check** (Storybook, Atoms/Button):
  - **Comparison story:** both columns look and behave the same. The "Pending on click" button keeps its width; its label fades out and a spinner appears centered. Neither implementation dims to 50% while pending.
  - **Press and hold** any enabled button: it settles at 97% within ~160ms. On release it returns smoothly. Pressing repeatedly never jumps back to 100% before shrinking again.
  - **Disabled and Focusable disabled:** no scale and no hover color on press.
  - **Pending story:** click, then hover and press during the 1.5s wait. There's no hover color and no scale. When the action settles, the label returns immediately with no delay.
  - **DevTools Animations panel at 10%:** the spinner scales from 90% (never from 0) while fading in. Pending end reverses the fade from wherever it is.
  - **Quick action:** temporarily change the Pending story to `wait(50)`. No spinner should flash. Revert afterwards.
  - **Reduced motion** (Rendering panel → `prefers-reduced-motion: reduce`): no press scale; color changes and the label/spinner fade remain; the spinner turns slowly (6s per turn).
  - **Dark mode** (Rendering panel → `prefers-color-scheme: dark`): the spinner is visible on every variant, because it uses `currentColor`.
- **Done when**: all mechanical checks pass and every feel-check bullet holds for both implementations.
