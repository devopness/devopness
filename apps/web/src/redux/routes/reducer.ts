import * as actions from './constants'
import type { CreateActionProps } from 'src/helpers/redux'

export interface Params {
  actionId?: string
  credentialId?: string
  projectId?: string
  applicationId?: string
  environmentId?: string
  networkRuleId?: string
  cronJobId?: string
  daemonId?: string
  serviceId?: string
  serverId?: string
  sshKeyId?: string
  configFileId?: string
  sourceProviderId?: string
  resourceId?: string
  pipelineId?: string
  teamId?: string
  roleId?: string
  variableId?: string
  resource?: string
  resourceType?: string
  collectionId?: string
  collection?: string
  subResourceType?: string
  subResourceId?: string
  childSubResourceType?: string
  childSubResourceId?: string
  networkId?: string
  subnetId?: string
}
export interface InitialStateRoutes {
  routes: {
    params: Params | null
  }
}

export const initialState: InitialStateRoutes = {
  routes: {
    params: null,
  },
}

export default (
  state: InitialStateRoutes = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.SET_PATH:
      return {
        routes: {
          ...state.routes,
          params: action.payload,
        },
      }

    default:
      return state
  }
}
