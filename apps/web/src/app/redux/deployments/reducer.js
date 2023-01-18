/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  projectDeployments: {
    data: null,
    error: null,
    success: null,
    loading: false,
    senderPath: '',
  },
  applicationDeployments: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  openedDeployment: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  actionStepLog: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_DEPLOYMENTS_BY_PROJECT_ID:
      return {
        ...state,
        projectDeployments: {
          ...state.projectDeployments,
          loading: true,
        },
      }

    case actions.FETCH_DEPLOYMENTS_BY_PROJECT_ID_DONE:
      return {
        ...state,
        projectDeployments: {
          ...state.projectDeployments,
          data: action.payload.data,
          loading: false,
        }
      }

    case actions.FETCH_DEPLOYMENTS_BY_PROJECT_ID_ERROR:
      return {
        ...state,
        projectDeployments: {
          ...state.projectDeployments,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_DEPLOYMENTS_BY_APP_ID:
      return {
        ...state,
        applicationDeployments: {
          ...state.applicationDeployments,
          loading: true,
        },
      }

    case actions.FETCH_DEPLOYMENTS_BY_APP_ID_DONE:
      return {
        ...state,
        applicationDeployments: {
          ...state.applicationDeployments,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_DEPLOYMENTS_BY_APP_ID_ERROR:
      return {
        ...state,
        applicationDeployments: {
          ...state.applicationDeployments,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_DEPLOYMENT:
      return {
        ...state,
        openedDeployment: {
          ...state.openedDeployment,
          loading: true,
        },
      }

    case actions.FETCH_DEPLOYMENT_DONE:
      return {
        ...state,
        openedDeployment: {
          ...state.openedDeployment,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_DEPLOYMENT_ERROR:
      return {
        ...state,
        openedDeployment: {
          ...state.openedDeployment,
          loading: false,
          error: action.payload,
        },
      }

    case actions.FETCH_DEPLOYMENT_STEP_LOG:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          loading: true,
        },
      }

    case actions.FETCH_DEPLOYMENT_STEP_LOG_DONE:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_DEPLOYMENT_STEP_LOG_ERROR:
      return {
        ...state,
        actionStepLog: {
          ...state.actionStepLog,
          error: action.payload,
          loading: false,
        },
      }

    case actions.ADD_DEPLOYMENTS:
      return {
        ...state,
        applicationDeployments: {
          ...state.applicationDeployments,
          loading: true,
        },
      }

    case actions.ADD_DEPLOYMENTS_DONE:
      return {
        ...state,
        applicationDeployments: {
          ...state.applicationDeployments,
          actionId: action.payload.actionId,
          success: 'Deployment process initialized, please wait.',
          loading: false,
        }
      }

    case actions.ADD_DEPLOYMENTS_ERROR:
      return {
        ...state,
        applicationDeployments: {
          ...state.applicationDeployments,
          error: action.payload,
          loading: false,
        },
      }

    case actions.RESET_APPLICATION_DEPLOYMENTS_ERROR:
      return {
        ...state,
        applicationDeployments: {
          ...state.applicationDeployments,
          error: null,
        },
      }

    case actions.RESET_APPLICATION_DEPLOYMENTS_DONE:
      return {
        ...state,
        applicationDeployments: {
          ...state.applicationDeployments,
          success: null,
        },
      }

    case actions.RESET_APPLICATION_DEPLOYMENTS:
      return {
        ...state,
        applicationDeployments: initialState.applicationDeployments,
      }

    case actions.RESET_OPENED_DEPLOYMENT_ERROR:
      return {
        ...state,
        openedDeployment: {
          ...state.openedDeployment,
          error: null,
        },
      }

    case actions.RESET_OPENED_DEPLOYMENT_DONE:
      return {
        ...state,
        openedDeployment: {
          ...state.openedDeployment,
          success: null,
        },
      }

    case actions.RESET_OPENED_DEPLOYMENT:
      return {
        ...state,
        openedDeployment: initialState.openedDeployment,
      }

    case actions.RESET_PROJECT_DEPLOYMENTS:
      return {
        ...state,
        projectDeployments: initialState.projectDeployments,
      }

    case actions.RESET_DEPLOYMENT_STEP_LOG:
      return {
        ...state,
        actionStepLog: initialState.actionStepLog,
      }

    default:
      return state
  }
}
