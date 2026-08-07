/**
 * Desktop-only action cell wrapper used by table-based resource summaries.
 *
 * Why this exists:
 * - `@devopness/ui-react` now exports a generic `ActionsContainer` for card
 *   layouts, but that component is full-width and left-aligned.
 * - The legacy table layouts in devopness-web-app expect the older
 *   right-aligned, compact action cell wrapper so row actions stay aligned
 *   with the rest of the table content.
 *
 * Way out:
 * - TODO: move the table action-cell layout into `@devopness/ui-react` as a
 *   separate primitive with explicit variants, instead of reusing the mobile
 *   card `ActionsContainer`.
 * - TODO: once the design-system package exposes a table-safe action wrapper
 *   (or a right-aligned variant), delete this local utility and import that
 *   shared primitive directly.
 */
export { ActionButtonWrapper, ActionsContainer } from './styled'
