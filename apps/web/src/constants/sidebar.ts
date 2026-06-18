/**
 * Layout constants and width helpers for the organization sidebar.
 * Keeps collapse snap, resize bounds, brand wordmark threshold, and collapsed
 * icon alignment in one place so AppSidebar, PrivatePage grid, and
 * SidebarBrandToggle do not drift apart.
 */
export const SIDEBAR_WIDTH_COLLAPSED_PX = 64
export const SIDEBAR_WIDTH_DEFAULT_PX = 240
/** @deprecated Use SIDEBAR_WIDTH_DEFAULT_PX */
export const SIDEBAR_WIDTH_EXPANDED_PX = SIDEBAR_WIDTH_DEFAULT_PX
export const SIDEBAR_WIDTH_MIN_EXPANDED_PX = 200
export const SIDEBAR_WIDTH_MAX_PX = 360
/** Width at or below this uses collapsed UI and snaps to narrow on release. */
export const SIDEBAR_COLLAPSE_SNAP_THRESHOLD_PX = 120
/** Minimum width to show the full wordmark in the brand slot (symbol below this). */
export const SIDEBAR_BRAND_WORDMARK_MIN_WIDTH_PX = SIDEBAR_WIDTH_MIN_EXPANDED_PX
/** Top-bar brand column when the org sidebar is hidden (e.g. /profile/*). */
export const SIDEBAR_BRAND_ONLY_WIDTH_PX = SIDEBAR_BRAND_WORDMARK_MIN_WIDTH_PX

const SIDEBAR_COLLAPSED_SIDE_PADDING_PX = 8
const SIDEBAR_ITEM_PADDING_PX = 8
const SIDEBAR_ICON_SIZE_PX = 18

export { SIDEBAR_COLLAPSED_SIDE_PADDING_PX }

/** Left offset where collapsed sidebar icons sit (centered in the narrow column). */
export const SIDEBAR_COLLAPSED_ICON_INSET_PX =
  SIDEBAR_COLLAPSED_SIDE_PADDING_PX +
  (SIDEBAR_WIDTH_COLLAPSED_PX -
    SIDEBAR_COLLAPSED_SIDE_PADDING_PX * 2 -
    (SIDEBAR_ITEM_PADDING_PX * 2 + SIDEBAR_ICON_SIZE_PX)) /
    2 +
  SIDEBAR_ITEM_PADDING_PX

/** Left padding for collapsed nav/switcher rows inside a side-padded section. */
export const SIDEBAR_COLLAPSED_ITEM_PADDING_LEFT_PX =
  SIDEBAR_COLLAPSED_ICON_INSET_PX - SIDEBAR_COLLAPSED_SIDE_PADDING_PX

export function sidebarWidthCSSValue(widthPx: number): string {
  return `${widthPx}px`
}

export function isSidebarCollapsed(widthPx: number): boolean {
  return widthPx <= SIDEBAR_COLLAPSE_SNAP_THRESHOLD_PX
}

export function shouldShowSidebarBrandWordmark(widthPx: number): boolean {
  return widthPx >= SIDEBAR_BRAND_WORDMARK_MIN_WIDTH_PX
}

export function clampSidebarWidth(widthPx: number): number {
  return Math.min(
    SIDEBAR_WIDTH_MAX_PX,
    Math.max(SIDEBAR_WIDTH_COLLAPSED_PX, Math.round(widthPx))
  )
}

export function snapSidebarWidth(widthPx: number): number {
  if (widthPx <= SIDEBAR_COLLAPSE_SNAP_THRESHOLD_PX) {
    return SIDEBAR_WIDTH_COLLAPSED_PX
  }

  return Math.min(
    SIDEBAR_WIDTH_MAX_PX,
    Math.max(SIDEBAR_WIDTH_MIN_EXPANDED_PX, Math.round(widthPx))
  )
}

/** @deprecated Use sidebarWidthCSSValue with a numeric width */
export function sidebarWidthPx(collapsed: boolean): string {
  return sidebarWidthCSSValue(
    collapsed ? SIDEBAR_WIDTH_COLLAPSED_PX : SIDEBAR_WIDTH_DEFAULT_PX
  )
}
