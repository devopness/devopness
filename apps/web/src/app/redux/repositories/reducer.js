/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

import last from 'lodash/last'

export const initialState = {
  repositories: {
    data: [],
    error: null,
    success: null,
    loading: true,
  },
  openedRepository: null
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.FETCH_REPOSITORIES:
    case actions.FETCH_REPOSITORY:
      return {
        ...state,
        repositories: {
          ...state.repositories,
          data: initialState.data,
          loading: true,
        }
      }

    case actions.FETCH_REPOSITORIES_ERROR:
    case actions.FETCH_REPOSITORY_ERROR:
      return {
        ...state,
        repositories: {
          ...state.repositories,
          error: action.payload,
          loading: false,
        }
      }

    case actions.FETCH_REPOSITORIES_DONE:
      return {
        ...state,
        repositories: {
          ...state.repositories,
          data: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_REPOSITORY_DONE:
      return {
        ...state,
        repositories: {
          ...state.repositories,
          loading: false,
        },
        openedRepository: action.payload,
      }

    case actions.SELECT_REPOSITORY:
      const selectedRepository = last(
        state.repositories.data
          .filter(repo => {
            const filteredRepo = repo.name === action.payload
            return filteredRepo
          }
          ))

      return {
        ...state,
        repositories: {
          ...state.repositories,
          success: null,
        },
        openedRepository: {
          ...selectedRepository
        }
      }

    case actions.RESET_OPENED_REPOSITORY:
      return {
        ...state,
        repositories: {
          ...state.repositories,
          loading: true,
        },
        openedRepository: initialState.openedRepository,
      }

    default:
      return state
  }
}
