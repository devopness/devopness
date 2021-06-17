import { useSelector, useDispatch } from 'react-redux'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import reducer, { initialState, InitialStateInvitation } from './reducer'
import epics from './epics'

import { useNotificationWithEffect } from '../../hooks/notification'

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
