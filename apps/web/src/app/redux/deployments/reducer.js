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
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_DEPLOYMENTS:
    case actions.FETCH_DEPLOYMENTS:
      return {
        deployments: {
          ...state.deployments,
          loading: true,
        }
      }

    case actions.ADD_DEPLOYMENTS_ERROR:
    case actions.FETCH_DEPLOYMENTS_ERROR:
      return {
        deployments: {
          ...state.deployments,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_DEPLOYMENTS_DONE:
      return {
        deployments: {
          ...state.deployments,
          data: action.payload,
          loading: false,
        }
      }

    case actions.ADD_DEPLOYMENTS_DONE:
      return {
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
        deployments: {
          ...state.deployments,
          error: null,
        }
      }

    default:
      return state
  }
}
