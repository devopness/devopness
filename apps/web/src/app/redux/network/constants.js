import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'NETWORK_RULES'

// Redux Types
export const FETCH_NETWORK_RULES_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_NETWORK_RULES_BY_PROJECT_ID`
export const FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE`
export const FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR`

export const ADD_NETWORK_RULE = `${duckNamePrefix}/ADD_NETWORK_RULE`
export const ADD_NETWORK_RULE_DONE = `${duckNamePrefix}/ADD_NETWORK_RULE_DONE`
export const ADD_NETWORK_RULE_ERROR = `${duckNamePrefix}/ADD_NETWORK_RULE_ERROR`

export const DELETE_NETWORK_RULE = `${duckNamePrefix}/DELETE_NETWORK_RULE`
export const DELETE_NETWORK_RULE_DONE = `${duckNamePrefix}/DELETE_NETWORK_RULE_DONE`
export const DELETE_NETWORK_RULE_ERROR = `${duckNamePrefix}/DELETE_NETWORK_RULE_ERROR`

export const SET_NETWORK_RULES = `${duckNamePrefix}/SET_NETWORK_RULES`

export const RESET_NETWORK_RULES_ERROR = `${duckNamePrefix}/RESET_NETWORK_RULES_ERROR`
export const RESET_NETWORK_RULES_SUCCESS = `${duckNamePrefix}/RESET_NETWORK_RULES_SUCCESS`

// Redux Actions (format: { type, payload })
export const fetchNetworkRulesByProjectId = createAction(FETCH_NETWORK_RULES_BY_PROJECT_ID)
export const fetchNetworkRulesByProjectIdDone = createAction(FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE)
export const fetchNetworkRulesByProjectIdError = createAction(FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR)

export const addNetworkRule = createAction(ADD_NETWORK_RULE)
export const addNetworkRuleDone = createAction(ADD_NETWORK_RULE_DONE)
export const addNetworkRuleError = createAction(ADD_NETWORK_RULE_ERROR)

export const deleteNetworkRule = createAction(DELETE_NETWORK_RULE)
export const deleteNetworkRuleDone = createAction(DELETE_NETWORK_RULE_DONE)
export const deleteNetworkRuleError = createAction(DELETE_NETWORK_RULE_ERROR)

export const setNetworkRules = createAction(SET_NETWORK_RULES)

export const resetNetworkRulesError = createAction(RESET_NETWORK_RULES_ERROR)
export const resetNetwrokRulesSuccess = createAction(RESET_NETWORK_RULES_SUCCESS)
