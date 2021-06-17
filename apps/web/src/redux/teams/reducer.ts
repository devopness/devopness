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
}

export const initialState: InitialStateTeam = {
  teams: {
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
    case actions.DELETE_TEAM_MEMBER:
      return {
        ...state,
        teams: {
          ...state.teams,
          loading: true,
        },
      }

    case actions.DELETE_TEAM_MEMBER_DONE:
      return {
        ...state,
        teams: {
          ...state.teams,
          loading: false,
          success: 'Member removed.',
        },
      }

    case actions.DELETE_TEAM_MEMBER_ERROR:
      return {
        ...state,
        teams: {
          ...state.teams,
          error: action.payload.error,
          loading: false,
        },
      }

    case actions.RESET_TEAMS_SUCCESS:
      return {
        ...state,
        teams: {
          ...state.teams,
          success: null,
        },
      }

    case actions.RESET_TEAMS_ERROR:
      return {
        ...state,
        teams: {
          ...state.teams,
          error: null,
        },
      }

    case actions.RESET_TEAMS_DATA:
      return {
        ...state,
        teams: initialState.teams,
      }

    default:
      return state
  }
}
