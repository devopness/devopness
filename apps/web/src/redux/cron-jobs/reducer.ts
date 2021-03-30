import * as actions from './constants'

import { GenericData, GenericDataList } from '../type'

import { CreateActionProps } from '../../helpers/redux'
import { SdkModels } from '@devopness/sdk-js'

export interface InitialStateCronJob {
  cronJobs: GenericDataList<SdkModels.CronJob>
  openedCronJob: GenericData<SdkModels.CronJob>
}
export const initialState = {
  cronJobs: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
  openedCronJob: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (
  state: InitialStateCronJob = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.FETCH_CRON_JOBS_BY_PROJECT_ID:
    case actions.FETCH_LIST_ENVIRONMENT_CRON_JOBS:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          loading: true,
        },
      }

    case actions.FETCH_CRON_JOBS_BY_PROJECT_ID_DONE:
    case actions.FETCH_LIST_ENVIRONMENT_CRON_JOBS_DONE:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_CRON_JOBS_BY_PROJECT_ID_ERROR:
    case actions.FETCH_LIST_ENVIRONMENT_CRON_JOBS_ERROR:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_CRON_JOBS_BY_ID:
      return {
        ...state,
        openedCronJob: {
          ...state.openedCronJob,
          loading: true,
        },
      }

    case actions.FETCH_CRON_JOBS_BY_ID_DONE:
      return {
        ...state,
        openedCronJob: {
          ...state.openedCronJob,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_CRON_JOBS_BY_ID_ERROR:
      return {
        ...state,
        openedCronJob: {
          ...state.openedCronJob,
          error: action.payload,
          loading: false,
        },
      }

    case actions.ADD_CRON_JOBS:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          loading: true,
        },
      }

    case actions.ADD_CRON_JOBS_DONE:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          actionId: action.payload.actionId,
          success: 'Adding new cron job, please wait.',
          loading: false,
        },
      }

    case actions.ADD_CRON_JOBS_ERROR:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          error: action.payload,
          loading: false,
        },
      }

    case actions.UPDATE_CRON_JOB:
      return {
        ...state,
        openedCronJob: {
          ...state.openedCronJob,
          success: null,
          loading: true,
        },
      }

    case actions.UPDATE_CRON_JOB_DONE:
      return {
        ...state,
        openedCronJob: {
          ...state.openedCronJob,
          actionId: action.payload.actionId,
          success: 'Updating cron job, please wait.',
          loading: false,
        },
      }

    case actions.UPDATE_CRON_JOB_ERROR:
      return {
        ...state,
        openedCronJob: {
          ...state.openedCronJob,
          error: action.payload,
          loading: false,
        },
      }

    case actions.DELETE_CRON_JOBS:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          loading: true,
        },
      }

    case actions.DELETE_CRON_JOBS_DONE:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          actionId: action.payload.actionId,
          success: 'Removing cron job, wait.',
          loading: false,
        },
      }

    case actions.DELETE_CRON_JOBS_ERROR:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          error: action.payload,
          loading: false,
        },
      }

    case actions.RESET_CRON_JOBS_ERROR:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          error: null,
        },
      }

    case actions.RESET_CRON_JOBS_SUCCESS:
      return {
        ...state,
        cronJobs: {
          ...state.cronJobs,
          success: null,
        },
      }

    case actions.RESET_CRON_JOBS_DATA:
      return {
        ...state,
        cronJobs: initialState.cronJobs,
      }

    case actions.RESET_OPENED_CRON_JOB_ERROR:
      return {
        ...state,
        openedCronJob: {
          ...state.openedCronJob,
          error: null,
        },
      }

    case actions.RESET_OPENED_CRON_JOB_SUCCESS:
      return {
        ...state,
        openedCronJob: {
          ...state.openedCronJob,
          success: null,
        },
      }

    case actions.RESET_OPENED_CRON_JOB_DATA:
      return {
        ...state,
        openedCronJob: initialState.openedCronJob,
      }

    default:
      return state
  }
}
