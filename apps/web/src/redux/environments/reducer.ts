/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../app/helpers/redux'
import { GenericData, GenericDataList } from '../type'

import * as actions from './constants'

export interface InitialStateEnvironment {
  environments: GenericDataList<SdkModels.Environment>,
  openedEnvironment: GenericData<SdkModels.Environment>,
}

export const initialState: InitialStateEnvironment = {
  environments: {
    data: null,
    error: null,
    success: null,
    loading: true,
  },
  openedEnvironment: {
    data: null,
    error: null,
    success: null,
    loading: true,
  }
}

export default (state: InitialStateEnvironment = initialState, action: CreateActionProps) => {
  switch (action.type) {
    case actions.FETCH_ENVIRONMENTS_BY_PROJECT_ID:
      return {
        ...state,
        environments: {
          ...state.environments,
          loading: true,
        },
        openedEnvironment: {
          ...state.openedEnvironment
        }
      }

    case actions.FETCH_ENVIRONMENTS_BY_PROJECT_ID_DONE:
      return {
        ...state,
        environments: {
          ...state.environments,
          data: action.payload,
          loading: false,
        },
        openedEnvironment: {
          ...state.openedEnvironment
        }
      }

    case actions.FETCH_ENVIRONMENTS_BY_PROJECT_ID_ERROR:
      return {
        ...state,
        environments: {
          ...state.environments,
          loading: false,
        },
        openedEnvironment: {
          ...state.openedEnvironment
        }
      }

    case actions.FETCH_ENVIRONMENTS_BY_ID:
      return {
        ...state,
        environments: {
          ...state.environments
        },
        openedEnvironment: {
          ...state.openedEnvironment,
          loading: true,
        }
      }

    case actions.FETCH_ENVIRONMENTS_BY_ID_DONE:
      return {
        ...state,
        environments: {
          ...state.environments,
          loading: false,
          success: null
        },
        openedEnvironment: {
          ...state.openedEnvironment,
          data: action.payload,
        }
      }

    case actions.FETCH_ENVIRONMENTS_BY_ID_ERROR:
      return {
        ...state,
        environments: {
          ...state.environments
        },
        openedEnvironment: {
          ...state.openedEnvironment,
          error: action.payload,
          loading: false,
        }
      }

    case actions.LINK_SERVERS:
      return {
        ...state,
        environments: {
          ...state.environments,
          loading: true,
        },
        openedEnvironment: {
          ...state.openedEnvironment
        }
      }

    case actions.LINK_SERVERS_DONE:
      return {
        ...state,
        environments: {
          ...state.environments,
          loading: false,
          success: 'Servers were successfully linked',
        },
        openedEnvironment: {
          ...state.openedEnvironment
        }
      }

    case actions.LINK_SERVERS_ERROR:
      return {
        ...state,
        environments: {
          ...state.environments,
          error: action.payload,
          loading: false,
        },
        openedEnvironment: {
          ...state.openedEnvironment
        }
      }

    case actions.DELETE_ENVIRONMENT_BY_ID:
      return {
        ...state,
        environments: {
          ...state.environments,
          loading: true
        },
        openedEnvironment: {
          ...state.openedEnvironment,
          loading: true
        }
      }

    case actions.DELETE_ENVIRONMENT_BY_ID_DONE:
      return {
        ...state,
        environments: {
          ...state.environments,
          data: state.environments.data
            ?.filter(environment => (environment.id !== action.payload)),
          loading: false,
          success: 'Environment successfully deleted',
        },
        openedEnvironment: {
          ...state.openedEnvironment,
          data: null,
          loading: false,
        }
      }

    case actions.DELETE_ENVIRONMENT_BY_ID_ERROR:
      return {
        ...state,
        environments: {
          ...state.environments,
          error: action.payload,
          loading: false,
        },
        openedEnvironment: {
          ...state.openedEnvironment,
          error: action.payload,
          loading: false
        }
      }

    case actions.ADD_ENVIRONMENTS:
      return {
        ...state,
        openedEnvironment: {
          ...state.openedEnvironment,
          loading: true
        }
      }

    case actions.ADD_ENVIRONMENTS_DONE:
      return {
        ...state,
        openedEnvironment: {
          ...state.openedEnvironment,
          data: action.payload,
          success: 'New environment added, link the servers of your choices.',
          loading: false
        }
      }

    case actions.ADD_ENVIRONMENTS_ERROR:
      return {
        ...state,
        openedEnvironment: {
          ...state.openedEnvironment,
          error: action.payload,
          loading: false
        }
      }

    case actions.UPDATE_ENVIRONMENT:
      return {
        ...state,
        openedEnvironment: {
          ...state.openedEnvironment,
          success: null,
          loading: true,
        }
      }

    case actions.UPDATE_ENVIRONMENT_DONE:
      return {
        ...state,
        openedEnvironment: {
          ...state.openedEnvironment,
          loading: false,
          success: 'The environment was update successfully',
        }
      }

    case actions.UPDATE_ENVIRONMENT_ERROR:
      return {
        ...state,
        openedEnvironment: {
          ...state.openedEnvironment,
          error: action.payload,
          loading: false,
        }
      }

    case actions.RESET_ENVIRONMENTS_ERROR:
      return {
        ...state,
        environments: {
          ...state.environments,
          error: null,
        }
      }

    case actions.RESET_ENVIRONMENTS_SUCCESS:
      return {
        ...state,
        environments: {
          ...state.environments,
          success: null,
        }
      }

    case actions.RESET_ENVIRONMENTS_DATA:
      return {
        ...state,
        environments: initialState.environments,
      }

    case actions.RESET_ENVIRONMENT_ERROR:
      return {
        ...state,
        openedEnvironment: {
          ...state.openedEnvironment,
          error: null,
        }
      }

    case actions.RESET_ENVIRONMENT_SUCCESS:
      return {
        ...state,
        openedEnvironment: {
          ...state.openedEnvironment,
          success: null,
        }
      }

    case actions.RESET_ENVIRONMENT_DATA:
      return {
        ...state,
        openedEnvironment: initialState.openedEnvironment
      }

    default:
      return state
  }
}
