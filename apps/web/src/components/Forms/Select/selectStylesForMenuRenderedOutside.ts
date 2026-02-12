import type { StylesConfig } from 'react-select'
import { getColor, getFont } from 'src/helpers/theme'

/**
 * Styles for the Select dropdown when the list is rendered outside the select box.
 *
 * Sometimes the dropdown list is drawn in a different part of the page (for example
 * when you set menuPortalTarget to document.body). When that happens, the normal
 * CSS from our Select component does not apply to the dropdown, so we pass these
 * styles so it still looks the same (rounded corners, same colours).
 * Use when the Select is inside a table, modal, or a scrollable area where the
 * dropdown would otherwise be cut off.
 */
function getSelectStylesForMenuRenderedOutside(): StylesConfig<
  unknown,
  boolean,
  import('react-select').GroupBase<unknown>
> {
  return {
    control: (base) => ({
      ...base,
      minHeight: 34,
      borderRadius: 20,
      padding: '0 9px',
      fontSize: 13,
      fontFamily: getFont('roboto'),
      color: getColor('purple.800'),
      background: getColor('indigo.100'),
      border: `1px solid ${getColor('slate.300')}`,
      boxShadow: 'none',
      cursor: 'pointer',
    }),
    menu: (base) => ({
      ...base,
      borderRadius: '0 0 20px 20px',
      padding: 0,
      margin: 0,
      marginTop: -1,
      border: `1px solid ${getColor('purple.800')}`,
      borderTop: 'none',
      borderTopWidth: 0,
      boxShadow: 'none',
      fontFamily: getFont('roboto'),
      background: getColor('indigo.100'),
      overflow: 'hidden',
    }),
    menuPortal: (base) => ({
      ...base,
      fontFamily: getFont('roboto'),
    }),
    menuList: (base) => ({
      ...base,
      paddingTop: 0,
      paddingBottom: 0,
      fontSize: 13,
      maxHeight: 200,
      background: getColor('indigo.100'),
      borderRadius: '0 0 20px 20px',
    }),
    option: (base, state) => ({
      ...base,
      height: 34,
      padding: 0,
      color: getColor('blue.950'),
      fontFamily: getFont('roboto'),
      ...(state.isFocused || state.isSelected
        ? {
            backgroundColor: getColor('purple.800'),
            color: getColor('white'),
          }
        : {}),
    }),
    multiValue: (base) => ({
      ...base,
      fontFamily: getFont('roboto'),
      backgroundColor: getColor('indigo.100'),
      borderRadius: 20,
      border: `1px solid ${getColor('purple.800')}`,
      margin: 2,
    }),
    multiValueLabel: (base) => ({
      ...base,
      fontFamily: getFont('roboto'),
      color: getColor('purple.800'),
      fontSize: 14,
      padding: '2px 10px',
      borderRadius: 20,
    }),
    multiValueRemove: (base, state) => ({
      ...base,
      color: getColor('purple.800'),
      padding: '0 6px',
      borderRadius: '0 20px 20px 0',
      ...(state.isFocused
        ? {
            backgroundColor: getColor('red.500'),
            color: getColor('white'),
          }
        : {}),
    }),
    valueContainer: (base) => ({
      ...base,
      display: 'flex',
      flexWrap: 'nowrap',
      overflow: 'hidden',
    }),
    input: (base) => ({
      ...base,
      flexShrink: 1,
      minWidth: '2px',
    }),
  }
}

export { getSelectStylesForMenuRenderedOutside }
