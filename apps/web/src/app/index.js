import React from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { ThemeProvider } from 'styled-components'
import { SnackbarProvider } from 'notistack'

import theme from 'app/helpers/theme'
import Router from 'app/components/Router'
import { unregisterServiceWorker } from 'app/helpers/serviceWorker'
import { preloadVideos } from 'app/helpers/preload'
import { generateStore } from 'app/redux/store'

import WebFont from 'webfontloader'
import 'typeface-roboto'
import ReactBreakpoints from 'react-breakpoints'

const store = generateStore()
unregisterServiceWorker()

const breakpoints = {
  mobile: 320,
  medium: 960,
}

// Preload videos
preloadVideos()

// Setup fonts
WebFont.load({
  google: {
    families: ['Roboto:300,400,500', 'Montserrat: 300,400,500']
  }
})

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
