/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  ADD_PROJECT_DONE,
  ADD_PROJECT_ERROR,
  UPDATE_PROJECT_DONE,
  UPDATE_PROJECT_ERROR,
  CHANGE_CURRENT_PROJECT,
  FETCH_PROJECTS_LIST,
  FETCH_PROJECT,
  FETCH_PROJECT_DONE,
  FETCH_PROJECT_ERROR,
  FETCH_PROJECTS_LIST_DONE,
  FETCH_PROJECTS_LIST_ERROR,
  SET_SUCCESS,
  RESET_PROJECTS,
  SET_PROJECT_ERRORS,
  SET_PROJECT_LIST_ERRORS,
  RESET_CURRENT_PROJECT,
} from './constants'

import pick from 'lodash/pick'

export const initialState = {
  selectedProject: null,
  openedProject: {
    name: null,
    logo_url: null,
    logo_image: null,
    type: 'php-laravel',
    isNameValid: false,
  },
  imageCache: {
    name: null,
    logo_image: null,
  },
  projectsList: null,
  loading: {
    projectsList: true,
    projectApplication: false,
    project: false,
  },
  success: {
    project: false,
  },
  errors: {
    newProject: null,
    fetchProjectList: null,
  },
  successResponse: null,
}

const parseProjectIdfromURL = () => {
  const locationList = window.location.href.split('/')
  const projectsIndex = locationList.indexOf('projects')
  return locationList[projectsIndex + 1]
}

const upsertListItem = (item, state) => {
  const hasItem = state.projectsList
    .map(item => item.id)
    .includes(item.id)

  return hasItem
    ? state.projectsList
      .map((project) => project.id === item.id
        ? item
        : project
      )
    : [...state.projectsList, item]
}

const checkImageUpload = (payload, openedProject) => {
  const newImageUploaded = payload && payload.logo_image
  return newImageUploaded
    ? {
      name: openedProject.name,
      logo_image: payload.logo_image
    }
    : initialState.imageCache
}

export default (state = initialState, action) => {
  switch (action.type) {
    case FETCH_PROJECTS_LIST:
      return {
        ...state,
        loading: {
          ...state.loading,
          projectsList: true
        },
      }

    case FETCH_PROJECT:
      return {
        ...state,
        loading: {
          ...state.loading,
          project: true
        },
        success: {
          ...state.success,
          project: false,
        },
      }

    case FETCH_PROJECT_ERROR:
      return {
        ...state,
        loading: {
          ...state.loading,
          project: false,
        }
      }

    case FETCH_PROJECT_DONE:
      const projectId = parseProjectIdfromURL()
      if (action?.payload?.id === parseInt(projectId)) {
        return {
          ...state,
          openedProject: action.payload,
          imageCache: checkImageUpload(action.payload, state.openedProject),
          loading: {
            ...state.loading,
            project: false,
          },
          success: {
            ...state.success,
            project: true,
          },
        }
      }
      return {
        ...state,
        success: {
          ...state.success,
          project: false
        },
      }

    case FETCH_PROJECTS_LIST_DONE:
      return {
        ...state,
        projectsList: action.payload,
        // TODO put loader
        loading: {
          ...state.loading,
          projectsList: false
        },
      }

    case FETCH_PROJECTS_LIST_ERROR:
      return {
        ...state,
        errors: {
          newProject: action.payload,
        },
        loading: {
          ...state.loading,
          projectsList: false,
        },
      }

    case ADD_PROJECT_ERROR:
    case UPDATE_PROJECT_ERROR:
      return {
        ...state,
        errors: {
          newProject: action.payload,
        },
        loading: {
          ...state.loading,
          projectsList: false,
        },
      }

    case SET_SUCCESS:
      return {
        ...state,
        successResponse: action.payload,
      }

    case SET_PROJECT_ERRORS:
      return {
        ...state,
        errors: {
          ...state.errors,
          newProject: action.payload,
        },
      }

    case SET_PROJECT_LIST_ERRORS:
      return {
        ...state,
        fetchProjectList: action.payload,
      }

    case CHANGE_CURRENT_PROJECT:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          ...pick(action.payload, ['name', 'logo_url', 'logo_image']),
        },
        imageCache: checkImageUpload(action.payload, state.openedProject),
      }

    case RESET_CURRENT_PROJECT:
      return {
        ...state,
        openedProject: initialState.openedProject,
      }

    case ADD_PROJECT_DONE:
    case UPDATE_PROJECT_DONE:
      const projects = action.payload
        ? upsertListItem(action.payload, state)
        : state.projectsList

      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          ...action.payload,
          isNameValid: true
        },
        projectsList: projects,
        successResponse: action.payload?.name ? null : 'Project succefully created'
      }

    case RESET_PROJECTS:
      return {
        ...initialState
      }

    default:
      return state
  }
}
