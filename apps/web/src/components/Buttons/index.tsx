import React, { ReactNode, ChangeEvent } from 'react'

import CircleBubble from '../../app/components/core/Loader/CircleBubble'
import iconLoader from '../../app/helpers/iconLoader'

import {
  BaseButton,
  SmallWrapper
} from './styled'

interface ButtonProps {
  revertOrientation?: boolean;
  noMargin?: boolean;
  typeSize?: string;
  buttonType?: string;
  icon?: string;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  loading?: boolean;

  type?: string;
  disabled?: boolean;
  onClick: Function;
  children: ReactNode;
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
      disabled={props.disabled}
      revertOrientation={props.revertOrientation}
      noMargin={props.noMargin}
      onClick={(event) => props.onClick(event)}
    >
      { (props.loading || props.icon) && handleLoadingAndIcons(props?.revertOrientation) }
      { props.children }
    </BaseButton>
  )
}

export default Button
