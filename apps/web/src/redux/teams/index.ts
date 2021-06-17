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
    deleteTeamMember: (teamId: number, memberId: number) => {
      return dispatch(
        actionCreators.deleteTeamMember({
          teamId,
          memberId,
        })
      )
    },
    resetEnvironmentTeamsSuccess: () => {
      return dispatch(actionCreators.resetEnvironmentTeamsSuccess())
    },
    resetEnvironmentTeamsError: () => {
      return dispatch(actionCreators.resetEnvironmentTeamsError())
    },
    resetEnvironmentTeamsData: () => {
      return dispatch(actionCreators.resetEnvironmentTeamsData())
    },
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(
    actions.resetEnvironmentTeamsError,
    state.teams.error,
    getTypeError(state.teams.error)
  )

  return {
    ...state,
    ...actions,
  }
}
