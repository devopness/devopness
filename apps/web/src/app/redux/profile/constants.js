import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'PROFILE'

export const ONBOARDING_STORAGE_KEY = 'FINISHED_ONBOARDING'
export const STEPS = [
  {
    target: '#project-title',
    disableBeacon: true,
    content: 'Let\'s style your project by typing it\'s name first!',
    buttomText: 'Next',
    buttomVariant: 'contained',
  },
  {
    target: '#project-logo',
    canSkip: true,
    disableBeacon: true,
    content: 'If you have a logo, please, enter here.',
    buttomText: 'Skip',
    buttomVariant: 'outlined',
  },
  {
    target: '#project-server',
    disableBeacon: true,
    canSkip: true,
    content: 'Now is time for you to create your digital machine.',
    buttomText: 'Finish Onboarding',
    buttomVariant: 'outlined',
  },
]

// Redux Types
export const FETCH_PROFILE = `${duckNamePrefix}/FETCH_PROFILE`
export const FETCH_PROFILE_DONE = `${duckNamePrefix}/FETCH_PROFILE_DONE`
export const FETCH_PROFILE_ERROR = `${duckNamePrefix}/FETCH_PROFILE_ERROR`
export const SET_ONBOARDING_FINISHED = `${duckNamePrefix}/SET_ONBOARDING_FINISHED`
export const CHECK_ONBOARDING_FINISHED = `${duckNamePrefix}/CHECK_ONBOARDING_FINISHED`

// Redux Actions (format: { type, payload })
export const fetchProfile = createAction(FETCH_PROFILE)
export const fetchProfileDone = createAction(FETCH_PROFILE_DONE)
export const fetchProfileError = createAction(FETCH_PROFILE_ERROR)
export const setOnboardingFinished = createAction(SET_ONBOARDING_FINISHED)
export const checkOnboardingFinished = createAction(CHECK_ONBOARDING_FINISHED)
