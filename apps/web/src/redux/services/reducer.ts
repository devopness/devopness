/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../helpers/redux'
import { GenericData, GenericDataList } from '../type'

import * as actions from './constants'

export interface InitialStateServices {
  services: GenericDataList<SdkModels.Service>,
  openedService: GenericData<SdkModels.Service>,
  actions: GenericData<SdkModels.Service>,
  actionStepLog: {
    status: GenericData<SdkModels.Log>,
    reload: GenericData<SdkModels.Log>,
    restart: GenericData<SdkModels.Log>,
  },
}

export const initialState: InitialStateServices = {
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
    data: null,
    error: null,
    success: null,
    loading: false
  },
  actionStepLog: {
    status: {
      data: null,
      error: null,
      success: null,
      loading: false
    },
    reload: {
      data: null,
      error: null,
      success: null,
      loading: false
    },
    restart: {
      data: null,
      error: null,
      success: null,
      loading: false
    },
  },
}

export default (state: InitialStateServices = initialState, action: CreateActionProps) => {
  switch (action.type) {
    case actions.FETCH_SERVICE_BY_ID:
      return {
        ...state,
        openedService: {
          ...state.openedService,
          loading: true
        }
      }

    case actions.FETCH_SERVICE_BY_ID_DONE:
      return {
        ...state,
        openedService: {
          ...state.openedService,
          data: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_SERVICE_BY_ID_ERROR:
      return {
        ...state,
        openedService: {
          ...state.openedService,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_SERVICES_BY_PROJECT_ID:
      return {
        ...state,
        services: {
          ...state.services,
          loading: true,
        }
      }

    case actions.FETCH_SERVICES_BY_PROJECT_ID_DONE:
      return {
        ...state,
        services: {
          ...state.services,
          data: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_SERVICES_BY_PROJECT_ID_ERROR:
      return {
        ...state,
        services: {
          ...state.services,
          error: action.payload,
          loading: false,
        }
      }

    case actions.DELETE_SERVICE_BY_ID:
      return {
        ...state,
        services: {
          ...state.services,
          loading: true,
        }
      }

    case actions.DELETE_SERVICE_BY_ID_DONE:
      return {
        ...state,
        services: {
          ...state.services,
          success: 'Service successfully deleted',
          loading: false
        }
      }

    case actions.DELETE_SERVICE_BY_ID_ERROR:
      return {
        ...state,
        services: {
          ...state.services,
          error: action.payload,
        }
      }

    case actions.ADD_SERVICES_TO_PROJECT:
      return {
        ...state,
        services: {
          ...state.services,
          loading: true,
        }
      }

    case actions.ADD_SERVICES_TO_PROJECT_DONE:
      return {
        ...state,
        services: {
          ...state.services,
          success: 'Service successfully created',
          loading: false,
        }
      }

    case actions.ADD_SERVICES_TO_PROJECT_ERROR:
      return {
        ...state,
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
        ...state,
        actions: {
          ...state.actions,
          loading: true,
        }
      }

    case actions.RELOAD_SERVICE_BY_ID_DONE:
    case actions.RESTART_SERVICE_BY_ID_DONE:
    case actions.UPDATE_STATUS_SERVICE_BY_ID_DONE:
      return {
        ...state,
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
        ...state,
        actions: {
          ...state.actions,
          error: action.payload,
          loading: false,
        }
      }

    case actions.SERVICE_ACTION_STATUS_STEP_LOG:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          status: {
            loading: true,
          }
        }
      }

    case actions.SERVICE_ACTION_STATUS_STEP_LOG_DONE:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          status: {
            data: action.payload,
            loading: false,
          }
        }
      }

    case actions.SERVICE_ACTION_STATUS_STEP_LOG_ERROR:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          status: {
            error: action.payload,
            loading: false,
          }
        }
      }

    case actions.SERVICE_ACTION_RELOAD_STEP_LOG:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          reload: {
            loading: true,
          }
        }
      }

    case actions.SERVICE_ACTION_RELOAD_STEP_LOG_DONE:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          reload: {
            data: action.payload,
            loading: false,
          }
        }
      }

    case actions.SERVICE_ACTION_RELOAD_STEP_LOG_ERROR:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          reload: {
            error: action.payload,
            loading: false,
          }
        }
      }

    case actions.SERVICE_ACTION_RESTART_STEP_LOG:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          restart: {
            loading: true,
          }
        }
      }

    case actions.SERVICE_ACTION_RESTART_STEP_LOG_DONE:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          restart: {
            data: action.payload,
            loading: false,
          }
        }
      }

    case actions.SERVICE_ACTION_RESTART_STEP_LOG_ERROR:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          restart: {
            error: action.payload,
            loading: false,
          }
        }
      }

    case actions.RESET_SERVICE_ACTIONS_STEP_LOG_DATA:
      return {
        ...state,
        actionStepLog: initialState.actionStepLog
      }

    case actions.RESET_SERVICE_ACTIONS:
      return {
        ...state,
        actions: initialState.actions
      }

    case actions.RESET_SERVICES_DATA:
      return {
        ...state,
        services: initialState.services
      }

    case actions.RESET_SERVICE_DATA:
      return {
        ...state,
        openedService: initialState.openedService
      }

    default:
      return state
  }
}
