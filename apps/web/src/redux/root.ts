import { combineReducers } from 'redux'
import { combineEpics } from 'redux-observable'

import * as actions from '../app/redux/actions'
import * as configFiles from '../redux/configuration-files'
import * as network from '../redux/network'
import * as routes from '../redux/routes'
import * as teams from '../redux/teams'
import { RESET_STATE } from './constants'
import * as environments from './environments'
import * as log from './log'
import * as servers from './servers'
import * as services from './services'
import type { InitialStateRoot } from './type'
import * as breadcrumb from 'src/redux/breadcrumb'
import * as cronJobs from 'src/redux/cron-jobs'

// Initial State
export const initialState: InitialStateRoot = {
  environments: environments.initialState,
  servers: servers.initialState,
  actions: actions.initialState,
  cronJobs: cronJobs.initialState,
  network: network.initialState,
  routes: routes.initialState,
  breadcrumb: breadcrumb.initialState,
  configFiles: configFiles.initialState,
  services: services.initialState,
  log: log.initialState,
  teams: teams.initialState,
}

// Reducers
const combinedReducer = combineReducers({
  environments: environments.reducer,
  servers: servers.reducer,
  actions: actions.reducer,
  cronJobs: cronJobs.reducer,
  network: network.reducer,
  routes: routes.reducer,
  breadcrumb: breadcrumb.reducer,
  configFiles: configFiles.reducer,
  services: services.reducer,
  log: log.reducer,
  teams: teams.reducer,
})

export const rootReducer = (state: any = initialState, action: any) => {
  if (action.type === RESET_STATE) {
    localStorage.clear()
    return initialState
  }
  return combinedReducer(state, action)
}

// Epics
export const rootEpic = combineEpics(
  environments.epics,
  servers.epics,
  cronJobs.epics,
  actions.epics,
  network.epics,
  configFiles.epics,
  services.epics,
  log.epics,
  teams.epics
)
