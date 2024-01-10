import React from 'react'

import type { PopoverProps as MaterialPopoverProps } from '@material-ui/core'

import { ButtonType } from '../Button'
import { Container, Footer, Header, Title } from './styled'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { IconLoader } from 'src/helpers/iconLoader'

type PopoverProps = {
  title?: string
  footer?: React.ReactNode
  children?: React.ReactNode
} & MaterialPopoverProps

function Popover({
  title,
  footer,
  children,
  ...props
}: PopoverProps): JSX.Element {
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
      <ConditionalComponent condition={Boolean(footer)}>
        <Footer
          id="popover"
          justifyContent="space-between"
        >
          {footer}
        </Footer>
      </ConditionalComponent>
    </Container>
  )
}

export { Popover }
