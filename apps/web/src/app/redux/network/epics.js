/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { networkRules } from 'app/services/devopness'

import {
  // Actions
  addNetworkRuleDone,
  addNetworkRuleError,
  fetchNetworkRulesByProjectIdDone,
  fetchNetworkRulesByProjectIdError,
  deleteNetworkRuleDone,
  deleteNetworkRuleError,

  // Types
  ADD_NETWORK_RULE,
  DELETE_NETWORK_RULE,
  FETCH_NETWORK_RULES_BY_PROJECT_ID,
} from './constants'

export const fetchNetworkRules = action$ => action$.pipe(
  ofType(FETCH_NETWORK_RULES_BY_PROJECT_ID),
  mergeMap(action =>
    networkRules.fetchNetworRuleskByProjectId(
      action.payload,
      fetchNetworkRulesByProjectIdDone,
      fetchNetworkRulesByProjectIdError,
    )),
)

export const addNetworkRule = action$ => action$.pipe(
  ofType(ADD_NETWORK_RULE),
  mergeMap(action =>
    networkRules.addNetworkRule(
      action.payload.projectId,
      action.payload.data,
      addNetworkRuleDone,
      addNetworkRuleError,
    )),
)

export const deleteNetworkRule = action$ => action$.pipe(
  ofType(DELETE_NETWORK_RULE),
  mergeMap(action =>
    networkRules.deleteNetworkRule(
      action.payload,
      () => deleteNetworkRuleDone(action.payload),
      deleteNetworkRuleError,
    )),
)

export default combineEpics(
  fetchNetworkRules,
  addNetworkRule,
  deleteNetworkRule,
)
