import 'babel-polyfill'

import React from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { SnackbarProvider } from 'notistack'
import { ThemeProvider } from 'styled-components'
import ReactBreakpoints from 'react-breakpoints'
import { SWRConfig } from 'swr'
import useGlobalConfig from 'src/services/useGlobalConfiguration'
import devopnessApi from 'src/services/devopness/api'

import 'normalize.css'

import { generateStore } from './redux/store'

import theme from './helpers/theme'

import Router from './app/components/Router'
const store = generateStore()

const breakpoints = {
  mobile: 320,
  medium: 960,
}

const App = () => {
  const setNewApiAccessToken = (newApiAccessToken: string): void => {
    devopnessApi.accessToken = newApiAccessToken
  }

  const values = useGlobalConfig(setNewApiAccessToken)
  return (
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        <ReactBreakpoints breakpoints={breakpoints}>
          <SnackbarProvider maxSnack={3}>
            <SWRConfig value={values}>
              <Router />
            </SWRConfig>
          </SnackbarProvider>
        </ReactBreakpoints>
      </Provider>
    </ThemeProvider>
  )
}

ReactDOM.render(<App />, document.getElementById('root'))
