/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  applications: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  openedApplication: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  frameworks: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_APPLICATIONS:
    case actions.FETCH_LIST_ENVIRONMENT_APPLICATIONS:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: true,
        },
      }

    case actions.FETCH_APPLICATIONS_DONE:
    case actions.FETCH_LIST_ENVIRONMENT_APPLICATIONS_DONE:
      return {
        ...state,
        applications: {
          ...state.applications,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATIONS_ERROR:
    case actions.FETCH_LIST_ENVIRONMENT_APPLICATIONS_ERROR:
      return {
        ...state,
        applications: {
          ...state.applications,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATION_BY_ID:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          loading: true,
        },
      }

    case actions.FETCH_APPLICATION_BY_ID_DONE:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          data: action.payload.data,
          loading: false
        }
      }

    case actions.FETCH_APPLICATION_BY_ID_ERROR:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          error: action.payload,
          loading: false,
        },
      }

    case actions.ADD_APPLICATION:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: true,
        },
      }

    case actions.ADD_APPLICATION_DONE:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: false,
          success: 'Application added to project! Now you may configure pipelines and variable or just deploy it!'
        }
      }

    case actions.ADD_APPLICATION_ERROR:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: false,
          error: action.payload,
        },
      }

    case actions.DELETE_APPLICATION:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: true,
        },
      }

    case actions.DELETE_APPLICATION_DONE:
      return {
        ...state,
        applications: {
          ...state.applications,
          actionId: action.payload.actionId,
          success: 'Application successfully deleted',
          loading: false,
        },
      }

    case actions.DELETE_APPLICATION_ERROR:
      return {
        ...state,
        applications: {
          ...state.applications,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATION_FRAMEWORKS:
      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          loading: true,
        },
      }

    case actions.FETCH_APPLICATION_FRAMEWORKS_DONE:
      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          data: action.payload.data,
          loading: false,
        }
      }

    case actions.FETCH_APPLICATION_FRAMEWORKS_ERROR:
      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          error: action.payload,
          loading: false,
        },
      }

    case actions.UPDATE_APPLICATION:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          loading: true,
        },
      }

    case actions.UPDATE_APPLICATION_DONE:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          success: 'Application changes was saved! Deploy it to apply the changes online!',
          loading: false,
        },
      }

    case actions.UPDATE_APPLICATION_ERROR:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          error: action.payload,
          loading: false,
        },
      }

    case actions.RESET_APPLICATIONS_DATA:
      return {
        ...state,
        applications: initialState.applications
      }

    case actions.RESET_APPLICATIONS_SUCCESS:
      return {
        ...state,
        applications: {
          ...state.applications,
          success: null,
        },
      }

    case actions.RESET_APPLICATIONS_ERROR:
      return {
        ...state,
        applications: {
          ...state.applications,
          error: null,
        },
      }

    case actions.RESET_OPENED_APPLICATION_DATA:
      return {
        ...state,
        openedApplication: initialState.openedApplication,
      }

    case actions.RESET_OPENED_APPLICATION_SUCCESS:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          success: null,
        },
      }

    case actions.RESET_OPENED_APPLICATION_ERROR:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          error: null,
        },
      }

    default:
      return state
  }
}
