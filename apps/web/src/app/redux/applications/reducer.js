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
    loading: true,
  },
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
        }
      }

    case actions.FETCH_APPLICATIONS_DONE:
      return {
        applications: {
          ...state.applications,
          data: action.payload,
          loading: false,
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
        }
      }

    case actions.RESET_APPLICATIONS_ERROR:
      return {
        applications: {
          ...state.applications,
          error: null,
        }
      }

    case actions.RESET_APPLICATIONS_SUCCESS:
      return {
        applications: {
          ...state.applications,
          success: null,
        }
      }

    default:
      return state
  }
}
