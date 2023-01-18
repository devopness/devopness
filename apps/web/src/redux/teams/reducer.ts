/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../helpers/redux'
import { GenericDataList } from '../type'

import * as actions from './constants'

export interface InitialStateTeam {
  teams: GenericDataList<SdkModels.MemberRelation>
  members: GenericDataList<SdkModels.MemberRelation>
}

export const initialState: InitialStateTeam = {
  teams: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
  members: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
}

export default (
  state: InitialStateTeam = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.LIST_TEAM_MEMBERS:
      return {
        ...state,
        members: {
          ...state.members,
          loading: true,
        },
      }

    case actions.LIST_TEAM_MEMBERS_DONE:
      return {
        ...state,
        members: {
          ...state.members,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.LIST_TEAM_MEMBERS_ERROR:
      return {
        ...state,
        members: {
          ...state.members,
          error: action.payload.error,
          loading: false,
        },
      }

    case actions.DELETE_TEAM_MEMBER:
      return {
        ...state,
        members: {
          ...state.members,
          loading: true,
        },
      }

    case actions.DELETE_TEAM_MEMBER_DONE:
      return {
        ...state,
        members: {
          ...state.members,
          success: 'Team member removed.',
          loading: false,
        },
      }

    case actions.DELETE_TEAM_MEMBER_ERROR:
      return {
        ...state,
        members: {
          ...state.members,
          error: action.payload.error,
          loading: false,
        },
      }

    case actions.RESET_TEAM_MEMBER_SUCCESS:
      return {
        ...state,
        members: {
          ...state.members,
          success: null,
        },
      }

    case actions.RESET_TEAM_MEMBER_ERROR:
      return {
        ...state,
        members: {
          ...state.members,
          error: null,
        },
      }

    case actions.RESET_TEAM_MEMBER_DATA:
      return {
        ...state,
        members: initialState.members,
      }

    default:
      return state
  }
}
