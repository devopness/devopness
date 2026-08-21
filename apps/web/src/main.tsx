import React from 'react'
import { createRoot } from 'react-dom/client'

import 'babel-polyfill'
import 'normalize.css'

import { App } from 'src/index'
import BrowserEnvProvider from 'src/providers/browser-env.provider'
import AuthProvider from 'src/providers/auth.provider'

const root = createRoot(document.getElementById('root')!)

/**
 * Render bootstrap layers from the outside in.
 *
 * Browser env validation runs first so we can show a startup banner before
 * auth or router code tries to execute.
 */
root.render(
  <React.StrictMode>
    <BrowserEnvProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserEnvProvider>
  </React.StrictMode>
)
