import React, { ButtonHTMLAttributes } from 'react'

import CircleBubble from '../../app/components/core/Loader/CircleBubble'
import iconLoader from '../../app/helpers/iconLoader'

import { BaseButton, SmallWrapper } from './styled'

export enum ButtonType {
  Borderless = "borderless",
  OutlinedSecondary = "outlinedSecondary",
  OutlinedAuxiliary = "outlinedAuxiliary",
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * By default the button component is 34px high, the "typeSize" property contains
   * the "medium" variation that changes to 27px
   * */
  typeSize?: string;
  /** style variation type */
  buttonType?: ButtonType;
  /** Icon name */
  icon?: string;
  /** Enable button loading animation */
  loading?: boolean;
  /**
   * With the property "revertOrientation" it is possible to change the positioning of
   * the elements inside the button as "icon" or "loading"
   * */
  revertOrientation?: boolean;
  /** Customize elements color */
  color?: string;
  /** Customize background color */
  backgroundColor?: string;
  /** Customize border color */
  borderColor?: string;
  /**
   * The button component has a 15px margin on its sides, to remove activate the "noMargin" property
   * */
  noMargin?: boolean;
  children?: React.ReactNode;
}

const Button = (props: ButtonProps): JSX.Element => {
  const customizeStyle = {
    color: props?.color,
    backgroundColor: props?.backgroundColor,
    borderColor: props?.borderColor,
  }

  const handleLoadingAndIcons = (revertOrientation?: boolean) => {
    if (props?.loading) {
      return <SmallWrapper revertOrientation={revertOrientation}>
        <CircleBubble color={props?.color} size={2} />
      </SmallWrapper>
    } else {
      return <SmallWrapper
        icon={props?.icon}
        revertOrientation={revertOrientation}
      >
        {iconLoader(props?.icon, 13)}
      </SmallWrapper>
    }
  }

  return (
    <BaseButton
      typeSize={props?.typeSize}
      buttonType={props?.buttonType}
      revertOrientation={props?.revertOrientation}
      noMargin={props?.noMargin}
      disabled={props?.disabled}
      type={props?.type}
      onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        if (props?.onClick) {
          props?.onClick(event)
        }
      }}
      title={props?.title}
      {...customizeStyle}
    >
      { (props?.loading || props?.icon) && handleLoadingAndIcons(props?.revertOrientation)}
      <span className='translate'>{props.children}</span>
    </BaseButton>
  )
}

export default Button
