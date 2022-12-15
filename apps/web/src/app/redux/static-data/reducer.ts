/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'

import * as actions from './constants'

export interface InitialState {
  staticData: {
    applications: {
      deployment_steps: Array<SdkModels.DeploymentDefaultStep> | null
      language_runtimes: Array<SdkModels.LanguageRuntime> | null
    }
    cronjobs: {
      frequencies: Array<SdkModels.StaticCronJobFrequency> | null
    }
    environments: {
      types: Array<SdkModels.EnvironmentOptionType> | null
    }
    services: {
      types: Array<SdkModels.StaticServiceType> | null
    }
    cloudProviders: {
      providers: Array<SdkModels.CloudProvider> | null
      service: SdkModels.CloudProviderService | null
      regions: Array<SdkModels.CloudInstanceRelation> | null
    }
    permissions: Array<SdkModels.PermissionRelation> | null
    error: Record<string, any> | null
    success: Record<string, any> | null
    loading: boolean
  }
}

export const initialState: InitialState = {
  staticData: {
    applications: {
      deployment_steps: null,
      language_runtimes: null,
    },
    cronjobs: {
      frequencies: null,
    },
    environments: {
      types: null,
    },
    services: {
      types: null,
    },
    cloudProviders: {
      providers: null,
      service: null,
      regions: null,
    },
    permissions: null,
    error: null,
    success: null,
    loading: false,
  },
}

export interface ActionProps {
  type: string
  payload: any
}

export default (state = initialState, action: ActionProps): InitialState => {
  switch (action.type) {
    case actions.FETCH_APPLICATION_OPTIONS:
    case actions.FETCH_CRONJOB_OPTIONS:
    case actions.FETCH_ENVIRONMENT_OPTIONS:
    case actions.FETCH_SERVICE_OPTIONS:
    case actions.FETCH_CLOUD_PROVIDERS:
    case actions.FETCH_CLOUD_PROVIDERS_SERVICE:
    case actions.FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS:
    case actions.FETCH_PERMISSIONS:
      return {
        staticData: {
          ...state.staticData,
          loading: true,
        },
      }

    case actions.FETCH_APPLICATION_OPTIONS_SUCCESS:
      return {
        staticData: {
          ...state.staticData,
          applications: {
            deployment_steps: action.payload.deployment_steps,
            language_runtimes: action.payload.language_runtimes,
          },
          success: null,
          loading: false,
        },
      }

    case actions.FETCH_CRONJOB_OPTIONS_SUCCESS:
      return {
        staticData: {
          ...state.staticData,
          cronjobs: {
            frequencies: action.payload.frequencies,
          },
          success: null,
          loading: false,
        },
      }

    case actions.FETCH_ENVIRONMENT_OPTIONS_SUCCESS:
      return {
        staticData: {
          ...state.staticData,
          environments: {
            types: action.payload.types,
          },
          success: null,
          loading: false,
        },
      }

    case actions.FETCH_SERVICE_OPTIONS_SUCCESS:
      return {
        staticData: {
          ...state.staticData,
          services: {
            types: action.payload.types,
          },
          success: null,
          loading: false,
        },
      }

    case actions.FETCH_CLOUD_PROVIDERS_SUCCESS:
      return {
        staticData: {
          ...state.staticData,
          cloudProviders: {
            ...state.staticData.cloudProviders,
            providers: action.payload,
          },
          success: null,
          loading: false,
        },
      }

    case actions.FETCH_CLOUD_PROVIDERS_SERVICE_SUCCESS:
      return {
        staticData: {
          ...state.staticData,
          cloudProviders: {
            ...state.staticData.cloudProviders,
            service: action.payload,
          },
          success: null,
          loading: false,
        },
      }

    case actions.FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS_SUCCESS:
      return {
        staticData: {
          ...state.staticData,
          cloudProviders: {
            ...state.staticData.cloudProviders,
            regions: action.payload,
          },
          success: null,
          loading: false,
        },
      }

    case actions.FETCH_PERMISSIONS_SUCCESS:
      return {
        staticData: {
          ...state.staticData,
          permissions: action.payload,
          success: null,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATION_OPTIONS_ERROR:
    case actions.FETCH_SERVICE_OPTIONS_ERROR:
    case actions.FETCH_CLOUD_PROVIDERS_ERROR:
    case actions.FETCH_CLOUD_PROVIDERS_SERVICE_ERROR:
    case actions.FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS_ERROR:
    case actions.FETCH_PERMISSIONS_ERROR:
      return {
        staticData: {
          ...state.staticData,
          error: action.payload,
          loading: false,
        },
      }

    case actions.RESET_OPTIONS:
      return {
        staticData: initialState.staticData,
      }

    default:
      return state
  }
}
