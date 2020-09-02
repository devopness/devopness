/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  environments: {
    data: null,
    error: null,
    success: null,
    loading: true,
  },
  openedEnvironment: {
    data: null
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_ENVIRONMENTS:
    case actions.UPDATE_ENVIRONMENT:
    case actions.FETCH_ENVIRONMENTS_BY_PROJECT_ID:
    case actions.FETCH_ENVIRONMENTS_BY_ID:
    case actions.DELETE_ENVIRONMENT_BY_ID:
    case actions.LINK_SERVERS:
      return {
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
          success: null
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
          data: action.payload,
        }
      }

    case actions.SET_ENVIRONMENTS:
      return {
        ...state,
        environments: {
          ...state.environments,
          data: action.payload,
        }
      }

    case actions.ADD_ENVIRONMENTS_DONE:
      return {
        ...state,
        environments: {
          ...state.environments,
          loading: false,
          success: 'New environment added, link the servers of your choices.',
        },
        openedEnvironment: {
          data: action.payload,
        }
      }

    case actions.UPDATE_ENVIRONMENT_DONE:
      return {
        ...state,
        environments: {
          ...state.environments,
          loading: true,
          success: 'The environment was update successfully',
        }
      }

    case actions.DELETE_ENVIRONMENT_BY_ID_DONE:
      const environmentsList = state?.environments?.data

      return {
        ...state,
        environments: {
          ...state.environments,
          data: environmentsList?.filter(environment => environment.id !== action.payload),
          loading: false,
          success: 'Environment successfully deleted',
        }
      }

    case actions.LINK_SERVERS_DONE:
      return {
        ...state,
        environments: {
          ...state.environments,
          loading: false,
          success: 'Servers were successfully linked',
        }
      }

    case actions.ADD_ENVIRONMENTS_ERROR:
    case actions.UPDATE_ENVIRONMENT_ERROR:
    case actions.FETCH_ENVIRONMENTS_BY_PROJECT_ID_ERROR:
    case actions.FETCH_ENVIRONMENTS_BY_ID_ERROR:
    case actions.DELETE_ENVIRONMENT_BY_ID_ERROR:
    case actions.LINK_SERVERS_ERROR:
      return {
        ...state,
        environments: {
          ...state.environments,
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
        environments: {
          ...state.environments,
          data: null,
          success: null,
        },
        openedEnvironment: {
          data: null
        }
      }

    default:
      return state
  }
}
