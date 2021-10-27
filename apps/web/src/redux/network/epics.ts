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
  addNetworkRuleDone,
  addNetworkRuleError,
  fetchNetworkRulesByProjectIdDone,
  fetchNetworkRulesByProjectIdError,
  fetchListEnvironmentNetworkRulesDone,
  fetchListEnvironmentNetworkRulesError,
  fetchNetworkRuleByIdDone,
  fetchNetworkRuleByIdError,
  deleteNetworkRuleDone,
  deleteNetworkRuleError,
  updateNetworkRuleDone,
  updateNetworkRuleError,

  // Types
  ADD_NETWORK_RULE,
  DELETE_NETWORK_RULE,
  UPDATE_NETWORK_RULE,
  FETCH_NETWORK_RULES_BY_PROJECT_ID,
  FETCH_LIST_ENVIRONMENT_NETWORK_RULES,
  FETCH_NETWORK_RULE_BY_ID,
} from './constants'

export const fetchNetworkRules = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_NETWORK_RULES_BY_PROJECT_ID),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.projectId) {
        return networkRules.fetchNetworRulesByProjectId(
          action.payload.params.projectId,
          fetchNetworkRulesByProjectIdDone,
          fetchNetworkRulesByProjectIdError
        )
      }
    })
  )

export const fetchListEnvironmentNetworkRules = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_LIST_ENVIRONMENT_NETWORK_RULES),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.environmentId) {
        return networkRules.fetchListEnvironmentNetworkRules(
          action.payload.params.environmentId,
          fetchListEnvironmentNetworkRulesDone,
          fetchListEnvironmentNetworkRulesError
        )
      }
    })
  )

export const fetchNetworkRuleById = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_NETWORK_RULE_BY_ID),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.ruleId) {
        return networkRules.fetchNetworRulesById(
          action.payload.params.ruleId,
          fetchNetworkRuleByIdDone,
          fetchNetworkRuleByIdError
        )
      }
    })
  )

export const addNetworkRule = (action$: ActionsObservable<CreateActionProps>) =>
  action$.pipe(
    ofType(ADD_NETWORK_RULE),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.projectId && action.payload.params.data) {
        return networkRules.addNetworkRule(
          action.payload.params.projectId,
          action.payload.params.data,
          addNetworkRuleDone,
          addNetworkRuleError
        )
      }
    })
  )

export const deleteNetworkRule = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(DELETE_NETWORK_RULE),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.ruleId) {
        return networkRules.deleteNetworkRule(
          action.payload.params.ruleId,
          deleteNetworkRuleDone,
          deleteNetworkRuleError
        )
      }
    })
  )

export const updateNetworkRule = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(UPDATE_NETWORK_RULE),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.ruleId) {
        return networkRules.updateNetworkRule(
          action.payload.params.ruleId,
          action.payload.params.data,
          updateNetworkRuleDone,
          updateNetworkRuleError
        )
      }
    })
  )

export default combineEpics(
  fetchListEnvironmentNetworkRules,
  fetchNetworkRules,
  addNetworkRule,
  deleteNetworkRule,
  updateNetworkRule,
  fetchNetworkRuleById
)
