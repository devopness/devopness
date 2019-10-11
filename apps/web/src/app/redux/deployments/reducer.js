/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  deployments: {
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
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_DEPLOYMENTS:
    case actions.FETCH_DEPLOYMENTS:
      return {
        ...state,
        deployments: {
          ...state.deployments,
          loading: true,
        }
      }

    case actions.ADD_DEPLOYMENTS_ERROR:
    case actions.FETCH_DEPLOYMENTS_ERROR:
      return {
        ...state,
        deployments: {
          ...state.deployments,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_DEPLOYMENTS_DONE:
      return {
        ...state,
        deployments: {
          ...state.deployments,
          data: action.payload,
          loading: false,
        }
      }

    case actions.ADD_DEPLOYMENTS_DONE:
      return {
        ...state,
        deployments: {
          ...state.deployments,
          data: [
            action.payload,
            ...state.deployments.data,
          ],
          loading: false,
        }
      }

    case actions.RESET_DEPLOYMENTS_ERROR:
      return {
        ...state,
        deployments: {
          ...state.deployments,
          error: null,
        }
      }

    case actions.FETCH_BRANCHES:
      return {
        ...state,
        projectDetails: {
          ...state.deployments,
          loading: true,
        }
      }

    case actions.FETCH_BRANCHES_DONE:
      return {
        ...state,
        projectDetails: {
          ...state.deployments,
          data: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_BRANCHES_ERROR:
      return {
        ...state,
        projectDetails: {
          ...state.deployments,
          error: action.payload,
          loading: false,
        }
      }

    case actions.UPDATE_DEPLOYMENT:
      return {
        ...state,
        deployments: {
          ...state.deployments,
          data: state.deployments.data
            .map((value, i) => i === action.payload.index
              ? {
                ...value,
                ...action.payload.data
              }
              : value
            ),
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

    default:
      return state
  }
}
