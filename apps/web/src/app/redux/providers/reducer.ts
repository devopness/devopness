/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
// import last from 'lodash/last'

import * as actions from './constants'

import { SdkModels } from '@devopness/sdk-js'

export interface InitialState {
  providers: {
    data: SdkModels.SourceProvider[] | null,
    links: SdkModels.SocialAccountStatus,
    error: any,
    success: any,
    loading: boolean,
  },
  openedProvider: {
    data: SdkModels.SourceProvider | null,
  },
  links: {
    loading: boolean,
    errors: any,
    success: boolean,
    selectedProvider: string | null,
  },
  selectedProvider: any
}

export const initialState: InitialState = {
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
    loading: true,
    errors: null,
    success: false,
    selectedProvider: null,
  },
  selectedProvider: null
}

export interface ActionProps {
  type: string;
  payload?: any;
}

export default (state = initialState, action: ActionProps): InitialState => {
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

    case actions.ADD_SOCIAL_PROVIDER:
      return {
        ...state,
        links: {
          ...state.links,
          loading: true,
        }
      }

    case actions.ADD_SOCIAL_PROVIDER_DONE:
      return {
        ...state,
        links: {
          ...state.links,
          selectedProvider: action.payload.provider,
          loading: false,
          success: true,
        }
      }

    case actions.ADD_SOCIAL_PROVIDER_ERROR:
      return {
        ...state,
        links: {
          ...state.links,
          loading: false,
          ...action.payload,
        }
      }

    case actions.SELECT_PROVIDER:
      const provider = state.providers.data
        ?.find(provider => provider.id === parseInt(action.payload)) || null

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
