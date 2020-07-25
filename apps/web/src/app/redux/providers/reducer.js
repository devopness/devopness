/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
// import last from 'lodash/last'

import * as actions from './constants'

export const initialState = {
  providers: {
    data: null,
    links: {},
    error: null,
    success: null,
    loading: true,
  },
  openedProvider: {
    data: null,
  },
  links: {
    providers: {},
    loading: true,
    errors: null,
    success: false,
    selectedProvider: null,
  },
  selectedProvider: null
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_PROVIDERS:
    case actions.FETCH_PROVIDER_BY_ID:
    case actions.DELETE_PROVIDER_BY_ID:
    case actions.FETCH_PROVIDERS_LINKS:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: true,
        }
      }

    case actions.FETCH_PROVIDERS_DONE:
      return {
        ...state,
        providers: {
          ...state.providers,
          data: action.payload,
          loading: false,
          success: null,
        }
      }

    case actions.FETCH_PROVIDER_BY_ID_DONE:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: false,
          success: null,
        },
        openedProvider: {
          data: action.payload,
        },
      }

    case actions.DELETE_PROVIDER_BY_ID_DONE:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: false,
          success: 'Source Provider successfully deleted',
        },
        openedProvider: {
          ...state.openedProvider,
        },
      }

    case actions.FETCH_PROVIDERS_LINKS_DONE:
      return {
        ...state,
        providers: {
          ...state.providers,
          links: {
            ...state.providers.links,
            [action.payload.provider]: action.payload.connect_url
          },
          loading: false,
          success: null,
        },
        openedProvider: {
          ...state.openedProvider,
        },
      }

    case actions.FETCH_PROVIDERS_ERROR:
    case actions.FETCH_PROVIDER_BY_ID_ERROR:
    case actions.DELETE_PROVIDER_BY_ID_ERROR:
    case actions.FETCH_PROVIDERS_LINKS_ERROR:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: false,
          error: action.payload
        },
        openedProvider: {
          ...state.openedProvider,
        },
      }

    case actions.RESET_PROVIDER_DATA:
      return {
        providers: {
          data: null,
          links: {},
          error: null,
          success: null,
          loading: true,
        },
        openedProvider: {
          data: null,
        },
        links: {
          providers: {},
          loading: true,
          errors: null,
          success: false,
          selectedProvider: null,
        },
        selectedProvider: null
      }

    case actions.RESET_PROVIDER_ERROR:
      return {
        ...state,
        providers: {
          ...state.providers,
          error: null,
        }
      }

    case actions.RESET_PROVIDER_SUCCESS:
      return {
        ...state,
        providers: {
          ...state.providers,
          success: null,
        }
      }

    case actions.RESET_LINK_SUCCESS:
      return {
        ...state,
        selectedProvider: initialState.selectedProvider,
        links: {
          ...state.links,
          success: initialState.links.success,
        }
      }

    case actions.RESET_LINK_ERROR:
      return {
        ...state,
        selectedProvider: initialState.selectedProvider,
        links: {
          ...state.links,
          errors: initialState.links.errors,
        }
      }

    case actions.LINK_SOCIAL_PROVIDER:
      return {
        ...state,
        links: {
          ...state.links,
          loading: true,
        }
      }

    case actions.LINK_SOCIAL_PROVIDER_DONE:
      return {
        ...state,
        links: {
          ...state.links,
          providers: {
            ...state.links.providers,
            [action.payload.provider]: true
          },
          selectedProvider: action.payload.provider,
          loading: false,
          success: true,
        }
      }

    case actions.LINK_SOCIAL_PROVIDER_ERROR:
      return {
        ...state,
        links: {
          ...state.links,
          loading: false,
          ...action.payload,
        }
      }

    case actions.SELECT_PROVIDER:
      const [provider] = state.providers.data
        .filter(provider => {
          const filteredProvider = provider.id === parseInt(action.payload)
          return filteredProvider
        })

      return {
        ...state,
        openedProvider: {
          data: provider
        }
      }

    case actions.SET_PROVIDERS:
      return {
        ...state,
        providers: {
          ...state.providers,
          data: action.payload
        }
      }

    case actions.RESET_OPENED_PROVIDER:
      return {
        ...state,
        openedProvider: initialState.openedProvider
      }

    default:
      return state
  }
}
