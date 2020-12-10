import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'PROFILE'

export const STEPS = [
  {
    target: '#project-title',
    content: "Let's style your project by typing it's name first!",
    buttonText: 'Next',
    disableBeacon: true,
    validate: project => project.isNameValid,
  },
  {
    target: '#project-logo',
    content: 'If you have a logo, please, enter here.',
    buttonText: 'Next',
    disableBeacon: true,
    canSkip: true,
    validate: project => project.logo_url || project.logo_image,
  },
  {
    target: '#project-server',
    content: 'Now is time for you to create your digital machine.',
    buttonText: 'Finish Onboarding',
    disableBeacon: true,
    canSkip: false,
    validate: () => true,
  },
]

export const ONBOARDING_STORAGE_KEY = 'FINISHED_ONBOARDING'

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
