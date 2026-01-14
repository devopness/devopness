import {
  createHistory,
  createMemorySource,
  LocationProvider,
} from '@reach/router'
import type { RenderOptions } from '@testing-library/react'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SnackbarProvider } from 'notistack'
import React from 'react'
import { ContextProviders } from 'src/context'
import iconLoader from 'src/helpers/iconLoader'
import { IconContainer } from 'src/hooks/notification/styled'

function AllTheProviders({ children }: { children: React.ReactNode }) {
  return (
    <ContextProviders>
      {/* Provedor global que inclui todos os seus contextos */}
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

// A função foi renomeada e ajustada para usar o novo provedor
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

const mockHistory = createHistory(createMemorySource('/'))
const renderWithRouter = (ui: React.ReactElement) => {
  const user = userEvent.setup()

  // eslint-disable-next-line react/function-component-definition
  const Wrapper = ({ children }: { children: React.ReactElement }) => (
    <LocationProvider history={mockHistory}>
      <AllTheProviders>{children}</AllTheProviders>
    </LocationProvider>
  )
  return {
    ...render(<Wrapper>{ui}</Wrapper>),
    history: mockHistory,
    user,
  }
}

export * from '@testing-library/react'

export {
  ContextProvidersWrapper, mockHistory, customRender as render,
  renderWithRouter
}
