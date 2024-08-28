import type { InitialStateAuth } from './auth/reducer'
import type { InitialStateConfigFiles } from './configuration-files/reducer'
import type { InitialStateEnvironment } from './environments/reducer'
import type { InitialStateLog } from './log/reducer'
import type { InitialStateNetwork } from './network/reducer'
import type { InitialStateServers } from './servers/reducer'
import type { InitialStateServices } from './services/reducer'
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
  projects: any
  environments: InitialStateEnvironment
  servers: InitialStateServers
  staticData: any
  profile: any
  actions: any
  daemons: any
  cronJobs: any
  applications: any
  network: InitialStateNetwork
  routes: any
  breadcrumb: any
  configFiles: InitialStateConfigFiles
  services: InitialStateServices
  log: InitialStateLog
  teams: InitialStateTeam
}
