import { combineReducers } from 'redux'
import { combineEpics, Epic } from 'redux-observable'

import * as routes from '../redux/routes'
import { RESET_STATE } from './constants'
import type { InitialStateRoot } from './type'
import * as breadcrumb from 'src/redux/breadcrumb'

// Initial State
export const initialState: InitialStateRoot = {
  routes: routes.initialState,
  breadcrumb: breadcrumb.initialState,
}

//Reducers
const combinedReducer = combineReducers({
  routes: routes.reducer,
  breadcrumb: breadcrumb.reducer,
})

export const rootReducer = (state: any = initialState, action: any) => {
  if (action.type === RESET_STATE) {
    localStorage.clear()
    return initialState
  }
  return combinedReducer(state, action)
}
