/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'

import { CreateActionProps } from '../../helpers/redux'
import { GenericData, GenericDataList } from '../type'

import * as actionCreator from './constants'

interface ServerProps extends GenericData<SdkModels.Server> {
  connect_command: string | null;
}

export interface InitialStateServers {
  servers: GenericDataList<SdkModels.Server>,
  openedServer: ServerProps,
}

export const initialState: InitialStateServers = {
  servers: {
    data: null,
    loading: false,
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

export default (state: InitialStateServers = initialState, action: CreateActionProps) => {
  switch (action.type) {
    case actionCreator.FETCH_SERVER_BY_ID:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          loading: true,
        }
      }

    case actionCreator.FETCH_SERVER_BY_ID_DONE:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          data: action.payload,
          loading: false
        }
      }

    case actionCreator.FETCH_SERVER_BY_ID_ERROR:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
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

    case actionCreator.ADD_SERVER:
      return {
        ...state,
        servers: {
          ...state.servers,
          loading: true,
        }
      }

    case actionCreator.ADD_SERVER_DONE:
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

    case actionCreator.ADD_SERVER_ERROR:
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

    case actionCreator.UPDATE_SERVER:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          loading: true,
        },
      }

    case actionCreator.UPDATE_SERVER_DONE:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          success: 'Server connection was redefined!',
          loading: false,
        },
      }

    case actionCreator.UPDATE_SERVER_ERROR:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          error: action.payload,
          loading: false,
        },
      }

    case actionCreator.RESET_SERVERS_DATA:
      return {
        ...state,
        servers: initialState.servers
      }

    case actionCreator.RESET_SERVERS_DONE:
      return {
        ...state,
        servers: {
          ...state.servers,
          success: null,
          loading: false,
        }
      }

    case actionCreator.RESET_SERVERS_ERROR:
      return {
        ...state,
        servers: {
          ...state.servers,
          error: null,
          loading: false,
        }
      }

    case actionCreator.RESET_OPENED_SERVER_DATA:
      return {
        ...state,
        openedServer: initialState.openedServer,
      }

    case actionCreator.RESET_OPENED_SERVER_DONE:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          success: null,
          loading: false,
        }
      }
    case actionCreator.RESET_OPENED_SERVER_ERROR:
      return {
        ...state,
        openedServer: {
          ...state.openedServer,
          error: null,
          loading: false,
        }
      }

    default:
      return state
  }
}
