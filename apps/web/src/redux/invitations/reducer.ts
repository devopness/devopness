/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../helpers/redux'
import { GenericDataList } from '../type'

import * as actions from './constants'

export interface InitialStateInvitation {
  invitations: GenericDataList<SdkModels.Invitation>
}

export const initialState: InitialStateInvitation = {
  invitations: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (
  state: InitialStateInvitation = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.FETCH_ENVIRONMENT_INVITATIONS:
      return {
        ...state,
        invitations: {
          ...state.invitations,
          loading: true,
        },
      }

    case actions.FETCH_ENVIRONMENT_INVITATIONS_DONE:
      return {
        ...state,
        invitations: {
          ...state.invitations,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_ENVIRONMENT_INVITATIONS_ERROR:
      return {
        ...state,
        invitations: {
          ...state.invitations,
          error: action.payload.error,
          loading: false,
        },
      }

    case actions.RESET_ENVIRONMENT_INVITATIONS_DATA:
      return {
        ...state,
        invitations: initialState.invitations,
      }

    default:
      return state
  }
}
