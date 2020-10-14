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
import * as environments from './environments'
import * as servers from '../../redux/servers'
import * as staticData from './static-data'
import * as profile from './profile'
import * as sshKeys from './ssh-keys'
import * as deployments from './deployments'
import * as cronJobs from './cron-jobs'
import * as daemons from './daemons'
import * as actions from './actions'
import * as applications from './applications'
import * as providers from './providers'
import * as repositories from './repositories'
import * as network from './network'
import * as routes from './routes'
import * as ui from './ui'
import * as variables from './variables'
import * as ssl from './ssl'
import * as pipelines from './pipelines'
import * as services from '../../redux/services'

import { RESET_STATE } from './constants'

// Initial State
export const initialState = {
  auth: auth.initialState,
  repositories: repositories.initialState,
  providers: providers.initialState,
  projects: projects.initialState,
  environments: environments.initialState,
  servers: servers.initialState,
  staticData: staticData.initialState,
  profile: profile.initialState,
  sshKeys: sshKeys.initialState,
  deployments: deployments.initialState,
  daemons: daemons.initialState,
  actions: actions.initialState,
  cronJobs: cronJobs.initialState,
  applications: applications.initialState,
  network: network.initialState,
  routes: routes.initialState,
  ui: ui.initialState,
  variables: variables.initialState,
  ssl: ssl.initialState,
  pipelines: pipelines.initialState,
  services: services.initialState,
}

// Reducers
const combinedReducer = combineReducers({
  auth: auth.reducer,
  repositories: repositories.reducer,
  providers: providers.reducer,
  projects: projects.reducer,
  environments: environments.reducer,
  servers: servers.reducer,
  staticData: staticData.reducer,
  profile: profile.reducer,
  sshKeys: sshKeys.reducer,
  deployments: deployments.reducer,
  daemons: daemons.reducer,
  actions: actions.reducer,
  cronJobs: cronJobs.reducer,
  applications: applications.reducer,
  network: network.reducer,
  routes: routes.reducer,
  ui: ui.reducer,
  variables: variables.reducer,
  ssl: ssl.reducer,
  pipelines: pipelines.reducer,
  services: services.reducer,
})

export const rootReducer = (state = initialState, action) =>
  // reset redux state
  action.type === RESET_STATE
    ? initialState
    : combinedReducer(state, action)

// Epics
export const rootEpic = combineEpics(
  repositories.epics,
  auth.epics,
  projects.epics,
  environments.epics,
  servers.epics,
  staticData.epics,
  profile.epics,
  sshKeys.epics,
  deployments.epics,
  actions.epics,
  cronJobs.epics,
  daemons.epics,
  applications.epics,
  network.epics,
  providers.epics,
  variables.epics,
  ssl.epics,
  pipelines.epics,
  services.epics,
)
