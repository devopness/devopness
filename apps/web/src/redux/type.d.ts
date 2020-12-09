import { SdkModels, ApiResponse } from '@devopness/sdk-js'
import { InitialStateEnvironment } from './environments/reducer'

export interface DefaultData<T> {
  data: T;
  error: ApiResponse<SdkModels.ApiError> | null;
  success: ApiResponse<SdkModels.Environment> | string | null;
  loading: boolean;
}

export interface InitialStateRoot {
  auth: any;
  repositories: any;
  providers: any;
  projects: any;
  environments: InitialStateEnvironment;
  servers: any;
  staticData: any;
  profile: any;
  sshKeys: any;
  deployments: any;
  daemons: any;
  actions: any;
  cronJobs: any;
  applications: any;
  network: any;
  routes: any;
  ui: any;
  variables: any;
  ssl: any;
  pipelines: any;
  services: any;
}
