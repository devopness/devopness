/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import { CreateActionProps } from '../../app/helpers/redux'

import { Actions } from './constants'

import { networkRules } from '../../services/devopness'

import {
  // Actions
  addNetworkRuleDone,
  addNetworkRuleError,
  fetchNetworkRulesByProjectIdDone,
  fetchNetworkRulesByProjectIdError,
  fetchNetworkRulesByIdDone,
  fetchNetworkRulesByIdError,
  deleteNetworkRuleDone,
  deleteNetworkRuleError,

  // Types
  ADD_NETWORK_RULE,
  DELETE_NETWORK_RULE,
  FETCH_NETWORK_RULES_BY_PROJECT_ID,
  FETCH_NETWORK_RULES_BY_ID,
} from './constants'

export const fetchNetworkRules = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_NETWORK_RULES_BY_PROJECT_ID),
  mergeMap<CreateActionProps, any>(action =>
    networkRules.fetchNetworRulesByProjectId(
      action.payload.projectId,
      fetchNetworkRulesByProjectIdDone,
      fetchNetworkRulesByProjectIdError,
    )),
)

export const fetchNetworkRulesById = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(FETCH_NETWORK_RULES_BY_ID),
  mergeMap<CreateActionProps, any>(action =>
    networkRules.fetchNetworRulesById(
      action.payload.ruleId,
      fetchNetworkRulesByIdDone,
      fetchNetworkRulesByIdError,
    )),
)

export const addNetworkRule = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(ADD_NETWORK_RULE),
  mergeMap<CreateActionProps, any>(action =>
    networkRules.addNetworkRule(
      action.payload.projectId,
      action.payload.data,
      addNetworkRuleDone,
      addNetworkRuleError,
    )),
)

export const deleteNetworkRule = (action$: ActionsObservable<Actions>) => action$.pipe(
  ofType(DELETE_NETWORK_RULE),
  mergeMap<CreateActionProps, any>(action =>
    networkRules.deleteNetworkRule(
      action.payload.ruleId,
      () => deleteNetworkRuleDone(action.payload),
      deleteNetworkRuleError,
    )),
)

export default combineEpics(
  fetchNetworkRules,
  addNetworkRule,
  deleteNetworkRule,
  fetchNetworkRulesById,
)
