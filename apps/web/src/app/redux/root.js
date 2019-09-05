/**
 * NOTE: this file is used to aggregate all redux initialStates,
 * reducers and epics (redux-observables).
 *
 * Change it every time you add a new duck.
*/
import { combineReducers } from 'redux'
import { combineEpics } from 'redux-observable'

import * as auth from './auth'
import * as projects from './projects'
import * as servers from './servers'
import * as onboarding from './onboarding'

// Initial State
export const initialState = {
  auth: auth.initialState,
  projects: projects.initialState,
  servers: servers.initialState,
  onboarding: onboarding.initialState,
}

// Reducers
export const rootReducer = combineReducers({
  auth: auth.reducer,
  projects: projects.reducer,
  servers: servers.reducer,
  onboarding: onboarding.reducer,
})

// Epics
export const rootEpic = combineEpics(
  auth.epics,
  projects.epics,
  servers.epics,
)
