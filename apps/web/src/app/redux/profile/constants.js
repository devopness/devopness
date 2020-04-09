import { createAction } from 'app/helpers/redux'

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

export const FETCH_PROVIDERS = `${duckNamePrefix}/FETCH_PROVIDERS`
export const FETCH_PROVIDERS_DONE = `${duckNamePrefix}/FETCH_PROVIDERS_DONE`
export const FETCH_PROVIDERS_ERROR = `${duckNamePrefix}/FETCH_PROVIDERS_ERROR`

export const FETCH_REPOSITORIES = `${duckNamePrefix}/FETCH_REPOSITORIES`
export const FETCH_REPOSITORIES_DONE = `${duckNamePrefix}/FETCH_REPOSITORIES_DONE`
export const FETCH_REPOSITORIES_ERROR = `${duckNamePrefix}/FETCH_REPOSITORIES_ERROR`

export const LINK_SOCIAL_PROVIDER = `${duckNamePrefix}/LINK_SOCIAL_PROVIDER`
export const LINK_SOCIAL_PROVIDER_DONE = `${duckNamePrefix}/LINK_SOCIAL_PROVIDER_DONE`
export const LINK_SOCIAL_PROVIDER_ERROR = `${duckNamePrefix}/LINK_SOCIAL_PROVIDER_ERROR`

export const RESET_LINK_SUCCESS = `${duckNamePrefix}/RESET_LINK_SUCCESS`

export const SET_ONBOARDING_FINISHED = `${duckNamePrefix}/SET_ONBOARDING_FINISHED`
export const CHECK_ONBOARDING_FINISHED = `${duckNamePrefix}/CHECK_ONBOARDING_FINISHED`

// Redux Actions (format: { type, payload })
export const fetchProfile = createAction(FETCH_PROFILE)
export const fetchProfileDone = createAction(FETCH_PROFILE_DONE)
export const fetchProfileError = createAction(FETCH_PROFILE_ERROR)

export const fetchProviders = createAction(FETCH_PROVIDERS)
export const fetchProvidersDone = createAction(FETCH_PROVIDERS_DONE)
export const fetchProvidersError = createAction(FETCH_PROVIDERS_ERROR)

export const fetchRepositories = createAction(FETCH_REPOSITORIES)
export const fetchRepositoriesDone = createAction(FETCH_REPOSITORIES_DONE)
export const fetchRepositoriesError = createAction(FETCH_REPOSITORIES_ERROR)

export const linkSocialProvider = createAction(LINK_SOCIAL_PROVIDER)
export const linkSocialProviderDone = createAction(LINK_SOCIAL_PROVIDER_DONE)
export const linkSocialProviderError = createAction(LINK_SOCIAL_PROVIDER_ERROR)

export const resetLinkSuccess = createAction(RESET_LINK_SUCCESS)

export const setOnboardingFinished = createAction(SET_ONBOARDING_FINISHED)
export const checkOnboardingFinished = createAction(CHECK_ONBOARDING_FINISHED)
