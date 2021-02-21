import 'babel-polyfill'

import React from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { SnackbarProvider } from 'notistack'
import { ThemeProvider } from 'styled-components'
import ReactBreakpoints from 'react-breakpoints'
import * as Sentry from '@sentry/browser'
import 'normalize.css'

import { generateStore } from './redux/store'

import theme from './helpers/theme'

import Router from './app/components/Router'

const store = generateStore()

const breakpoints = {
  mobile: 320,
  medium: 960,
}

if (process.env.NODE_ENV === 'production') {
  Sentry.init({
    dsn: process.env.SENTRY_DSN
  })
}

const app = (
  <ThemeProvider theme={theme}>
    <Provider store={store}>
      <ReactBreakpoints breakpoints={breakpoints}>
        <SnackbarProvider maxSnack={3}>
          <Router />
        </SnackbarProvider>
      </ReactBreakpoints>
    </Provider>
  </ThemeProvider>
)

// Bind component to DOM
ReactDOM.render(app, document.getElementById('root'))
