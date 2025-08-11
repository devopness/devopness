import { combineReducers } from 'redux'
import { combineEpics, Epic } from 'redux-observable'

import * as routes from '../redux/routes'
import { RESET_STATE } from './constants'
import * as environments from './environments'
import * as log from './log'
import type { InitialStateRoot } from './type'
import * as breadcrumb from 'src/redux/breadcrumb'

// Initial State
export const initialState: InitialStateRoot = {
  environments: environments.initialState,
  routes: routes.initialState,
  breadcrumb: breadcrumb.initialState,
  log: log.initialState,
}

//Reducers
const combinedReducer = combineReducers({
  environments: environments.reducer,
  routes: routes.reducer,
  breadcrumb: breadcrumb.reducer,
  log: log.reducer,
})

export const rootReducer = (state: any = initialState, action: any) => {
  if (action.type === RESET_STATE) {
    localStorage.clear()
    return initialState
  }
  return combinedReducer(state, action)
}

// Epics
export const rootEpic: Epic<any, any> = combineEpics(
  environments.epics,
  log.epics
)
