import React from 'react'

import CircleBubble from '../../../app/components/core/Loader/CircleBubble'
import iconLoader from '../../../helpers/iconLoader'

import { WrapperButtons, BaseButton, SmallWrapper } from './styled'

interface ButtonProps extends React.HTMLProps<HTMLButtonElement> {
  typeSize?: string
  buttonType?: string
  icon?: string
  loading?: boolean
  alignEnd?: boolean
  color?: string
  backgroundColor?: string
  borderColor?: string
  type?: any
  tabIndex?: number
  children: any
}

const Button = (props: ButtonProps): JSX.Element => {
  const handleLoadingAndIcons = () => {
    if (props.loading) {
      return (
        <SmallWrapper>
          <CircleBubble color={props.color || 'white'} size={2} />
        </SmallWrapper>
      )
    } else {
      return <SmallWrapper icon>{iconLoader(props.icon, 13)}</SmallWrapper>
    }
  }

  return (
    <WrapperButtons alignEnd={props.alignEnd}>
      <BaseButton
        typeSize={props.typeSize}
        buttonType={props.buttonType}
        custom={{
          color: props.color,
          backgroundColor: props.backgroundColor,
          borderColor: props.borderColor,
        }}
        disabled={props.disabled}
        type={props.type}
        onClick={(event) => {
          if (props.onClick) {
            props.onClick(event)
          }
        }}
        tabIndex={props.tabIndex}
      >
        {(props.loading || props.icon) && handleLoadingAndIcons()}
        <span className="translate">{props.children}</span>
      </BaseButton>
    </WrapperButtons>
  )
}

export default Button
