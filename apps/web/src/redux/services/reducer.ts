/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels, ApiResponse } from '@devopness/sdk-js'
import { CreateActionProps } from '../../app/helpers/redux'

import * as actions from './constants'

export interface InitialState {
  services: {
    data: SdkModels.Service[];
    error: SdkModels.ApiError | null;
    success: ApiResponse<SdkModels.Service> | string | null;
    loading: boolean;
  },
  openedService: {
    data: SdkModels.Service | null;
    error: SdkModels.ApiError | null;
    success: string | null;
    loading: boolean;
  },
  actions: {
    error: SdkModels.ApiError | null;
    success: string | null;
    loading: boolean;
  },
}

export const initialState: InitialState = {
  services: {
    data: [],
    error: null,
    success: null,
    loading: false,
  },
  openedService: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  actions: {
    error: null,
    success: null,
    loading: false
  },
}

export default (state = initialState, action: CreateActionProps) => {
  switch (action.type) {
    case actions.FETCH_SERVICE_BY_ID:
      return {
        services: {
          ...state.services,
        },
        actions: {
          ...state.actions,
        },
        openedService: {
          ...state.openedService,
          loading: true
        }
      }

    case actions.DELETE_SERVICE_BY_ID:
      return {
        openedService: {
          ...state.openedService,
        },
        actions: {
          ...state.actions,
        },
        services: {
          ...state.services,
          loading: true,
        }
      }

    case actions.FETCH_SERVICES_BY_PROJECT_ID:
    case actions.ADD_SERVICES_TO_PROJECT:
      return {
        openedService: {
          ...state.openedService,
        },
        actions: {
          ...state.actions,
        },
        services: {
          ...state.services,
          loading: true,
        }
      }

    case actions.FETCH_SERVICE_BY_ID_DONE:
      return {
        actions: {
          ...state.actions,
        },
        services: {
          ...state.services,
          loading: true,
        },
        openedService: {
          ...state.openedService,
          data: action.payload,
          loading: false,
        }
      }

    case actions.SET_SERVICES:
    case actions.FETCH_SERVICES_BY_PROJECT_ID_DONE:
      return {
        openedService: {
          ...state.openedService,
        },
        actions: {
          ...state.actions,
        },
        services: {
          ...state.services,
          data: action.payload,
          loading: false,
        }
      }

    case actions.DELETE_SERVICE_BY_ID_DONE:
      return {
        openedService: {
          ...state.openedService,
        },
        actions: {
          ...state.actions,
        },
        services: {
          ...state.services,
          success: 'Service successfully deleted',
          loading: false
        }
      }

    case actions.ADD_SERVICES_TO_PROJECT_DONE:
      return {
        openedService: {
          ...state.openedService,
        },
        actions: {
          ...state.actions,
        },
        services: {
          ...state.services,
          success: 'Service successfully created',
          loading: false,
        }
      }

    case actions.DELETE_SERVICE_BY_ID_ERROR:
      return {
        openedService: {
          ...state.openedService,
        },
        actions: {
          ...state.actions,
        },
        services: {
          ...state.services,
          error: action.payload,
        }
      }

    case actions.FETCH_SERVICE_BY_ID_ERROR:
      return {
        actions: {
          ...state.actions,
        },
        services: {
          ...state.services,
        },
        openedService: {
          ...state.openedService,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_SERVICES_BY_PROJECT_ID_ERROR:
    case actions.ADD_SERVICES_TO_PROJECT_ERROR:
      return {
        openedService: {
          ...state.openedService,
        },
        actions: {
          ...state.actions,
        },
        services: {
          ...state.services,
          error: action.payload,
          loading: false,
        }
      }

    case actions.RELOAD_SERVICE_BY_ID:
    case actions.RESTART_SERVICE_BY_ID:
    case actions.UPDATE_STATUS_SERVICE_BY_ID:
      return {
        openedService: {
          ...state.openedService,
        },
        services: {
          ...state.services,
        },
        actions: {
          ...state.actions,
          loading: true,
        }
      }

    case actions.RELOAD_SERVICE_BY_ID_DONE:
    case actions.RESTART_SERVICE_BY_ID_DONE:
    case actions.UPDATE_STATUS_SERVICE_BY_ID_DONE:
      return {
        openedService: {
          ...state.openedService,
        },
        services: {
          ...state.services,
        },
        actions: {
          ...state.actions,
          success: 'Successful',
          loading: false,
        }
      }

    case actions.RELOAD_SERVICE_BY_ID_ERROR:
    case actions.RESTART_SERVICE_BY_ID_ERROR:
    case actions.UPDATE_STATUS_SERVICE_BY_ID_ERROR:
      return {
        openedService: {
          ...state.openedService,
        },
        services: {
          ...state.services,
        },
        actions: {
          ...state.actions,
          error: action.payload,
          loading: false,
        }
      }

    case actions.RESET_SERVICES_DATA:
      return initialState

    case actions.RESET_SERVICE_ACTIONS:
      return {
        openedService: {
          ...state.openedService,
        },
        services: {
          ...state.services,
        },
        actions: {
          error: null,
          success: null,
          loading: false
        }
      }

    default:
      return state
  }
}
