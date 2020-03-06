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
    case actions.FETCH_REPOSITORIES_ERROR:
    case actions.FETCH_REPOSITORIES_DONE:
      return {
        repositories: {
          ...state.repositories,
          data: action.payload,
          loading: false,
        },
        openedRepository: {
          ...state.openedRepository
        }
      }

    case actions.SELECT_REPOSITORY:
      const selectedRepository = last(
        state.repositories.data
          .filter(repo => {
            console.log('repo')
            console.log(repo)
            console.log('action.payload')
            console.log(action.payload)

            const filteredRepo = repo.name === action.payload
            return filteredRepo
          }
          ))

      console.log('selectedRepository')
      console.log(selectedRepository)

      return {
        repositories: {
          ...state.repositories,
          success: null,
        },
        openedRepository: {
          ...selectedRepository
        }
      }

    default:
      return state
  }
}
