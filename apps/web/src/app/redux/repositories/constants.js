import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'REPOSITORIES'

// Redux Types
export const FETCH_REPOSITORIES = `${duckNamePrefix}/FETCH_REPOSITORIES`
export const FETCH_REPOSITORIES_DONE = `${duckNamePrefix}/FETCH_REPOSITORIES_DONE`
export const FETCH_REPOSITORIES_ERROR = `${duckNamePrefix}/FETCH_REPOSITORIES_ERROR`

// Redux Types
export const FETCH_REPOSITORY = `${duckNamePrefix}/FETCH_REPOSITORY`
export const FETCH_REPOSITORY_DONE = `${duckNamePrefix}/FETCH_REPOSITORY_DONE`
export const FETCH_REPOSITORY_ERROR = `${duckNamePrefix}/FETCH_REPOSITORY_ERROR`

export const SELECT_REPOSITORY = `${duckNamePrefix}/SELECT_REPOSITORY`
export const RESET_OPENED_REPOSITORY = `${duckNamePrefix}/RESET_OPENED_REPOSITORY`
export const RESET_REPOSITORIES = `${duckNamePrefix}/RESET_REPOSITORIES`

// Redux Actions (format: { type, payload })
export const fetchRepositories = createAction(FETCH_REPOSITORIES)
export const fetchRepositoriesDone = createAction(FETCH_REPOSITORIES_DONE)
export const fetchRepositoriesError = createAction(FETCH_REPOSITORIES_ERROR)

export const fetchRepository = createAction(FETCH_REPOSITORY)
export const fetchRepositoryDone = createAction(FETCH_REPOSITORY_DONE)
export const fetchRepositoryError = createAction(FETCH_REPOSITORY_ERROR)

export const selectRepository = createAction(SELECT_REPOSITORY)
export const resetOpenedRepository = createAction(RESET_OPENED_REPOSITORY)
export const resetRepositories = createAction(RESET_REPOSITORIES)
