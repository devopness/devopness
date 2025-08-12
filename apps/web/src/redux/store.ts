import { createStore, compose } from 'redux'

import { initialState, rootReducer } from './root'

declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose
  }
}

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose

export const generateStore = () => {
  const store = createStore(rootReducer, initialState, composeEnhancers())
  return store
}
