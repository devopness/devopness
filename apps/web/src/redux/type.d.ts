import type { InitialStateAuth } from './auth/reducer'
import type { InitialStateCloudProvider } from './cloud-providers/reducer'
import type { InitialStateConfigFiles } from './configuration-files/reducer'
import type { InitialStateEnvironment } from './environments/reducer'
import type { InitialStateLog } from './log/reducer'
import type { InitialStateNetwork } from './network/reducer'
import { InitialStateRole } from './roles/reducer'
import type { InitialStateServers } from './servers/reducer'
import type { InitialStateServices } from './services/reducer'
import type { InitialStateProviders } from './source-providers/reducer'
import type { InitialStateTeam } from './teams/reducer'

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
  providers: InitialStateProviders
  projects: any
  environments: InitialStateEnvironment
  servers: InitialStateServers
  staticData: any
  profile: any
  sshKeys: any
  actions: any
  daemons: any
  cronJobs: any
  applications: any
  network: InitialStateNetwork
  routes: any
  breadcrumb: any
  configFiles: InitialStateConfigFiles
  ssl: any
  services: InitialStateServices
  log: InitialStateLog
  cloudProviders: InitialStateCloudProvider
  teams: InitialStateTeam
}
