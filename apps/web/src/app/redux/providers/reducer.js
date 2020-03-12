/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import last from 'lodash/last'

import * as actions from './constants'

export const initialState = {
  providers: null,
  openedProvider: null,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.SELECT_PROVIDER:
      return {
        ...state,
        openedProvider: {
          ...state.openedProvider,
          ...last(
            state.providers
              .filter(provider => {
                const filteredProvider = provider.id === parseInt(action.payload)
                return filteredProvider
              }
              ))
        }
      }

    case actions.SET_PROVIDERS:
      return {
        ...state,
        providers: action.payload
      }

    case actions.RESET_OPENED_PROVIDER:
      return {
        ...state,
        openedProvider: initialState.openedProvider
      }

    default:
      return state
  }
}
