import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from '../../hooks/notification'
import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import epics from './epics'
import reducer, { initialState, InitialStateInvitation } from './reducer'

export { epics, reducer, initialState }

// Setup redux hook
export const useInvitations = () => {
  const state = useSelector<InitialStateRoot, InitialStateInvitation>(
    (state) => state.invitations
  )

  const dispatch = useDispatch()

  const actions = {
    sendEnvironmentInvitation: (environmentId: number, email: string) => {
      return dispatch(
        actionCreators.sendEnvironmentInvitation({
          environmentId,
          params: {
            email,
          },
        })
      )
    },
    resetEnvironmentInvitationsData: () => {
      return dispatch(actionCreators.resetEnvironmentInvitationsData())
    },
    resetEnvironmentInvitationData: () => {
      return dispatch(actionCreators.resetEnvironmentInvitationData())
    },
    resetEnvironmentInvitationError: () => {
      return dispatch(actionCreators.resetEnvironmentInvitationError())
    },
    resetEnvironmentInvitationSuccess: () => {
      return dispatch(actionCreators.resetEnvironmentInvitationSuccess())
    },
  }

  useNotificationWithEffect(
    actions.resetEnvironmentInvitationSuccess,
    state.invitation.success,
    'success'
  )

  return {
    ...state,
    ...actions,
  }
}
