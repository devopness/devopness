import 'babel-polyfill'
import 'typeface-roboto'
import React from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { ThemeProvider } from 'styled-components'
import { SnackbarProvider } from 'notistack'
import theme from 'app/helpers/theme'
import Router from 'app/components/Router'
import { preloadVideos } from 'app/helpers/preload'
import { generateStore } from 'app/redux/store'

import WebFont from 'webfontloader'
import ReactBreakpoints from 'react-breakpoints'
import { useClearCache } from 'react-clear-cache'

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
    families: ['Roboto : 300,400,500', 'Montserrat: 300,400,500']
  }
})

const App = () => {
  const { isLatestVersion, emptyCacheStorage } = useClearCache()

  const refreshPage = () => {
    console.log('New Version of Web-Application, cleaning cache then reloading...')
    emptyCacheStorage()
    location.reload()
  }

  console.log('isLatestVersion')
  console.log(isLatestVersion)

  !isLatestVersion && refreshPage()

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
// Bind component to DOM
ReactDOM.render(<App />, document.getElementById('root'))
