import React, { ButtonHTMLAttributes } from 'react'
import '@devopness/ui-components/dist/components/Button'

import CircleBubble from '../../app/components/core/Loader/CircleBubble'
import iconLoader from '../../helpers/iconLoader'
import { getColor } from '../../helpers/theme'
import { ContentLoading, ContentIcon } from './styled'

export enum ButtonType {
  Borderless = 'borderless',
  OutlinedSecondary = 'outlinedSecondary',
  OutlinedAuxiliary = 'outlinedAuxiliary',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * By default the button component is 34px high, the "typeSize" property contains
   * the "medium" variation that changes to 27px
   * */
  typeSize?: string
  /**
   * Icon name */
  icon?: string
  /**
   * Enable button loading animation */
  loading?: boolean
  /**
   * With the property "revertOrientation" it is possible to change the positioning of
   * the elements inside the button as "icon" or "loading"
   * */
  revertOrientation?: boolean
  /**
   * Predefined style variations for the button */
  buttonType?: ButtonType
  /** `Warning`: This property overrides the style defined by the `buttonType` property!
   *
   * Customize elements color
   * */
  color?: string
  /** `Warning`: This property overrides the style defined by the `buttonType` property!
   *
   * Customize background color
   * */
  backgroundColor?: string
  /** `Warning`: This property overrides the style defined by the `buttonType` property!
   *
   * Customize border color
   * */
  borderColor?: string
  /**
   * The button component has a 15px margin on its sides, to remove activate the "noMargin" property
   * */
  noMargin?: boolean
}

const getTextColor = (buttonType?: string) => {
  console.log('buttonType', buttonType)
  switch (buttonType) {
    case 'borderless':
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return getColor('primary')
    default:
      return getColor('white')
  }
}

const Button = ({
  typeSize,
  buttonType,
  icon,
  loading = false,
  revertOrientation,
  color,
  backgroundColor,
  borderColor,
  noMargin,
  disabled,
  onClick,
  title,
  children,
}: ButtonProps): JSX.Element => {
  const customizeStyle = {
    color,
    backgroundColor,
    borderColor,
  }

  const handleLoadingAndIcons = (revertOrientation: boolean = false) => {
    if (loading) {
      return (
        <ContentLoading revertOrientation={revertOrientation}>
          <CircleBubble color={getTextColor(buttonType)} size={2} />
        </ContentLoading>
      )
    }

    if (icon) {
      return (
        <ContentIcon icon={icon} revertOrientation={revertOrientation}>
          {iconLoader(icon, 13)}
        </ContentIcon>
      )
    }
  }

  return (
    <devopness-button
      size={typeSize}
      type={buttonType}
      {...(revertOrientation ? { revertOrientation: 'revertorientation' } : {})}
      {...(noMargin ? { noMargin: 'nomargin' } : {})}
      {...(disabled ? { disabled: 'disabled' } : {})}
      onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        if (onClick) {
          onClick(event)
        }
      }}
      title={title}
      {...customizeStyle}
    >
      {Boolean(loading || icon) && handleLoadingAndIcons(revertOrientation)}
      <span className="translate">{children}</span>
    </devopness-button>
  )
}

export default Button
