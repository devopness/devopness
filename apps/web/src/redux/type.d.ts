import { ApiResponse } from '@devopness/sdk-js'

import { InitialStateEnvironment } from './environments/reducer'
import { InitialStateAuth } from './auth/reducer'
import { InitialStateServers } from './servers/reducer'
import { InitialStateServices } from './services/reducer'
import { InitialStateNetwork } from './network/reducer'

export interface GenericData<T> {
  data: T | null;
  error: any | null;
  success: ApiResponse<T> | string | null;
  loading: boolean;
}

export interface GenericDataList<T> {
  data: T[] | null;
  error: any | null;
  success: ApiResponse<T> | string | null;
  loading: boolean;
}

export interface InitialStateRoot {
  auth: InitialStateAuth;
  repositories: any;
  providers: InitialStateProviders;
  projects: any;
  environments: InitialStateEnvironment;
  servers: InitialStateServers;
  staticData: any;
  profile: any;
  sshKeys: any;
  deployments: any;
  daemons: any;
  actions: any;
  cronJobs: any;
  applications: any;
  network: InitialStateNetwork;
  routes: any;
  ui: any;
  variables: InitialStateVariables;
  ssl: any;
  pipelines: any;
  services: InitialStateServices;
}
