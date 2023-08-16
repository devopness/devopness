import React from 'react'

import type { PopoverProps as MaterialPopoverProps } from '@material-ui/core'

import { ButtonType } from '../Button'
import { Container, Header } from './styled'
import { IconLoader } from 'src/helpers/iconLoader'

type PopoverProps = {
  children?: React.ReactNode
} & MaterialPopoverProps
function Popover({ children, ...props }: PopoverProps): JSX.Element {
  return (
    <Container
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      {...props}
    >
      <Header>
        <IconLoader
          asButton
          buttonType={ButtonType.Borderless}
          accessorName="close"
          onClick={() => props.onClose && props.onClose({}, 'backdropClick')}
        />
      </Header>
      {children}
    </Container>
  )
}

export { Popover }
