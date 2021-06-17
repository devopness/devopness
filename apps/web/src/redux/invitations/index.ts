import { useSelector, useDispatch } from 'react-redux'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import reducer, { initialState, InitialStateInvitation } from './reducer'
import epics from './epics'

export { epics, reducer, initialState }

// Setup redux hook
export const useInvitations = () => {
  const state = useSelector<InitialStateRoot, InitialStateInvitation>(
    (state) => state.invitations
  )

  const dispatch = useDispatch()

  const actions = {
    fetchEnvironmentInvitations: (environmentId: number) => {
      return dispatch(
        actionCreators.fetchEnvironmentInvitations({ environmentId })
      )
    },
    resetEnvironmentInvitationsData: () => {
      return dispatch(actionCreators.resetEnvironmentInvitationsData())
    },
  }

  return {
    ...state,
    ...actions,
  }
}
