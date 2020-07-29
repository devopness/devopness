import 'babel-polyfill'
import 'typeface-roboto'

import React from 'react'
import ReactDOM from 'react-dom'
import WebFont from 'webfontloader'
import { Provider } from 'react-redux'
import { SnackbarProvider } from 'notistack'
import { ThemeProvider } from 'styled-components'
import ReactBreakpoints from 'react-breakpoints'
import * as Sentry from '@sentry/browser'
import 'normalize.css'

import { generateStore } from '../app/redux/store'

import theme from '../app/helpers/theme'
import { preloadVideos } from '../app/helpers/preload'

import Router from '../app/components/Router'

const store = generateStore()

const breakpoints = {
  mobile: 320,
  medium: 960,
}

// Preload videos
preloadVideos()

// Setup fonts
WebFont.load({
  google: {
    families: ['Roboto : 300,400,500', 'Montserrat: 300,400,500,600']
  }
})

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
