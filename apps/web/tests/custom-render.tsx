/* eslint-disable import/export */
import React from 'react'
import ReactBreakpoints from 'react-breakpoints'
import { Provider } from 'react-redux'

import { render, RenderOptions } from '@testing-library/react'
import { SnackbarProvider } from 'notistack'
import { ThemeProvider } from 'styled-components'

import iconLoader from 'src/helpers/iconLoader'
import theme from 'src/helpers/theme'
import { IconContainer } from 'src/hooks/notification/styled'
import { generateStore } from 'src/redux/store'
const store = generateStore()

const breakpoints = {
  mobile: 320,
  medium: 960,
}

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        <ReactBreakpoints breakpoints={breakpoints}>
          <SnackbarProvider
            maxSnack={3}
            style={{ fontFamily: 'Roboto' }}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            autoHideDuration={5000}
            iconVariant={{
              success: (
                <IconContainer>{iconLoader('checkCircle', 16)}</IconContainer>
              ),
              error: <IconContainer>{iconLoader('error', 16)}</IconContainer>,
              warning: (
                <IconContainer>{iconLoader('warning', 16)}</IconContainer>
              ),
            }}
          >
            {children}
          </SnackbarProvider>
        </ReactBreakpoints>
      </Provider>
    </ThemeProvider>
  )
}

interface WrapperProps {
  children: React.ReactNode
}
export const ReduxProviderWrapper = ({ children }: WrapperProps) => (
  <Provider store={store}>{children}</Provider>
)

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options })

export * from '@testing-library/react'
export { customRender as render }
