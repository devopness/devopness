import * as actions from '../app/redux/actions'
import * as applications from '../app/redux/applications'
import * as auth from './auth'
import * as cloudProviders from './cloud-providers'
import * as cronJobs from 'src/redux/cron-jobs'
import * as daemons from '../app/redux/daemons'
import * as deployments from '../app/redux/deployments'
import * as environments from './environments'
import * as log from './log'
import * as network from '../redux/network'
import * as pipelines from '../redux/pipelines'
import * as profile from '../app/redux/profile'
import * as projects from '../app/redux/projects'
import * as providers from '../redux/source-providers'
import * as repositories from '../app/redux/repositories'
import * as routes from '../redux/routes'
import * as servers from './servers'
import * as services from './services'
import * as sshKeys from '../app/redux/ssh-keys'
import * as ssl from '../app/redux/ssl'
import * as staticData from '../app/redux/static-data'
import * as ui from '../app/redux/ui'
import * as breadcrumb from '../app/redux/breadcrumb'
import * as variables from '../redux/variables'
import * as configFiles from '../redux/configuration-files'
import * as invitations from '../redux/invitations'
import * as teams from '../redux/teams'

import { InitialStateRoot } from './type'
import { RESET_STATE } from './constants'
import { combineEpics } from 'redux-observable'
import { combineReducers } from 'redux'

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
  actions: actions.initialState,
  daemons: daemons.initialState,
  cronJobs: cronJobs.initialState,
  applications: applications.initialState,
  network: network.initialState,
  routes: routes.initialState,
  ui: ui.initialState,
  breadcrumb: breadcrumb.initialState,
  configFiles: configFiles.initialState,
  variables: variables.initialState,
  ssl: ssl.initialState,
  pipelines: pipelines.initialState,
  services: services.initialState,
  log: log.initialState,
  cloudProviders: cloudProviders.initialState,
  invitations: invitations.initialState,
  teams: teams.initialState,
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
  actions: actions.reducer,
  daemons: daemons.reducer,
  cronJobs: cronJobs.reducer,
  applications: applications.reducer,
  network: network.reducer,
  routes: routes.reducer,
  ui: ui.reducer,
  breadcrumb: breadcrumb.reducer,
  configFiles: configFiles.reducer,
  variables: variables.reducer,
  ssl: ssl.reducer,
  pipelines: pipelines.reducer,
  services: services.reducer,
  log: log.reducer,
  cloudProviders: cloudProviders.reducer,
  invitations: invitations.reducer,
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
  repositories.epics,
  auth.epics,
  projects.epics,
  environments.epics,
  servers.epics,
  staticData.epics,
  profile.epics,
  sshKeys.epics,
  deployments.epics,
  cronJobs.epics,
  actions.epics,
  daemons.epics,
  applications.epics,
  network.epics,
  providers.epics,
  configFiles.epics,
  variables.epics,
  ssl.epics,
  pipelines.epics,
  services.epics,
  log.epics,
  cloudProviders.epics,
  invitations.epics,
  teams.epics
)
