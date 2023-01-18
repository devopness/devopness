import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'PROFILE'

export const FETCH_PROFILE = `${duckNamePrefix}/FETCH_PROFILE`
export const FETCH_PROFILE_DONE = `${duckNamePrefix}/FETCH_PROFILE_DONE`
export const FETCH_PROFILE_ERROR = `${duckNamePrefix}/FETCH_PROFILE_ERROR`

export const fetchProfile = createAction(FETCH_PROFILE)
export const fetchProfileDone = createAction(FETCH_PROFILE_DONE)
export const fetchProfileError = createAction(FETCH_PROFILE_ERROR)
