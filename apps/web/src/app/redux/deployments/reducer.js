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

    case actions.UPDATE_DEPLOYMENT:
      return {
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

    default:
      return state
  }
}
