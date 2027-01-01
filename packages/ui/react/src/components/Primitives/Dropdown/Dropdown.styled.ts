import { styled, css } from 'styled-components'

import type { DropdownOption } from './Dropdown'
import type { Color } from 'src/colors'
import { getColor } from 'src/colors'
import { getFont } from 'src/fonts'

type StyledProps = {
  /**
   * Dropdown props related to styling
   *
   * Adds a `$` prefix to the prop name to prevent it from being passed to the
   * underlying React node or rendered to the DOM element
   *
   * @see {@link https://styled-components.com/docs/api#transient-props | Styled Components - Transient props}
   */
  [
    Key in keyof Pick<
      DropdownOption,
      'activeBackgroundColor' | 'brokenSequence' | 'isActive' | 'color'
    > as `$${Key}`
  ]: DropdownOption[Key]
} & {
  disabled: DropdownOption['isDisabled']
}

const borderBottom = css`
  border-top: 1px solid ${getColor('slate.300')};
`

const setBackgroundActive = (color: Color | undefined) => css`
  background-color: ${color ? getColor(color) : ''};
`

const MenuContainer = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  background-color: ${getColor('white')};
`

const MenuHeader = styled.div`
  padding: 10px 15px 6px;
  font-family: ${getFont('roboto')};
  font-size: 12px;
  font-weight: 600;
  color: ${getColor('blue.800')};
`

const MenuOption = styled.div<
  Pick<
    StyledProps,
    '$activeBackgroundColor' | '$brokenSequence' | '$isActive' | 'disabled'
  > & { $hasExternalIcon?: boolean }
>`
  display: grid;
  grid-template-areas: ${({ $hasExternalIcon }) =>
    $hasExternalIcon ? `'badge text icon'` : `'badge text'`};
  grid-template-columns: ${({ $hasExternalIcon }) =>
    $hasExternalIcon ? 'auto 1fr auto' : 'auto auto'};
  grid-column-gap: 10px;
  justify-content: start;
  align-items: center;
  font-family: ${getFont('roboto')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  height: 42px;
  padding: 0 15px;
  opacity: ${({ disabled }) => (disabled ? 0.3 : 1)};
  ${(props) => props.$brokenSequence && borderBottom}
  ${(props) =>
    props.$isActive &&
    !props.disabled &&
    setBackgroundActive(props.$activeBackgroundColor)}
  &:hover,
  &:focus-within {
    border-radius: 0;
    background-color: ${getColor('purple.250')};
  }
`

const ExternalUrlIcon = styled.span`
  grid-area: icon;
  display: flex;
  align-items: center;
`

const Text = styled.span<Pick<StyledProps, '$color'>>`
  grid-area: text;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 500;
  font-size: 14px;
  color: ${({ $color }) => getColor($color ?? 'blue.800')};
`

const colorIcon = css`
  > svg {
    color: #fff;
    fill: #fff;
  }
`

type ContentBadgeProps = {
  /**
   * Content badge props related to styling
   *
   * Adds a `$` prefix to the prop name to prevent it from being passed to the
   * underlying React node or rendered to the DOM element
   *
   * @see {@link https://styled-components.com/docs/api#transient-props | Styled Components - Transient props}
   */
  [
    Key in keyof Pick<
      NonNullable<DropdownOption['badge']>,
      'backgroundColor'
    > as `$${Key}`
  ]: NonNullable<DropdownOption['badge']>[Key]
}

const ContentBadge = styled.span<Pick<ContentBadgeProps, '$backgroundColor'>>`
  grid-area: badge;

  display: flex;
  justify-content: center;
  align-items: center;
  width: 20px;
  height: 20px;
  background-color: ${({ $backgroundColor }) => $backgroundColor};
  border-radius: 5px;
  text-transform: uppercase;
  font-family: ${getFont('roboto')};
  font-weight: bold;
  font-size: 14px;
  color: ${getColor('blue.800')};

  ${({ $backgroundColor }) => !!$backgroundColor && colorIcon}
`

const ClickableContainer = styled.div`
  cursor: pointer;
  display: flex;
  height: 100%;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: auto 230px auto;
`

const Wrapper = styled.div`
  grid-column: 2 / 3;
`

export {
  MenuContainer,
  MenuHeader,
  MenuOption,
  Text,
  ContentBadge,
  ClickableContainer,
  ExternalUrlIcon,
  Grid,
  Wrapper,
}
