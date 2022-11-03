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

ReactDOM.render(<App />, document.getElementById('root'))
