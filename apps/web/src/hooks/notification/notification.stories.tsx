import React from 'react'

import type { ComponentStory } from '@storybook/react'
import { SnackbarProvider, useSnackbar } from 'notistack'

import { IconContainer } from './styled'
import Button from 'src/components/Button'
import iconLoader from 'src/helpers/iconLoader'

export default {
  title: 'ToastNotification',
  argTypes: {
    variant: {
      control: 'radio',
      options: [
        'warning',
        'success',
        'error',
      ],
    },
  },
}

const successIcon = (
  <IconContainer>{iconLoader('checkCircle', 16)}</IconContainer>
)
const warningIcon = <IconContainer>{iconLoader('warning', 16)}</IconContainer>
const errorIcon = <IconContainer>{iconLoader('error', 16)}</IconContainer>

const Template: ComponentStory<any> = (args: any) => {
  function InnerComponent() {
    const snackbar = useSnackbar()
    const handleShowSnackbar = React.useCallback(() => {
      snackbar.enqueueSnackbar(args.message, {
        variant: args.variant,
      })
    }, [
      snackbar,
    ])

    return <Button onClick={handleShowSnackbar}>Show toast notification</Button>
  }
  return (
    <SnackbarProvider
      style={{ fontFamily: 'Roboto' }}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      iconVariant={{
        success: successIcon,
        error: errorIcon,
        warning: warningIcon,
      }}
    >
      <InnerComponent />
    </SnackbarProvider>
  )
}

export const Default = Template.bind({})

Default.args = {
  variant: 'success',
  message: 'it is a notification',
}
