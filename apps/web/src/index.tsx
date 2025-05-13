import 'babel-polyfill'

import React from 'react'
import ReactBreakpoints from 'react-breakpoints'
import ReactDOM from 'react-dom/client'
import { ErrorBoundary } from 'react-error-boundary'
import { Provider } from 'react-redux'

import { SnackbarProvider } from 'notistack'

import 'normalize.css'

import Router from './app/components/Router'
import { generateStore } from './redux/store'
import iconLoader from 'src/helpers/iconLoader'
import { IconContainer } from 'src/hooks/notification/styled'
import { BannerErrorBoundary } from 'src/router/templates/BannerErrorBoundary'

const store = generateStore()

const breakpoints = {
  mobile: 320,
  medium: 960,
}

function App() {
  return (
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
            success: <IconContainer>{iconLoader('success', 16)}</IconContainer>,
            error: <IconContainer>{iconLoader('error', 16)}</IconContainer>,
            warning: <IconContainer>{iconLoader('warning', 16)}</IconContainer>,
          }}
        >
          <ErrorBoundary fallback={<BannerErrorBoundary />}>
            <Router />
          </ErrorBoundary>
        </SnackbarProvider>
      </ReactBreakpoints>
    </Provider>
  )
}


const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);
