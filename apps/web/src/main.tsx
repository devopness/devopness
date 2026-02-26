import React from 'react'
import { createRoot } from 'react-dom/client'

import 'babel-polyfill'
import 'normalize.css'

import { App } from 'src/index'
import AuthProvider from 'src/providers/auth.provider'

const root = createRoot(document.getElementById('root')!)
root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
)
