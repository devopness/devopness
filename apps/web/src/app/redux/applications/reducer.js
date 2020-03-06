/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

import last from 'lodash/last'

export const initialState = {
  applications: {
    data: [],
    error: null,
    success: null,
    loading: true,
  },
  openedApplication: null
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.UPSERT_APPLICATION:
    case actions.FETCH_APPLICATIONS:
    case actions.DELETE_APPLICATIONS:
      return {
        applications: {
          ...state.applications,
          loading: true,
        },
        openedApplication: {
          ...state.openedApplication
        }
      }

    case actions.UPSERT_APPLICATION_ERROR:
    case actions.FETCH_APPLICATIONS_ERROR:
    case actions.DELETE_APPLICATIONS_ERROR:
      return {
        applications: {
          ...state.applications,
          error: action.payload,
          loading: false,
        },
        openedApplication: {
          ...state.openedApplication
        }
      }

    case actions.FETCH_APPLICATIONS_DONE:
      return {
        applications: {
          ...state.applications,
          data: action.payload,
          loading: false,
        },
        openedApplication: {
          ...state.openedApplication
        }
      }

    case actions.DELETE_APPLICATIONS_DONE:
      return {
        applications: {
          ...state.applications,
          data: state.applications.data
            .filter(applications => applications.id !== action.payload),
          loading: false,
          success: 'Key successfully deleted'
        },
        openedApplication: {
          ...initialState.openedApplication
        }
      }

    case actions.UPSERT_APPLICATION_DONE:
      return {
        applications: {
          ...state.applications,
          data: [
            ...state.applications.data,
            action.payload,
          ],
          loading: false,
          success: 'Adding new application, please wait',
        },
        openedApplication: {
          ...state.openedApplication
        }
      }

    case actions.RESET_APPLICATIONS_ERROR:
      return {
        applications: {
          ...state.applications,
          error: null,
        },
        openedApplication: {
          ...state.openedApplication
        }
      }

    case actions.RESET_APPLICATIONS_SUCCESS:
      return {
        applications: {
          ...state.applications,
          success: null,
        },
        openedApplication: {
          ...state.openedApplication
        }
      }

    case actions.SELECT_APPLICATION:
      return {
        applications: {
          ...state.applications,
          success: null,
        },
        openedApplication: {
          ...state.selectApplication,
          ...last(
            state.applications.data
              .filter(app => {
                const filteredApp = app.id === parseInt(action.payload)
                return filteredApp
              }
              ))
        }
      }

    default:
      return state
  }
}
