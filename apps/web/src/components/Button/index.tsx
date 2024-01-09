import type { ButtonHTMLAttributes } from 'react'
import React from 'react'

import { BaseButton, ContentLoading, ContentIcon, Label } from './styled'
import CircleBubble from 'src/app/components/core/Loader/CircleBubble'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { typedMemo } from 'src/utils/type-guards'

enum ButtonType {
  Borderless = 'borderless',
  OutlinedSecondary = 'outlinedSecondary',
  OutlinedAuxiliary = 'outlinedAuxiliary',
  Primary = 'Default',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * By default the button component is 34px high, the "typeSize" property contains
   * the "medium" variation that changes to 27px
   * */
  typeSize?: string
  /**
   * Icon name */
  icon?: IconType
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
  /**
   * The button component has a 10px margin on its sides, to remove activate the "noIconMargin" property
   * */
  noIconMargin?: boolean
  /**
   * The button component has a 15px padding on its sides, to remove activate the "noPadding" property
   * */
  noPadding?: boolean
  /**
   * It should be true if the button is wrapped in a tooltip
   * */
  noPointerEvents?: boolean
}

const getTextColor = (buttonType?: string) => {
  switch (buttonType) {
    case 'borderless':
    case 'outlinedSecondary':
    case 'outlinedAuxiliary':
      return getColor('tailwind.purple.500')
    default:
      return getColor('tailwind.white')
  }
}

function Button({
  type,
  typeSize,
  buttonType,
  color,
  backgroundColor,
  borderColor,
  disabled,
  onClick,
  tabIndex,
  loading,
  icon,
  children,
  revertOrientation = false,
  noMargin,
  noIconMargin,
  noPointerEvents,
  ...props
}: ButtonProps) {
  const handleLoadingAndIcons = ({
    noIconMargin = false,
    revertOrientation = false,
  }) => {
    if (loading) {
      return (
        <ContentLoading
          data-testid="loading"
          revertOrientation={revertOrientation}
        >
          <CircleBubble
            color={getTextColor(buttonType)}
            size={2}
          />
        </ContentLoading>
      )
    }

    if (icon) {
      return (
        <ContentIcon
          data-testid="icon"
          icon={icon}
          revertOrientation={revertOrientation}
          noIconMargin={noIconMargin}
        >
          {iconLoader(icon, 16)}
        </ContentIcon>
      )
    }
  }

  return (
    <BaseButton
      data-testid="button"
      typeSize={typeSize}
      buttonType={buttonType}
      revertOrientation={revertOrientation}
      noPointerEvents={noPointerEvents}
      custom={{
        color: color,
        backgroundColor: backgroundColor,
        borderColor: borderColor,
      }}
      noMargin={noMargin}
      disabled={disabled}
      type={type}
      onClick={(event) => {
        if (onClick) {
          onClick(event)
        }
      }}
      tabIndex={tabIndex}
      {...props}
    >
      {(loading || icon) &&
        handleLoadingAndIcons({ noIconMargin, revertOrientation })}
      {children && <Label className="translate">{children}</Label>}
    </BaseButton>
  )
}

export type { ButtonProps }
export { ButtonType }
export default typedMemo(Button)
