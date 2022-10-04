/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'
import { invitations } from '../../services/devopness'
import {
  Actions,
  SEND_ENVIRONMENT_INVITATION,
  sendEnvironmentInvitationDone,
  sendEnvironmentInvitationError,
} from './constants'
import { SendEnvironmentInvitation } from './types'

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

export default combineEpics(sendEnvironmentInvitation)
