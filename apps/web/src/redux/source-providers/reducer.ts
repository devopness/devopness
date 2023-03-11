/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
// import last from 'lodash/last'

import { SdkModels } from '@devopness/sdk-js'

import { GenericData, GenericDataList } from '../type'
import * as actions from './constants'

export interface ProvidersData
  extends GenericDataList<SdkModels.SourceProvider> {
  links: Record<SdkModels.SocialAccountProvider, string> | null
}

export interface InitialStateProviders {
  providers: ProvidersData
  openedProvider: GenericData<SdkModels.SourceProvider>
  links: {
    data: SdkModels.SourceProvider | null
    loading: boolean
    error: any
    success: boolean
    selectedProvider: string | null
  }
}

export const initialState: InitialStateProviders = {
  providers: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
    links: null,
  },
  openedProvider: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  links: {
    data: null,
    error: null,
    success: false,
    loading: false,
    selectedProvider: null,
  },
}

export interface ActionProps {
  type: string
  payload?: any
}

export default (
  state: InitialStateProviders = initialState,
  action: ActionProps
) => {
  switch (action.type) {
    case actions.FETCH_SOURCE_PROVIDERS:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: true,
        },
        openedProvider: {
          ...state.openedProvider,
          loading: true,
        },
      }

    case actions.FETCH_SOURCE_PROVIDERS_DONE:
      return {
        ...state,
        providers: {
          ...state.providers,
          data: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_SOURCE_PROVIDERS_ERROR:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: false,
          error: action.payload,
        },
      }

    case actions.FETCH_SOURCE_PROVIDER_BY_ID:
      return {
        ...state,
        openedProvider: {
          ...state.openedProvider,
          loading: true,
        },
      }

    case actions.FETCH_SOURCE_PROVIDER_BY_ID_DONE:
      return {
        ...state,
        openedProvider: {
          ...state.openedProvider,
          data: action.payload,
          loading: false,
          success: null,
        },
      }

    case actions.FETCH_SOURCE_PROVIDER_BY_ID_ERROR:
      return {
        ...state,
        openedProvider: {
          ...state.openedProvider,
          loading: false,
          error: action.payload,
        },
      }

    case actions.FETCH_SOURCE_PROVIDERS_LINKS:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: true,
        },
      }

    case actions.FETCH_SOURCE_PROVIDERS_LINKS_DONE:
      return {
        ...state,
        providers: {
          ...state.providers,
          links: {
            ...state.providers.links,
            [action.payload.provider]: action.payload.connect_url,
          },
          loading: false,
        },
      }

    case actions.FETCH_SOURCE_PROVIDERS_LINKS_ERROR:
      return {
        ...state,
        providers: {
          ...state.providers,
          error: action.payload,
          loading: false,
        },
      }

    case actions.DELETE_SOURCE_PROVIDER_BY_ID:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: true,
        },
      }

    case actions.DELETE_SOURCE_PROVIDER_BY_ID_DONE:
      return {
        ...state,
        providers: {
          ...state.providers,
          success: 'Source Provider successfully deleted',
          loading: false,
        },
      }

    case actions.DELETE_SOURCE_PROVIDER_BY_ID_ERROR:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: false,
          error: action.payload,
        },
      }

    case actions.ADD_SOCIAL_SOURCE_PROVIDER:
      return {
        ...state,
        links: {
          ...state.links,
          loading: true,
        },
      }

    case actions.ADD_SOCIAL_SOURCE_PROVIDER_DONE:
      return {
        ...state,
        links: {
          ...state.links,
          selectedProvider: action.payload.provider,
          data: action.payload,
          loading: false,
          success: true,
        },
      }

    case actions.ADD_SOCIAL_SOURCE_PROVIDER_ERROR:
      return {
        ...state,
        links: {
          ...state.links,
          data: null,
          loading: false,
          error: action.payload.errors,
        },
      }

    case actions.RESET_SOURCE_PROVIDERS_DATA:
      return {
        ...state,
        providers: initialState.providers,
      }

    case actions.RESET_SOURCE_PROVIDERS_ERROR:
      return {
        ...state,
        providers: {
          ...state.providers,
          error: null,
        },
      }

    case actions.RESET_SOURCE_PROVIDERS_SUCCESS:
      return {
        ...state,
        providers: {
          ...state.providers,
          success: null,
        },
      }

    case actions.RESET_OPENED_SOURCE_PROVIDER_DATA:
      return {
        ...state,
        openedProvider: initialState.openedProvider,
      }

    case actions.RESET_LINKS_DATA:
      return {
        ...state,
        links: initialState.links,
      }

    case actions.RESET_LINKS_SUCCESS:
      return {
        ...state,
        links: {
          ...state.links,
          success: initialState.links.success,
        },
      }

    case actions.RESET_LINKS_ERROR:
      return {
        ...state,
        links: {
          ...state.links,
          error: initialState.links.error,
        },
      }

    case actions.SELECT_PROVIDER:
      const provider =
        state.providers.data?.find(
          (provider) => provider.id === parseInt(action.payload)
        ) || null

      return {
        ...state,
        openedProvider: {
          ...state.openedProvider,
          data: provider,
        },
      }

    case actions.SET_PROVIDERS:
      return {
        ...state,
        providers: {
          ...state.providers,
          data: action.payload,
        },
      }

    default:
      return state
  }
}
