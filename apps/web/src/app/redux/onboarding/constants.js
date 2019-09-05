import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'ONBOARDING'

export const ONBOARDING_STORAGE_KEY = 'FINISHED_ONBOARDING'
export const STEPS = [
  { id: 'project-title',
    text: 'Insert new project title' },
  { id: 'project-logo',
    text: 'Insert an logo' },
]

// Redux Types
export const SET_ONBOARDING_FINISHED = `${duckNamePrefix}/SET_ONBOARDING_FINISHED`

// Redux Actions (format: { type, payload })
export const setOnboardingFinished = createAction(SET_ONBOARDING_FINISHED)
