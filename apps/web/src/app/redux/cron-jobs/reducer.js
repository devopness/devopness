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
  openedCronJob: {
    data: null
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_CRON_JOBS:
    case actions.FETCH_CRON_JOBS_BY_PROJECT_ID:
    case actions.FETCH_CRON_JOBS_BY_ID:
    case actions.DELETE_CRON_JOBS:
      return {
        cronJobs: {
          ...state.cronJobs,
          loading: true,
        },
        openedCronJob: {
          ...state.openedCronJob
        }
      }

    case actions.SET_CRON_JOBS:
      return {
        cronJobs: {
          ...state.cronJobs,
          data: action.payload
        },
        openedCronJob: {
          ...state.openedCronJob
        }
      }

    case actions.ADD_CRON_JOBS_ERROR:
    case actions.FETCH_CRON_JOBS_BY_PROJECT_ID_ERROR:
    case actions.DELETE_CRON_JOBS_ERROR:
    case actions.FETCH_CRON_JOBS_BY_ID_ERROR:
      return {
        cronJobs: {
          ...state.cronJobs,
          error: action.payload,
          loading: false,
        },
        openedCronJob: {
          ...state.openedCronJob
        }
      }

    case actions.FETCH_CRON_JOBS_BY_PROJECT_ID_DONE:
      return {
        cronJobs: {
          ...state.cronJobs,
          data: action.payload,
          loading: false,
        },
        openedCronJob: {
          ...state.openedCronJob
        }
      }

    case actions.FETCH_CRON_JOBS_BY_ID_DONE:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          loading: false,
          success: null
        },
        openedCronJob: {
          data: action.payload,
        }
      }

    case actions.DELETE_CRON_JOBS_DONE:
      return {
        cronJobs: {
          ...state.cronJobs,
          data: state.cronJobs.data
            ?.filter(cronJob => {
              return (cronJob.id !== parseInt(action.payload))
            }),
          loading: false,
          success: 'Cron successfully deleted'
        },
        openedCronJob: {
          ...state.openedCronJob
        }
      }

    case actions.ADD_CRON_JOBS_DONE:
      return {
        cronJobs: {
          ...state.cronJobs,
          loading: false,
          success: 'Adding new cron job, please wait',
        },
        openedCronJob: {
          ...state.openedCronJob
        }
      }

    case actions.RESET_CRON_JOBS_ERROR:
      return {
        cronJobs: {
          ...state.cronJobs,
          error: null,
        },
        openedCronJob: {
          ...state.openedCronJob
        }
      }

    case actions.RESET_CRON_JOBS_SUCCESS:
      return {
        cronJobs: {
          ...state.cronJobs,
          success: null,
        },
        openedCronJob: {
          ...state.openedCronJob
        }
      }

    case actions.RESET_CRON_JOBS_DATA:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          data: null,
          success: null,
        },
        openedCronJob: {
          data: null
        }
      }

    default:
      return state
  }
}
