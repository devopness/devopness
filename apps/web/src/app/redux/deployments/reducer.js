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
  },
  appDeployments: {
    data: null,
    error: null,
    loading: true,
  },
  projectDetails: {
    data: null,
    error: null,
    loading: true,
  },
  creatingDeployment: {
    project: '',
    branch: '',
  },
  openedDeployment: null
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_DEPLOYMENTS:
    case actions.FETCH_DEPLOYMENTS_BY_PROJECT_ID:
      return {
        ...state,
        projectDeployments: {
          ...state.projectDeployments,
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

    case actions.ADD_DEPLOYMENTS_ERROR:
    case actions.FETCH_DEPLOYMENTS_BY_PROJECT_ID_ERROR:
      return {
        ...state,
        projectDeployments: {
          ...state.projectDeployments,
          error: action.payload,
          loading: false,
        }
      }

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
      return {
        ...state,
        projectDeployments: {
          ...state.projectDeployments,
          data: action.payload,
          loading: false,
        }
      }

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
        projectDeployments: {
          ...state.projectDeployments,
          data: [
            action.payload,
            ...state.projectDeployments.data,
          ],
          loading: false,
        }
      }

    case actions.RESET_DEPLOYMENTS_ERROR:
      return {
        ...state,
        projectDeployments: {
          ...state.projectDeployments,
          error: null,
        }
      }

    case actions.FETCH_BRANCHES:
      return {
        ...state,
        projectDetails: {
          loading: true,
        }
      }

    case actions.FETCH_BRANCHES_DONE:
      return {
        ...state,
        projectDetails: {
          data: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_BRANCHES_ERROR:
      return {
        ...state,
        projectDetails: {
          error: action.payload,
          loading: false,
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

    case actions.SELECT_DEPLOYMENT:
      return {
        ...state,
        openedDeployment: {
          ...last(
            state.projectDeployments.data
              .filter(deployment => {
                const filteredDeployment = deployment.id === parseInt(action.payload)
                return filteredDeployment
              }
              ))
        }
      }

    default:
      return state
  }
}
