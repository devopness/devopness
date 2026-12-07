import React from 'react'
import type { RenderOptions } from '@testing-library/react'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SnackbarProvider } from 'notistack'
import { ContextProviders } from 'src/context'
import iconLoader from 'src/helpers/iconLoader'
import styled from 'styled-components'

export const IconContainer = styled.div`
  margin: 5px 5px 0 0;
`

function AllTheProviders({ children }: { children: React.ReactNode }) {
  return (
    <ContextProviders>
      <SnackbarProvider
        maxSnack={3}
        style={{
          fontFamily: 'Roboto',
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        autoHideDuration={5000}
        iconVariant={{
          success: <IconContainer>{iconLoader('success', 16)}</IconContainer>,
          error: <IconContainer>{iconLoader('error', 16)}</IconContainer>,
          warning: <IconContainer>{iconLoader('warning', 16)}</IconContainer>,
        }}
      >
        {children}
      </SnackbarProvider>
    </ContextProviders>
  )
}

function ContextProvidersWrapper({ children }: { children: React.ReactNode }) {
  return <ContextProviders>{children}</ContextProviders>
}

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => {
  const user = userEvent.setup()

  return {
    ...render(ui, {
      wrapper: AllTheProviders,
      ...options,
    }),
    user,
  }
}

export * from '@testing-library/react'

export { ContextProvidersWrapper, customRender as render }
