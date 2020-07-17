/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  daemons: {
    data: null,
    error: null,
    success: null,
    loading: true,
  },
  openedDaemons: {
    data: null
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_DAEMONS:
    case actions.DELETE_DAEMONS:
    case actions.FETCH_DAEMONS_BY_PROJECT_ID:
    case actions.FETCH_DAEMONS_BY_ID:
      return {
        daemons: {
          ...state.daemons,
          loading: true,
        },
        openedDaemons: {
          ...state.openedDaemons
        }
      }
    case actions.SET_DAEMONS:
      return {
        daemons: {
          ...state.daemons,
          data: action.payload
        },
        openedDaemons: {
          ...state.openedDaemons
        }
      }

    case actions.ADD_DAEMONS_ERROR:
    case actions.FETCH_DAEMONS_BY_PROJECT_ID_ERROR:
    case actions.FETCH_DAEMONS_BY_ID_ERROR:
    case actions.DELETE_DAEMONS_ERROR:
      return {
        daemons: {
          ...state.daemons,
          error: action.payload,
          loading: false,
        },
        openedDaemons: {
          ...state.openedDaemons
        }
      }

    case actions.FETCH_DAEMONS_BY_PROJECT_ID_DONE:
      return {
        daemons: {
          ...state.daemons,
          data: action.payload,
          loading: false,
        },
        openedDaemons: {
          ...state.openedDaemons
        }
      }

    case actions.FETCH_DAEMONS_BY_ID_DONE:
      return {
        daemons: {
          ...state.daemons,
          loading: false,
        },
        openedDaemons: {
          data: action.payload,
        }
      }

    case actions.DELETE_DAEMONS_DONE:
      return {
        daemons: {
          ...state.daemons,
          loading: false,
          success: 'Daemon successfully deleted'
        },
        openedDaemons: {
          ...state.openedDaemons
        }
      }

    case actions.ADD_DAEMONS_DONE:
      return {
        daemons: {
          ...state.daemons,
          loading: false,
          success: 'Adding daemon, please wait',
        },
        openedDaemons: {
          ...state.openedDaemons
        }
      }

    case actions.RESET_DAEMONS_ERROR:
      return {
        daemons: {
          ...state.daemons,
          error: null,
        },
        openedDaemons: {
          ...state.openedDaemons
        }
      }

    case actions.RESET_DAEMONS_SUCCESS:
      return {
        daemons: {
          ...state.daemons,
          success: null,
        },
        openedDaemons: {
          ...state.openedDaemons
        }
      }

    case actions.RESET_DAEMONS_DATA:
      return {
        daemons: {
          data: null,
          error: null,
          success: null,
          loading: true,
        },
        openedDaemons: {
          data: null
        }
      }

    default:
      return state
  }
}
