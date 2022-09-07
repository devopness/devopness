import { InitialStateAuth } from './auth/reducer'
import { InitialStateCloudProvider } from './cloud-providers/reducer'
import { InitialStateConfigFiles } from './configuration-files/reducer'
import { InitialStateEnvironment } from './environments/reducer'
import { InitialStateInvitation } from './invitations/reducer'
import { InitialStateLog } from './log/reducer'
import { InitialStateNetwork } from './network/reducer'
import { InitialStateRole } from './roles/reducer'
import { InitialStateServers } from './servers/reducer'
import { InitialStateServices } from './services/reducer'
import { InitialStateProviders } from './source-providers/reducer'
import { InitialStateTeam } from './teams/reducer'

export interface GenericData<T> {
  actionId?: number
  data: T | null
  error: any
  success: any
  loading: boolean
  id?: string
}

export interface GenericDataList<T> {
  actionId?: number
  pageCount: number | null
  data: T[] | null
  error: any
  success: any
  loading: boolean
}

export interface InitialStateRoot {
  auth: InitialStateAuth
  repositories: any
  providers: InitialStateProviders
  projects: any
  environments: InitialStateEnvironment
  servers: InitialStateServers
  staticData: any
  profile: any
  sshKeys: any
  deployments: any
  actions: any
  daemons: any
  cronJobs: any
  applications: any
  network: InitialStateNetwork
  routes: any
  ui: any
  breadcrumb: any
  configFiles: InitialStateConfigFiles
  ssl: any
  services: InitialStateServices
  log: InitialStateLog
  cloudProviders: InitialStateCloudProvider
  invitations: InitialStateInvitation
  teams: InitialStateTeam
  role: InitialStateRole
}
