/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels, ApiResponse } from '@devopness/sdk-js'
import { CreateActionProps } from '../../app/helpers/redux'

import * as actionCreator from './constants'

export interface InitialState {
  servers: {
    data: SdkModels.Server[];
    error: SdkModels.ApiError | null;
    success: ApiResponse<SdkModels.Server> | string | null;
    loading: boolean;
  },
  openedServer: {
    connect_command: string | null;
    data: SdkModels.Server | null;
    error: SdkModels.ApiError | null;
    success: string | null;
    loading: boolean;
  }
}

export const initialState: InitialState = {
  servers: {
    data: [],
    loading: true,
    error: null,
    success: null
  },
  openedServer: {
    connect_command: null,
    data: null,
    loading: false,
    error: null,
    success: null
  }
}

export default (state = initialState, action: CreateActionProps) => {
  switch (action.type) {
    case actionCreator.FETCH_SERVER_BY_ID:
      return {
        ...state,
        servers: {
          ...state.servers,
          loading: true,
        }
      }

    case actionCreator.FETCH_SERVER_BY_ID_DONE:
      return {
        ...state,
        openedServer: {
          data: action.payload,
          loading: false
        }
      }

    case actionCreator.FETCH_SERVER_BY_ID_ERROR:
      return {
        ...state,
        openedServer: {
          error: action.payload,
          loading: false
        }
      }

    case actionCreator.FETCH_SERVERS_BY_PROJECT_ID:
      return {
        ...state,
        servers: {
          ...state.servers,
          loading: true,
        }
      }

    case actionCreator.FETCH_SERVERS_BY_PROJECT_ID_DONE:
      return {
        ...state,
        servers: {
          ...state.servers,
          data: action.payload,
          loading: false,
        },
      }

    case actionCreator.FETCH_SERVERS_BY_PROJECT_ID_ERROR:
      return {
        ...state,
        servers: {
          ...state.servers,
          error: action.payload,
          loading: false,
        }
      }

    case actionCreator.CREATE_SERVER:
      return {
        ...state,
        servers: {
          ...state.servers,
          loading: true,
        }
      }

    case actionCreator.CREATE_SERVER_DONE:
      return {
        servers: {
          ...state.servers,
          loading: false,
          success: 'Server successfuly created'
        },
        openedServer: {
          ...state.openedServer,
          data: action.payload,
          loading: false,
        }
      }

    case actionCreator.CREATE_SERVER_ERROR:
      const contentError = action.payload
        ? { error: action.payload }
        : {}

      return {
        ...state,
        servers: {
          ...state.servers,
          ...contentError,
          loading: false
        }
      }

    case actionCreator.FETCH_CONNECTION_COMMAND:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          loading: true,
        },
      }

    case actionCreator.FETCH_CONNECTION_COMMAND_DONE:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          connect_command: action.payload?.connect_command,
          loading: false,
        },
      }

    case actionCreator.FETCH_CONNECTION_COMMAND_ERROR:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          error: action.payload,
          loading: false,
        },
      }

    case actionCreator.SET_SERVERS:
      return {
        ...state,
        servers: {
          ...state.servers,
          data: action.payload,
          loading: false,
        }
      }

    case actionCreator.RESET_SERVERS:
      return {
        ...state,
        servers: initialState.servers
      }

    case actionCreator.RESET_OPENED_SERVER:
      return {
        ...state,
        openedServer: initialState.openedServer,
      }

    default:
      return state
  }
}
