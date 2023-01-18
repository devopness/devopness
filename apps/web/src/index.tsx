import 'babel-polyfill'

import React from 'react'
import ReactBreakpoints from 'react-breakpoints'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'

import { SnackbarProvider } from 'notistack'
import { ThemeProvider } from 'styled-components'

import 'normalize.css'

import Router from './app/components/Router'
import theme from './helpers/theme'
import { generateStore } from './redux/store'
import iconLoader from 'src/helpers/iconLoader'
import { IconContainer } from 'src/hooks/notification/styled'

const store = generateStore()

const breakpoints = {
  mobile: 320,
  medium: 960,
}

const App = () => {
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
            <Router />
          </SnackbarProvider>
        </ReactBreakpoints>
      </Provider>
    </ThemeProvider>
  )
}

ReactDOM.render(<App />, document.getElementById('root'))
