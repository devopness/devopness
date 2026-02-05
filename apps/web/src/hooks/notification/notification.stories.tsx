import React from 'react'
import { Button } from '@devopness/ui-react'
// TODO: refactor this file and notification hook/component
// > all components and stories should be in the `components` folder, which
// can load vite packages using storybook.tsconfig.json.
// packages outside of the `components` folder are using `tsconfig.json` and cannot load vite packages.
// import type { ComponentStory } from '@storybook/react-vite'
import type { OptionsObject } from 'notistack'
import { SnackbarProvider, useSnackbar } from 'notistack'
import iconLoader from 'src/helpers/iconLoader'

import { IconContainer } from './styled'

function ToastButton(props: {
  message: string
  variant: OptionsObject['variant']
}) {
  const snackbar = useSnackbar()
  const handleShowSnackbar = React.useCallback(() => {
    snackbar.enqueueSnackbar(props.message, {
      variant: props.variant,
    })
  }, [
    snackbar,
    props.message,
    props.variant,
  ])

  return <Button onClick={handleShowSnackbar}>Show toast notification</Button>
}

export default {
  title: 'ToastNotification',
  component: ToastButton, // 🔥 ADICIONADO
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

const successIcon = <IconContainer>{iconLoader('success', 16)}</IconContainer>
const warningIcon = <IconContainer>{iconLoader('warning', 16)}</IconContainer>
const errorIcon = <IconContainer>{iconLoader('error', 16)}</IconContainer>

const Template = (args: React.ComponentProps<typeof ToastButton>) => (
  <SnackbarProvider
    style={{
      fontFamily: 'Roboto',
    }}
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
    <ToastButton {...args} />
  </SnackbarProvider>
)

export const Default = () => (
  <Template
    variant="success"
    message="it is a notification"
  />
)
