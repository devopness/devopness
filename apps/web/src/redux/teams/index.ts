import { useSelector, useDispatch } from 'react-redux'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import reducer, { initialState, InitialStateTeam } from './reducer'
import epics from './epics'

import { useNotificationWithEffect } from 'src/hooks/notification'
export { epics, reducer, initialState }

// Setup redux hook
export const useTeams = () => {
  const state = useSelector<InitialStateRoot, InitialStateTeam>(
    (state) => state.teams
  )

  const dispatch = useDispatch()

  const actions = {
    listTeamMembers: (teamId: number) => {
      return dispatch(actionCreators.listTeamMembers({ teamId }))
    },
    deleteTeamMember: (teamId: number, memberId: number) => {
      return dispatch(
        actionCreators.deleteTeamMember({
          teamId,
          memberId,
        })
      )
    },
    resetTeamMemberSuccess: () => {
      return dispatch(actionCreators.resetTeamMemberSuccess())
    },
    resetTeamMemberError: () => {
      return dispatch(actionCreators.resetTeamMemberError())
    },
    resetTeamMemberData: () => {
      return dispatch(actionCreators.resetTeamMemberData())
    },
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(
    actions.resetTeamMemberError,
    state.members.error,
    getTypeError(state.members.error)
  )

  return {
    ...state,
    ...actions,
  }
}
