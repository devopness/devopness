import { createStore, compose, applyMiddleware } from 'redux'
import { createEpicMiddleware, type Epic } from 'redux-observable'
import type { InitialStateRoot } from './type'
import type { CreateActionProps } from 'src/helpers/redux'

import { initialState, rootEpic, rootReducer } from './root'

const epicMiddleware = createEpicMiddleware<any, any>()

declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose
  }
}

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose

export const generateStore = () => {
  const store = createStore(
    rootReducer,
    initialState,
    composeEnhancers(applyMiddleware(epicMiddleware))
  )
  epicMiddleware.run(rootEpic)
  return store
}
