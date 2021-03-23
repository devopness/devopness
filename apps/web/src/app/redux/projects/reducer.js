/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  projects: {
    data: null,
    success: null,
    error: null,
    loading: false,
  },
  openedProject: {
    data: null,
    success: null,
    error: null,
    loading: false,
  },
}

const getParameter = (entryPoint) => {
  const href = window.location.href
  const matchId = href.match(`${entryPoint}`)
  const splitedMatch = matchId ? matchId[0].split('/') : []

  const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
  return parameter
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_PROJECTS:
      return {
        ...state,
        projects: {
          ...state.projects,
          loading: true,
        },
      }

    case actions.FETCH_PROJECTS_DONE:
      return {
        ...state,
        projects: {
          ...state.projects,
          data: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_PROJECTS_ERROR:
      return {
        ...state,
        projects: {
          ...state.projects,
          loading: false,
          error: action.payload,
        },
      }

    case actions.FETCH_PROJECT:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          loading: true,
        },
      }

    case actions.FETCH_PROJECT_ERROR:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_PROJECT_DONE:
      const projectId = getParameter('/projects/[0-9]+')
      if (action?.payload?.id === parseInt(projectId)) {
        return {
          ...state,
          openedProject: {
            ...state.openedProject,
            data: action.payload,
            loading: false,
          },
        }
      } else {
        return state
      }

    case actions.ADD_PROJECT:
      return {
        ...state,
        projects: {
          ...state.projects,
          loading: true,
        },
      }

    case actions.ADD_PROJECT_DONE:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          data: action.payload,
        },
        projects: {
          ...state.projects,
          data: [...(state.projects.data || []), action.payload],
          loading: false,
          success: 'Project succefully created',
        },
      }

    case actions.ADD_PROJECT_ERROR:
      return {
        ...state,
        projects: {
          ...state.projects,
          loading: false,
          error: action.payload,
        },
      }

    case actions.UPDATE_PROJECT:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          loading: true,
        },
      }

    case actions.UPDATE_PROJECT_DONE:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          success: 'Project succefully updated',
          loading: false,
        },
      }

    case actions.UPDATE_PROJECT_ERROR:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          error: action.payload,
          loading: false,
        },
      }

    case actions.CHANGE_OPENED_PROJECT_DATA:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          data: {
            ...state.openedProject.data,
            ...action.payload,
          },
        },
      }

    case actions.RESET_PROJECTS_DONE:
      return {
        ...state,
        projects: {
          ...state.projects,
          loading: false,
          success: null,
        },
      }

    case actions.RESET_PROJECTS_ERROR:
      return {
        ...state,
        projects: {
          ...state.projects,
          loading: false,
          error: null,
        },
      }

    case actions.RESET_PROJECTS_DATA:
      return {
        ...state,
        projects: initialState.projects,
      }

    case actions.RESET_OPENED_PROJECT_DONE:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          loading: false,
          success: null,
        },
      }

    case actions.RESET_OPENED_PROJECT_ERROR:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          loading: false,
          error: null,
        },
      }

    case actions.RESET_OPENED_PROJECT_DATA:
      return {
        ...state,
        openedProject: initialState.openedProject,
      }

    default:
      return state
  }
}
