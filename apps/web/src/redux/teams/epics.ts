/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'

import { teams } from '../../services/devopness'

import {
  Actions,
  DELETE_TEAM_MEMBER,
  LIST_TEAM_MEMBERS,
  deleteTeamMemberDone,
  deleteTeamMemberError,
  listTeamMembersDone,
  listTeamMembersError,
} from './constants'

export const deleteTeamMember = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(DELETE_TEAM_MEMBER),
    mergeMap<CreateActionProps, any>((action) => {
      return teams.deleteTeamMember(
        action.payload.teamId,
        action.payload.memberId,
        deleteTeamMemberDone,
        deleteTeamMemberError
      )
    })
  )

export const listTeamMembers = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(LIST_TEAM_MEMBERS),
    mergeMap<CreateActionProps, any>((action) => {
      return teams.listTeamMembers(
        action.payload.teamId,
        listTeamMembersDone,
        listTeamMembersError
      )
    })
  )

export default combineEpics(deleteTeamMember, listTeamMembers)
