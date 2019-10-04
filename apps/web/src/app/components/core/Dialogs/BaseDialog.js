import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'
import Text from 'app/components/core/Text'
import { isMobile } from 'app/helpers/theme'

import { Header, Body, CloseIcon, ReturnState, Dialog } from './styled'

const BaseDialog = ({
  title,
  isOpen,
  children,
  className,
  handleClose,
  previousStep,
  maxWidth,
  hasPrevious,
  noHeaderActions,
  ...restProps
}) => {
  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth={maxWidth}
      classes={{ paper: className }}
      disableBackdropClick
      disableEscapeKeyDown
      scroll='body'
      fullScreen={isMobile()}
      {...restProps}
    >
      {title && (
        <Header >
          {!noHeaderActions && hasPrevious
            ? <ReturnState text='Back' action={previousStep} />
            : <div />
          }

          <Text variant='span' color='secondary'>
            {title}
          </Text>

          {!noHeaderActions && <CloseIcon onClick={handleClose} />}
        </Header>
      )
      }

      {
        !title && (
          <CloseIcon onClick={handleClose} absolute />
        )
      }

      <Body {...restProps}>
        {children}
      </Body>
    </Dialog >
  )
}

BaseDialog.propTypes = {
  title: PropTypes.string,
  isOpen: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string.isRequired,
  handleClose: PropTypes.func.isRequired,
  previousStep: PropTypes.func,
  hasPrevious: PropTypes.bool,
  maxWidth: PropTypes.string,
  noHeaderActions: PropTypes.bool,
}

export default styled(BaseDialog)`
  border-radius: 10px !important;
  position: relative;
  overflow: ${props => props.overflow ? 'visible' : 'hidden'} !important;
`
