/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  STEPS,
  ONBOARDING_STORAGE_KEY,

  FETCH_PROFILE,
  FETCH_PROFILE_DONE,
  FETCH_PROFILE_ERROR,
  FETCH_PROVIDERS,
  FETCH_PROVIDERS_DONE,
  FETCH_PROVIDERS_ERROR,
  SET_ONBOARDING_FINISHED,
  CHECK_ONBOARDING_FINISHED,
  FETCH_REPOSITORIES,
  FETCH_REPOSITORIES_DONE,
  FETCH_REPOSITORIES_ERROR,
  LINK_SOCIAL_PROVIDER,
  LINK_SOCIAL_PROVIDER_DONE,
  LINK_SOCIAL_PROVIDER_ERROR,
  RESET_LINK_SUCCESS,
} from './constants'

const getLSKey = id => `${id}:${ONBOARDING_STORAGE_KEY}`

const getLocalStorage = id =>
  JSON.parse(localStorage.getItem(getLSKey(id)))

const setOnboardingFinished = id =>
  localStorage.setItem(getLSKey(id), true)

export const initialState = {
  onboardingIsFinished: false,
  onboardingSteps: STEPS,
  selectedProvider: null,
  profile: {
    data: null,
    loading: true,
    errors: null,
  },
  providers: {
    links: {},
    loading: true,
    errors: null,
  },
  repositories: {
    providers: {},
    loading: true,
    errors: null,
  },
  links: {
    providers: {},
    loading: true,
    errors: null,
    success: false,
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case CHECK_ONBOARDING_FINISHED:
      return {
        ...state,
        onboardingIsFinished: getLocalStorage(state.profile.data.id) || false,
      }

    case SET_ONBOARDING_FINISHED:
      setOnboardingFinished(state.profile.data.id)
      return {
        ...state,
        onboardingIsFinished: getLocalStorage(state.profile.data.id) || false,
      }

    case FETCH_PROFILE:
      return {
        ...state,
        profile: {
          ...state.profile,
          loading: true,
        }
      }

    case FETCH_PROFILE_DONE:
      return {
        ...state,
        profile: {
          ...state.profile,
          loading: false,
          data: action.payload,
        }
      }

    case FETCH_PROFILE_ERROR:
      return {
        ...state,
        profile: {
          ...state.profile,
          loading: false,
          errors: action.payload,
        }
      }

    case FETCH_PROVIDERS:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: true,
        }
      }

    case FETCH_PROVIDERS_DONE:
      return {
        ...state,
        providers: {
          links: {
            ...state.providers.links,
            [action.payload.provider]: action.payload.connect_url
          },
          loading: false,
        }
      }

    case FETCH_PROVIDERS_ERROR:
      return {
        ...state,
        providers: {
          ...state.providers,
          loading: false,
          errors: action.payload,
        }
      }

    case FETCH_REPOSITORIES:
      return {
        ...state,
        repositories: {
          ...state.repositories,
          loading: true,
        }
      }

    case FETCH_REPOSITORIES_DONE:
      return {
        ...state,
        repositories: {
          ...state.repositories,
          providers: {
            ...state.repositories.providers,
            [action.payload.provider]: action.payload.data
          },
          loading: false,
        }
      }

    case FETCH_REPOSITORIES_ERROR:
      return {
        ...state,
        repositories: {
          ...state.repositories,
          loading: false,
          errors: action.payload,
        }
      }

    case LINK_SOCIAL_PROVIDER:
      return {
        ...state,
        links: {
          ...state.links,
          loading: true,
        }
      }

    case LINK_SOCIAL_PROVIDER_DONE:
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

    case LINK_SOCIAL_PROVIDER_ERROR:
      return {
        ...state,
        links: {
          ...state.links,
          loading: false,
          errors: action.payload,
        }
      }

    case RESET_LINK_SUCCESS:
      return {
        ...state,
        selectedProvider: initialState.selectedProvider,
        links: {
          ...state.links,
          success: initialState.links.success,
        }
      }

    default:
      return state
  }
}
