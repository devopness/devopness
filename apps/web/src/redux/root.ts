/**
 * NOTE: this file is used to aggregate all redux initialStates,
 * reducers and epics (redux-observables).
 *
 * Change it every time you add a new duck.
 */
import { combineReducers } from 'redux'
import { combineEpics } from 'redux-observable'

import { InitialStateRoot } from './type'

import * as auth from './auth'
import * as projects from '../app/redux/projects'
import * as environments from './environments'
import * as servers from './servers'
import * as staticData from '../app/redux/static-data'
import * as profile from '../app/redux/profile'
import * as sshKeys from '../app/redux/ssh-keys'
import * as deployments from '../app/redux/deployments'
import * as cronJobs from '../app/redux/cron-jobs'
import * as daemons from '../app/redux/daemons'
import * as actions from '../app/redux/actions'
import * as applications from '../app/redux/applications'
import * as providers from '../redux/source-providers'
import * as repositories from '../app/redux/repositories'
import * as network from '../redux/network'
import * as routes from '../app/redux/routes'
import * as ui from '../app/redux/ui'
import * as variables from '../redux/variables'
import * as ssl from '../app/redux/ssl'
import * as pipelines from '../redux/pipelines'
import * as services from './services'
import * as log from './log'
import * as cloudProviders from './cloud-providers'

import { RESET_STATE } from './constants'

// Initial State
export const initialState: InitialStateRoot = {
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
  log: log.initialState,
  cloudProviders: cloudProviders.initialState,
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
  log: log.reducer,
  cloudProviders: cloudProviders.reducer,
})

export const rootReducer = (state: any = initialState, action: any) =>
  // reset redux state
  action.type === RESET_STATE ? initialState : combinedReducer(state, action)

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
  log.epics,
  cloudProviders.epics,
)
