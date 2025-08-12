import { combineReducers } from 'redux'

import * as routes from '../redux/routes'
import { RESET_STATE } from './constants'
import type { InitialStateRoot } from './type'

// Initial State
export const initialState: InitialStateRoot = {
  routes: routes.initialState,
}

// Reducers
const combinedReducer = combineReducers({
  routes: routes.reducer,
})

export const rootReducer = (state: any = initialState, action: any) => {
  if (action.type === RESET_STATE) {
    localStorage.clear()
    return initialState
  }
  return combinedReducer(state, action)
}
