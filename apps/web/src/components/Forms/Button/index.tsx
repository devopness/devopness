import React from 'react'

import { WrapperButtons, BaseButton, SmallWrapper } from './styled'
import CircleBubble from 'src/app/components/core/Loader/CircleBubble'
import iconLoader, { IconType } from 'src/helpers/iconLoader'

interface ButtonProps extends React.HTMLProps<HTMLButtonElement> {
  typeSize?: string
  buttonType?: string
  icon?: IconType
  loading?: boolean
  alignEnd?: boolean
  color?: string
  backgroundColor?: string
  borderColor?: string
  type?: any
  tabIndex?: number
  children: any
}

const handleLoadingAndIcons = (
  loading: boolean = false,
  iconName: IconType = '',
  color: string = 'white'
) => {
  if (loading) {
    return (
      <SmallWrapper>
        <CircleBubble
          color={color}
          size={2}
        />
      </SmallWrapper>
    )
  }

  return <SmallWrapper icon>{iconLoader(iconName, 13)}</SmallWrapper>
}

const Button = ({
  type,
  typeSize,
  buttonType,
  color,
  backgroundColor,
  borderColor,
  disabled,
  alignEnd,
  onClick,
  tabIndex,
  loading,
  icon,
  children,
}: ButtonProps) => (
  <WrapperButtons alignEnd={alignEnd}>
    <BaseButton
      typeSize={typeSize}
      buttonType={buttonType}
      custom={{
        color: color,
        backgroundColor: backgroundColor,
        borderColor: borderColor,
      }}
      disabled={disabled}
      type={type}
      onClick={(event) => {
        if (onClick) {
          onClick(event)
        }
      }}
      tabIndex={tabIndex}
      aria-label={`${children}`}
    >
      {(loading || icon) && handleLoadingAndIcons(loading, icon, color)}
      <span className="translate">{children}</span>
    </BaseButton>
  </WrapperButtons>
)

export default Button
