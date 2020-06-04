/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  cronJobs: {
    data: [],
    error: null,
    success: null,
    loading: true,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_CRON_JOBS:
    case actions.FETCH_CRON_JOBS_BY_PROJECT_ID:
    case actions.DELETE_CRON_JOBS:
      return {
        cronJobs: {
          ...state.cronJobs,
          loading: true,
        }
      }

    case actions.SET_CRON_JOBS:
      return {
        cronJobs: {
          ...state.cronJobs,
          data: action.payload
        }
      }

    case actions.ADD_CRON_JOBS_ERROR:
    case actions.FETCH_CRON_JOBS_BY_PROJECT_ID_ERROR:
    case actions.DELETE_CRON_JOBS_ERROR:
      return {
        cronJobs: {
          ...state.cronJobs,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_CRON_JOBS_BY_PROJECT_ID_DONE:
      return {
        cronJobs: {
          ...state.cronJobs,
          data: action.payload,
          loading: false,
        }
      }

    case actions.DELETE_CRON_JOBS_DONE:
      return {
        cronJobs: {
          ...state.cronJobs,
          data: state.cronJobs.data
            .filter(cronJob => cronJob.id !== action.payload),
          loading: false,
          success: 'Cron successfully deleted'
        }
      }

    case actions.ADD_CRON_JOBS_DONE:
      return {
        cronJobs: {
          ...state.cronJobs,
          loading: false,
          success: 'Adding new cron job, please wait',
        }
      }

    case actions.RESET_CRON_JOBS_ERROR:
      return {
        cronJobs: {
          ...state.cronJobs,
          error: null,
        }
      }

    case actions.RESET_CRON_JOBS_SUCCESS:
      return {
        cronJobs: {
          ...state.cronJobs,
          success: null,
        }
      }

    default:
      return state
  }
}
