/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  applications: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  openedApplication: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  frameworks: {
    frameworkOptions: null,
    data: null,
    error: null,
    success: null,
    loading: false,
  }
}

const setApplicationsFormFrameworkOptions = (frameworks) => {
  if (frameworks) {
    const frameworkOptions = frameworks.language_runtimes.map(language =>
      language.frameworks.map(framework => (
        {
          label: framework.displayable_name === ''
            ? `${language.displayable_name}`
            : `${language.displayable_name}/${framework.displayable_name}`,
          value: {
            language: language.name,
            framework: framework.name,
            public_directory: framework.defaults.public_directory,
            deploymentSettings: [framework.defaults.deployment_settings]
          }
        })
      )
    )
    return frameworkOptions.flat()
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_APPLICATIONS:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: true,
        }
      }

    case actions.FETCH_APPLICATIONS_DONE:
      return {
        ...state,
        applications: {
          ...state.applications,
          data: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATIONS_ERROR:
      return {
        ...state,
        applications: {
          ...state.applications,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATION:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          loading: true
        }
      }

    case actions.FETCH_APPLICATION_DONE:
      return {
        ...state,
        ...state,
        openedApplication: {
          ...state.openedApplication,
          data: action.payload,
          loading: false
        }
      }

    case actions.FETCH_APPLICATION_ERROR:
      return {
        ...state,
        openedApplication: {
          ...state.openedApplication,
          error: action.payload,
          loading: false
        }
      }

    case actions.ADD_APPLICATION:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: true,
        }
      }

    case actions.ADD_APPLICATION_DONE:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: false,
          success: 'Application added to project! Now you may configure pipelines and variable or just deploy it!'
        },
        openedApplication: {
          ...state.openedApplication,
          data: action?.payload
        }
      }

    case actions.ADD_APPLICATION_ERROR:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: false,
          error: action.payload
        },
      }

    case actions.DELETE_APPLICATION:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: true,
        }
      }

    case actions.DELETE_APPLICATION_DONE:
      return {
        ...state,
        applications: {
          ...state.applications,
          success: 'Application successfully deleted',
          loading: false,
        }
      }

    case actions.DELETE_APPLICATION_ERROR:
      return {
        ...state,
        applications: {
          ...state.applications,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATION_FRAMEWORKS:
      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          loading: true,
        }
      }

    case actions.FETCH_APPLICATION_FRAMEWORKS_ERROR:
      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATION_FRAMEWORKS_DONE:
      return {
        ...state,
        frameworks: {
          ...state.frameworks,
          data: action.payload,
          frameworkOptions: setApplicationsFormFrameworkOptions(action.payload),
          loading: false,
        }
      }

    case actions.UPDATE_APPLICATION:
      return {
        ...state,
        applications: {
          ...state.applications,
          loading: true,
        }
      }

    case actions.UPDATE_APPLICATION_DONE:
      return {
        ...state,
        applications: {
          ...state.applications,
          success: 'Application changes was saved! Deploy it to apply the changes online!',
          loading: false,
        },
      }

    case actions.UPDATE_APPLICATION_ERROR:
      return {
        ...state,
        applications: {
          ...state.applications,
          error: action.payload,
          loading: false,
        },
      }

    case actions.RESET_APPLICATIONS_ERROR:
      return {
        ...state,
        applications: {
          ...state.applications,
          error: null,
        },
      }

    case actions.RESET_APPLICATIONS_SUCCESS:
      return {
        ...state,
        applications: {
          ...state.applications,
          success: null,
        },
      }

    case actions.RESET_OPENED_APPLICATION:
      return {
        ...state,
        openedApplication: initialState.openedApplication
      }

    case actions.RESET_APPLICATIONS:
      return {
        ...state,
        applications: initialState.applications
      }

    default:
      return state
  }
}
