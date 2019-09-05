/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import {
  STEPS,
  SET_ONBOARDING_FINISHED,
  ONBOARDING_STORAGE_KEY,
} from './constants'

const getLocalStorage = () => JSON.parse(
  localStorage.getItem(ONBOARDING_STORAGE_KEY)
)

const setOnboardingFinished = () =>
  localStorage.setItem(ONBOARDING_STORAGE_KEY, true)

export const initialState = {
  isFinished: getLocalStorage() || false,
  steps: STEPS,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case SET_ONBOARDING_FINISHED:
      setOnboardingFinished()
      return {
        isFinished: getLocalStorage() || false,
      }

    default:
      return state
  }
}
