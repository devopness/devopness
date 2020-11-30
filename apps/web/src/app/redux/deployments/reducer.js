/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

import last from 'lodash/last'

export const initialState = {
  projectDeployments: {
    data: null,
    error: null,
    loading: true,
    senderPath: '',
  },
  appDeployments: {
    data: null,
    error: null,
    loading: false,
    success: null
  },
  creatingDeployment: {
    project: '',
    branch: '',
  },
  openedDeployment: {
    data: null,
    error: null,
    loading: false,
  },
  stepLogger: {
    data: null,
    loading: false,
    error: null,
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_DEPLOYMENTS:
    case actions.FETCH_DEPLOYMENTS_BY_PROJECT_ID:
      return {
        ...state,
        projectDeployments: {
          ...state.projectDeployments,
          senderPath: window.location.href,
          loading: true,
        },
        appDeployments: {
          ...state.appDeployments,
          loading: true,
        }
      }

    case actions.FETCH_DEPLOYMENTS_BY_APP_ID:
      return {
        ...state,
        appDeployments: {
          ...state.appDeployments,
          loading: true,
        }
      }

    case actions.FETCH_DEPLOYMENT:
      return {
        ...state,
        openedDeployment: {
          ...state.openedDeployment,
          loading: true,
        }
      }

    case actions.FETCH_DEPLOYMENT_DONE:
      return {
        ...state,
        openedDeployment: {
          ...state.openedDeployment,
          data: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_DEPLOYMENT_ERROR:
      return {
        ...state,
        openedDeployment: {
          ...state.openedDeployment,
          loading: false,
          error: action.payload
        }
      }

    case actions.ADD_DEPLOYMENTS_ERROR:
    case actions.FETCH_DEPLOYMENTS_BY_PROJECT_ID_ERROR:
      if (state.projectDeployments.senderPath === window.location.href) {
        return {
          ...state,
          projectDeployments: {
            ...state.projectDeployments,
            error: action.payload,
            loading: false,
          },
          appDeployments: {
            ...state.appDeployments,
            error: action.payload,
            loading: false,
          }
        }
      }
      return state

    case actions.FETCH_DEPLOYMENTS_BY_APP_ID_ERROR:
      return {
        ...state,
        appDeployments: {
          ...state.appDeployments,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_DEPLOYMENTS_BY_PROJECT_ID_DONE:
      if (state.projectDeployments.senderPath === window.location.href) {
        return {
          ...state,
          projectDeployments: {
            ...state.projectDeployments,
            data: action.payload,
            loading: false,
          }
        }
      }
      return state

    case actions.FETCH_DEPLOYMENTS_BY_APP_ID_DONE:
      return {
        ...state,
        appDeployments: {
          ...state.appDeployments,
          data: action.payload,
          loading: false,
        }
      }

    case actions.ADD_DEPLOYMENTS_DONE:
      return {
        ...state,
        appDeployments: {
          ...state.appDeployments,
          data: action.payload,
          success: 'Deployment process initialized',
          loading: false,
        }
      }

    case actions.RESET_DEPLOYMENTS_ERROR:
      return {
        ...state,
        appDeployments: {
          ...state.appDeployments,
          error: null,
        }
      }

    case actions.RESET_DEPLOYMENTS_SUCCESS:
      return {
        ...state,
        appDeployments: {
          ...state.appDeployments,
          success: null,
        }
      }

    case actions.UPDATE_CREATING_DEPLOYMENT:
      return {
        ...state,
        creatingDeployment: {
          ...state.creatingDeployment,
          ...action.payload,
        }
      }

    case actions.RESET_APP_DEPLOYMENTS:
      return {
        ...state,
        appDeployments: initialState.appDeployments
      }

    case actions.RESET_OPENED_DEPLOYMENT:
      return {
        ...state,
        openedDeployment: initialState.openedDeployment
      }

    case actions.RESET_PROJECT_DEPLOYMENTS:
      return {
        ...state,
        projectDeployments: initialState.projectDeployments
      }

    case actions.SELECT_DEPLOYMENT:
      return {
        ...state,
        openedDeployment: {
          ...last(
            state.projectDeployments.data
              ?.filter(deployment => {
                return (deployment.id === parseInt(action.payload))
              })
          )
        }
      }

    case actions.FETCH_DEPLOYMENT_STEP_LOG:
      return {
        ...state,
        stepLogger: {
          ...state.stepLogger,
          loading: true,
        }
      }

    case actions.FETCH_DEPLOYMENT_STEP_LOG_DONE:
      return {
        ...state,
        stepLogger: {
          ...state.stepLogger,
          data: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_DEPLOYMENT_STEP_LOG_ERROR:
      return {
        ...state,
        stepLogger: {
          ...state.stepLogger,
          error: action.payload,
          loading: false,
        }
      }

    default:
      return state
  }
}
