/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

import pick from 'lodash/pick'

export const initialState = {
  projects: {
    data: null,
    loading: false,
    success: null,
    error: null
  },
  openedProject: {
    name: null,
    logo_url: null,
    logo_image: null,
    type: 'php-laravel',
    isNameValid: false,
    data: null,
    success: null,
    error: null,
    loading: false
  },
  imageCache: {
    name: null,
    logo_image: null,
  },
  selectedProject: null,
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

const updateProject = (projectUpdated, projects) => {
  const newProjectList = projects.map(project => (project.id !== projectUpdated.id))

  return [...newProjectList, projectUpdated]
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
    case actions.FETCH_PROJECTS_LIST:
      return {
        ...state,
        loading: {
          ...state.loading,
          projectsList: true
        },
        projects: {
          ...state.projects,
          loading: true
        }
      }

    case actions.FETCH_PROJECT:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          loading: true
        },
        loading: {
          ...state.loading,
          project: true
        },
        success: {
          ...state.success,
          project: false,
        }
      }

    case actions.FETCH_PROJECT_ERROR:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          error: action.payload,
          loading: false
        },
        loading: {
          ...state.loading,
          project: false,
        }
      }

    case actions.FETCH_PROJECT_DONE:
      const projectId = parseProjectIdfromURL()
      if (action?.payload?.id === parseInt(projectId)) {
        return {
          ...state,
          openedProject: {
            ...action.payload,
            data: action.payload,
            loading: false
          },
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

    case actions.FETCH_PROJECTS_LIST_DONE:
      return {
        ...state,
        projectsList: action.payload,
        // TODO put loader
        loading: {
          ...state.loading,
          projectsList: false
        },
        projects: {
          ...state.projects,
          data: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_PROJECTS_LIST_ERROR:
      return {
        ...state,
        errors: {
          newProject: action.payload,
        },
        loading: {
          ...state.loading,
          projectsList: false,
        },
        projects: {
          ...state.projects,
          loading: false,
          error: action.payload
        }
      }

    case actions.ADD_PROJECT:
    case actions.UPDATE_PROJECT:
      return {
        ...state,
        projects: {
          ...state.projects,
          loading: true
        },
      }

    case actions.ADD_PROJECT_DONE:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          ...action.payload,
          data: action.payload,
          isNameValid: true
        },
        projectsList: {
          ...state.projectsList
        },
        projects: {
          ...state.projects,
          loading: false,
          success: 'Project succefully created'
        },
        successResponse: 'Project succefully created'
      }

    case actions.UPDATE_PROJECT_DONE:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          ...action.payload,
          isNameValid: true
        },
        projectsList: updateProject(action.payload, state.projectsList),
        projects: {
          ...state.projects,
          data: updateProject(action.payload, state.projectsList),
          loading: false,
        },
        successResponse: 'Project succefully updated'
      }

    case actions.ADD_PROJECT_ERROR:
    case actions.UPDATE_PROJECT_ERROR:
      return {
        ...state,
        errors: {
          newProject: action.payload,
        },
        loading: {
          ...state.loading,
          projectsList: false,
        },
        projects: {
          ...state.projects,
          loading: false,
          error: action.payload
        },
      }

    case actions.RESET_PROJECTS_ERROR:
      return {
        ...state,
        errors: {
          newProject: null,
        },
        projects: {
          ...state.projects,
          loading: false,
          error: null
        },
      }

    case actions.SET_SUCCESS:
      return {
        ...state,
        successResponse: action.payload,
      }

    case actions.SET_PROJECT_ERRORS:
      return {
        ...state,
        errors: {
          ...state.errors,
          newProject: action.payload,
        },
      }

    case actions.SET_PROJECT_LIST_ERRORS:
      return {
        ...state,
        fetchProjectList: action.payload,
      }

    case actions.CHANGE_CURRENT_PROJECT:
      return {
        ...state,
        openedProject: {
          ...state.openedProject,
          ...pick(action.payload, ['name', 'logo_url', 'logo_image']),
        },
        imageCache: checkImageUpload(action.payload, state.openedProject),
      }

    case actions.RESET_CURRENT_PROJECT:
      return {
        ...state,
        openedProject: initialState.openedProject,
      }

    case actions.RESET_PROJECTS:
      return initialState

    default:
      return state
  }
}
