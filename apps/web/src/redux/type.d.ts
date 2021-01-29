import { ApiResponse, SdkExceptions } from '@devopness/sdk-js'

import { InitialStateEnvironment } from './environments/reducer'
import { InitialStateAuth } from './auth/reducer'
import { InitialStateServers } from './servers/reducer'
import { InitialStateServices } from './services/reducer'
import { InitialStateNetwork } from './network/reducer'
import { InitialStateProviders } from './source-providers/reducer'
import { InitialStateVariables } from './variables/reducer'
import { InitialStateLog } from './log/reducer'
import { SdkError } from '@devopness/sdk-js/dist/common/Exceptions'

const { ArgumentNullException, ErrorResponseData, NetworkError, ApiError } = SdkExceptions
export interface GenericData<T> {
  data: T | null;
  error: ArgumentNullException | ErrorResponseData | NetworkError | ApiError<T> | null;
  success: ApiResponse<T> | string | null;
  test?: SdkError;
  loading: boolean;
  id?: string;
}

export interface GenericDataList<T> {
  data: T[] | null;
  error: ArgumentNullException | ErrorResponseData | NetworkError | ApiError<T> | null;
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
  log: InitialStateLog;
}
