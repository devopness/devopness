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

import Segment from 'react-segment-analytics'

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
          <SnackbarProvider maxSnack={3}>
            <Router />
          </SnackbarProvider>
        </ReactBreakpoints>
      </Provider>
    </ThemeProvider>
  )
}

// Important: `ANALYTICS_SEGMENT_WRITE_KEY` should only be set in production
// environment as we don't want to track dev/staging events. In the future
// we might want to set up a separate writeKey for testing purposes
const segmentWriteKey = process.env.ANALYTICS_SEGMENT_WRITE_KEY ?? ''
ReactDOM.render(
  <Segment writeKey={segmentWriteKey}>
    <App />
  </Segment>,
  document.getElementById('root')
)
