import React, { ReactNode, ChangeEvent } from 'react'

import CircleBubble from '../../app/components/core/Loader/CircleBubble'
import iconLoader from '../../app/helpers/iconLoader'

import {
  BaseButton,
  SmallWrapper
} from './styled'

interface ButtonProps extends React.HTMLProps<HTMLButtonElement> {
  revertOrientation?: boolean;
  noMargin?: boolean;
  typeSize?: string;
  buttonType?: string;
  icon?: string;
  loading?: boolean;
  alingEnd?: boolean;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  type?: any;
  children: any;
}

const Button: React.FC<ButtonProps> = (props): JSX.Element => {
  const handleLoadingAndIcons = (revertOrientation?: boolean) => {
    if (props.loading) {
      return <>
        <SmallWrapper revertOrientation={revertOrientation}>
          <CircleBubble color={props.color} size={2} />
        </SmallWrapper>
      </>
    } else {
      return <SmallWrapper icon revertOrientation={props.revertOrientation}>{iconLoader(props.icon, 13)}</SmallWrapper>
    }
  }

  return (
    <BaseButton
      typeSize={props.typeSize}
      buttonType={props.buttonType}
      custom={{
        color: props.color,
        backgroundColor: props.backgroundColor,
        borderColor: props.borderColor
      }}
      revertOrientation={props.revertOrientation}
      noMargin={props.noMargin}
      disabled={props.disabled}
      type={props.type}
      onClick={(event) => {
        if (props.onClick) {
          props.onClick(event)
        }
      }}
    >
      { (props.loading || props.icon) && handleLoadingAndIcons(props?.revertOrientation) }
      { props.children }
    </BaseButton>
  )
}

export default Button
