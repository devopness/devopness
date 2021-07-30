/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { SendEnvironmentInvitation } from './types'

import { CreateActionProps } from '../../helpers/redux'

import { invitations } from '../../services/devopness'

import {
  Actions,
  FETCH_ENVIRONMENT_INVITATIONS,
  SEND_ENVIRONMENT_INVITATION,
  fetchEnvironmentInvitationsDone,
  fetchEnvironmentInvitationsError,
  sendEnvironmentInvitationDone,
  sendEnvironmentInvitationError,
} from './constants'

export const fetchEnvironmentInvitations = (
  action$: ActionsObservable<Actions>
) =>
  action$.pipe(
    ofType(FETCH_ENVIRONMENT_INVITATIONS),
    mergeMap<CreateActionProps, any>((action) => {
      return invitations.fetchEnvironmentInvitations(
        action.payload.environmentId,
        fetchEnvironmentInvitationsDone,
        fetchEnvironmentInvitationsError
      )
    })
  )

export const sendEnvironmentInvitation = (
  action$: ActionsObservable<Actions>
) =>
  action$.pipe(
    ofType(SEND_ENVIRONMENT_INVITATION),
    mergeMap<CreateActionProps<SendEnvironmentInvitation>, any>((action) => {
      return invitations.sendInvitation(
        action.payload!.environmentId,
        action.payload!.params,
        () => {
          return sendEnvironmentInvitationDone(action.payload!.params)
        },
        sendEnvironmentInvitationError
      )
    })
  )

export default combineEpics(
  fetchEnvironmentInvitations,
  sendEnvironmentInvitation
)
