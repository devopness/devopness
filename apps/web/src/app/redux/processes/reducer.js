/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  processes: {
    data: null,
    error: null,
    success: null,
    loading: true,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_PROCESS:
    case actions.DELETE_PROCESS:
    case actions.FETCH_PROCESSES_BY_PROJECT_ID:
      return {
        processes: {
          ...state.processes,
          loading: true,
        }
      }
    case actions.SET_PROCESSES:
      return {
        processes: {
          ...state.processes,
          data: action.payload
        }
      }

    case actions.ADD_PROCESS_ERROR:
    case actions.FETCH_PROCESSES_BY_PROJECT_ID_ERROR:
    case actions.DELETE_PROCESS_ERROR:
      return {
        processes: {
          ...state.processes,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_PROCESSES_BY_PROJECT_ID_DONE:
      return {
        processes: {
          ...state.processes,
          data: action.payload,
          loading: false,
        }
      }

    case actions.DELETE_PROCESS_DONE:
      return {
        processes: {
          ...state.processes,
          data: state.processes.data
            .filter(ssh => ssh.id !== action.payload),
          loading: false,
          success: 'Background process successfully deleted'
        }
      }

    case actions.ADD_PROCESS_DONE:
      return {
        processes: {
          ...state.processes,
          data: [
            ...state.processes.data,
            action.payload,
          ],
          loading: false,
          success: 'Adding background process, please wait',
        }
      }

    case actions.RESET_PROCESSES_ERROR:
      return {
        processes: {
          ...state.processes,
          error: null,
        }
      }

    case actions.RESET_PROCESSES_SUCCESS:
      return {
        processes: {
          ...state.processes,
          success: null,
        }
      }

    default:
      return state
  }
}
