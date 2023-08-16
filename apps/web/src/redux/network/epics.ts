/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../helpers/redux'
import { networkRules } from '../../services/devopness'
import {
  // Actions
  fetchNetworkRuleByIdDone,
  fetchNetworkRuleByIdError,

  // Types
  FETCH_NETWORK_RULE_BY_ID,
} from './constants'

export const fetchNetworkRuleById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_NETWORK_RULE_BY_ID),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.ruleId) {
        return networkRules.fetchNetworkRulesById(
          action.payload.params.ruleId,
          fetchNetworkRuleByIdDone,
          fetchNetworkRuleByIdError
        )
      }
    })
  )

export default combineEpics(fetchNetworkRuleById)
