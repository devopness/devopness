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
  SET_ONBOARDING_FINISHED,
} from './constants'

const getLocalStorage = () => JSON.parse(
  localStorage.getItem(ONBOARDING_STORAGE_KEY)
)

// TODO: set key with user ID
const setOnboardingFinished = () =>
  localStorage.setItem(ONBOARDING_STORAGE_KEY, true)

export const initialState = {
  onboardingIsFinished: getLocalStorage() || false,
  onboardingSteps: STEPS,
  profile: {
    data: null,
    loading: true,
    errors: null,
  }
}

export default (state = initialState, action) => {
  switch (action.type) {
    case SET_ONBOARDING_FINISHED:
      setOnboardingFinished()
      return {
        ...state,
        onboardingIsFinished: getLocalStorage() || false,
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

    default:
      return state
  }
}
