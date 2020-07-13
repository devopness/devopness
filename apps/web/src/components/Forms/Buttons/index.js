import React from 'react'
import PropTypes from 'prop-types'

import CircleBubble from 'app/components/core/Loader/CircleBubble'
import iconLoader from 'app/helpers/iconLoader'

import {
  WrapperButtons,
  BaseButton,
  SmallWrapper,
} from './styled'

const Button = ({
  children,
  onClick,
  typeSize,
  buttonType,
  disabled,
  color,
  backgroundColor,
  borderColor,
  icon,
  loading,
  alingEnd,
  ...restProps
}) => {
  const handleLoadingAndIcons = () => {
    if (loading) {
      return <SmallWrapper>
        <CircleBubble color={color || 'white'} size={2} />
      </SmallWrapper>
    } else {
      return <SmallWrapper icon>{iconLoader(icon, 13)}</SmallWrapper>
    }
  }

  return (
    <WrapperButtons alingEnd={alingEnd}>
      <BaseButton
        typeSize={typeSize}
        buttonType={buttonType}
        custom={{
          color: color,
          backgroundColor: backgroundColor,
          borderColor: borderColor
        }}
        disabled={disabled}
        onClick={onClick}
        {...restProps}
      >
        { (loading || icon) && handleLoadingAndIcons() }
        { children }
      </BaseButton>
    </WrapperButtons>
  )
}

Button.defaultProps = {
  onClick: () => {},
  loading: false,
  loadingColor: '',
  typeSize: '',
  buttonType: '',
  color: '',
  backgroundColor: '',
  borderColor: '',
  disabled: false,
}

Button.propTypes = {
  children: PropTypes.any,
  onClick: PropTypes.func,
  loading: PropTypes.bool,
  icon: PropTypes.string,
  typeSize: PropTypes.string,
  buttonType: PropTypes.string,
  color: PropTypes.string,
  backgroundColor: PropTypes.string,
  borderColor: PropTypes.string,
  disabled: PropTypes.bool,
  alingEnd: PropTypes.bool,
}

export default Button
