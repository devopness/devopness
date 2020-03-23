/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  tasks: {
    data: [],
    error: null,
    success: null,
    loading: true,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.ADD_TASKS:
    case actions.FETCH_TASKS_BY_PROJECT_ID:
    case actions.DELETE_TASKS:
      return {
        tasks: {
          ...state.tasks,
          loading: true,
        }
      }

    case actions.SET_TASKS:
      return {
        tasks: {
          ...state.tasks,
          data: action.payload

        }
      }

    case actions.ADD_TASKS_ERROR:
    case actions.FETCH_TASKS_BY_PROJECT_ID_ERROR:
    case actions.DELETE_TASKS_ERROR:
      return {
        tasks: {
          ...state.tasks,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_TASKS_BY_PROJECT_ID_DONE:
      return {
        tasks: {
          ...state.tasks,
          data: action.payload,
          loading: false,
        }
      }

    case actions.DELETE_TASKS_DONE:
      return {
        tasks: {
          ...state.tasks,
          data: state.tasks.data
            .filter(tasks => tasks.id !== action.payload),
          loading: false,
          success: 'Task successfully deleted'
        }
      }

    case actions.ADD_TASKS_DONE:
      return {
        tasks: {
          ...state.tasks,
          data: [
            ...state.tasks.data,
            action.payload,
          ],
          loading: false,
          success: 'Adding new task, please wait',
        }
      }

    case actions.RESET_TASKS_ERROR:
      return {
        tasks: {
          ...state.tasks,
          error: null,
        }
      }

    case actions.RESET_TASKS_SUCCESS:
      return {
        tasks: {
          ...state.tasks,
          success: null,
        }
      }

    default:
      return state
  }
}
