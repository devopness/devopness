/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../helpers/redux'
import { GenericDataList, GenericData } from '../type'

import * as actions from './constants'

export interface InitialStateInvitation {
  invitations: GenericDataList<SdkModels.Invitation>
  invitation: GenericData<SdkModels.Invitation>
}

export const initialState: InitialStateInvitation = {
  invitations: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
  invitation: {
    data: null,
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

    case actions.SEND_ENVIRONMENT_INVITATION:
      return {
        ...state,
        invitation: {
          ...state.invitation,
          loading: true,
        },
      }

    case actions.SEND_ENVIRONMENT_INVITATION_DONE:
      const emailAddress = action.payload?.email || 'email'
      return {
        ...state,
        invitation: {
          ...state.invitation,
          success: `Invitation sent to ${emailAddress} to confirm membership`,
          loading: false,
        },
      }

    case actions.SEND_ENVIRONMENT_INVITATION_ERROR:
      return {
        ...state,
        invitation: {
          ...state.invitation,
          error: action.payload.error,
          loading: false,
        },
      }

    case actions.RESET_ENVIRONMENT_INVITATIONS_DATA:
      return {
        ...state,
        invitations: initialState.invitations,
      }

    case actions.RESET_ENVIRONMENT_INVITATION_DATA:
      return {
        ...state,
        invitation: initialState.invitation,
      }

    case actions.RESET_ENVIRONMENT_INVITATION_ERROR:
      return {
        ...state,
        invitation: {
          ...state.invitation,
          error: null,
        },
      }

    case actions.RESET_ENVIRONMENT_INVITATION_SUCCESS:
      return {
        ...state,
        invitation: {
          ...state.invitation,
          success: null,
        },
      }

    default:
      return state
  }
}
