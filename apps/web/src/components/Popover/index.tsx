import React from 'react'

import type { PopoverProps as MaterialPopoverProps } from '@material-ui/core'

import { ButtonType } from '../Button'
import { Container, Header, Title } from './styled'
import { IconLoader } from 'src/helpers/iconLoader'

type PopoverProps = {
  title?: string
  children?: React.ReactNode
} & MaterialPopoverProps

function Popover({ title, children, ...props }: PopoverProps): JSX.Element {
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
      <Header
        data-testid="popover-header"
        justifyContent={title ? 'space-between' : 'end'}
      >
        {title ? <Title data-testid="popover-title">{title}</Title> : <></>}
        <IconLoader
          asButton
          buttonType={ButtonType.Borderless}
          accessorName="close"
          size={14}
          onClick={() => props.onClose && props.onClose({}, 'backdropClick')}
        />
      </Header>
      {children}
    </Container>
  )
}

export { Popover }
