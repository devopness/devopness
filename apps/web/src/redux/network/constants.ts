import { createAction } from '../../helpers/redux'

const duckNamePrefix = 'NETWORK_RULES'

// Redux Types
export const FETCH_NETWORK_RULES_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_NETWORK_RULES_BY_PROJECT_ID`
export const FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE`
export const FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR`

export const FETCH_LIST_ENVIRONMENT_NETWORK_RULES = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_NETWORK_RULES`
export const FETCH_LIST_ENVIRONMENT_NETWORK_RULES_DONE = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_NETWORK_RULES_DONE`
export const FETCH_LIST_ENVIRONMENT_NETWORK_RULES_ERROR = `${duckNamePrefix}/FETCH_LIST_ENVIRONMENT_NETWORK_RULES_ERROR`

export const FETCH_NETWORK_RULE_BY_ID = `${duckNamePrefix}/FETCH_NETWORK_RULE_BY_ID`
export const FETCH_NETWORK_RULE_BY_ID_DONE = `${duckNamePrefix}/FETCH_NETWORK_RULE_BY_ID_DONE`
export const FETCH_NETWORK_RULE_BY_ID_ERROR = `${duckNamePrefix}/FETCH_NETWORK_RULE_BY_ID_ERROR`

export const ADD_NETWORK_RULE = `${duckNamePrefix}/ADD_NETWORK_RULE`
export const ADD_NETWORK_RULE_DONE = `${duckNamePrefix}/ADD_NETWORK_RULE_DONE`
export const ADD_NETWORK_RULE_ERROR = `${duckNamePrefix}/ADD_NETWORK_RULE_ERROR`

export const DELETE_NETWORK_RULE = `${duckNamePrefix}/DELETE_NETWORK_RULE`
export const DELETE_NETWORK_RULE_DONE = `${duckNamePrefix}/DELETE_NETWORK_RULE_DONE`
export const DELETE_NETWORK_RULE_ERROR = `${duckNamePrefix}/DELETE_NETWORK_RULE_ERROR`

export const UPDATE_NETWORK_RULE = `${duckNamePrefix}/UPDATE_NETWORK_RULE`
export const UPDATE_NETWORK_RULE_DONE = `${duckNamePrefix}/UPDATE_NETWORK_RULE_DONE`
export const UPDATE_NETWORK_RULE_ERROR = `${duckNamePrefix}/UPDATE_NETWORK_RULE_ERROR`

export const RESET_NETWORK_RULES_ERROR = `${duckNamePrefix}/RESET_NETWORK_RULES_ERROR`
export const RESET_NETWORK_RULES_SUCCESS = `${duckNamePrefix}/RESET_NETWORK_RULES_SUCCESS`
export const RESET_NETWORK_RULES_DATA = `${duckNamePrefix}/RESET_NETWORK_RULES_DATA`

export const RESET_OPENED_NETWORK_RULES_ERROR = `${duckNamePrefix}/RESET_OPENED_NETWORK_RULES_ERROR`
export const RESET_OPENED_NETWORK_RULES_SUCCESS = `${duckNamePrefix}/RESET_OPENED_NETWORK_RULES_SUCCESS`
export const RESET_OPENED_NETWORK_RULES_DATA = `${duckNamePrefix}/RESET_OPENED_NETWORK_RULES_DATA`

// Redux Actions (format: { type, payload })
export const fetchNetworkRulesByProjectId = createAction(
  FETCH_NETWORK_RULES_BY_PROJECT_ID
)
export const fetchNetworkRulesByProjectIdDone = createAction(
  FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE
)
export const fetchNetworkRulesByProjectIdError = createAction(
  FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR
)

export const fetchListEnvironmentNetworkRules = createAction(
  FETCH_LIST_ENVIRONMENT_NETWORK_RULES
)
export const fetchListEnvironmentNetworkRulesDone = createAction(
  FETCH_LIST_ENVIRONMENT_NETWORK_RULES_DONE
)
export const fetchListEnvironmentNetworkRulesError = createAction(
  FETCH_LIST_ENVIRONMENT_NETWORK_RULES_ERROR
)

export const fetchNetworkRuleById = createAction(FETCH_NETWORK_RULE_BY_ID)
export const fetchNetworkRuleByIdDone = createAction(
  FETCH_NETWORK_RULE_BY_ID_DONE
)
export const fetchNetworkRuleByIdError = createAction(
  FETCH_NETWORK_RULE_BY_ID_ERROR
)

export const addNetworkRule = createAction(ADD_NETWORK_RULE)
export const addNetworkRuleDone = createAction(ADD_NETWORK_RULE_DONE)
export const addNetworkRuleError = createAction(ADD_NETWORK_RULE_ERROR)

export const deleteNetworkRule = createAction(DELETE_NETWORK_RULE)
export const deleteNetworkRuleDone = createAction(DELETE_NETWORK_RULE_DONE)
export const deleteNetworkRuleError = createAction(DELETE_NETWORK_RULE_ERROR)

export const updateNetworkRule = createAction(UPDATE_NETWORK_RULE)
export const updateNetworkRuleDone = createAction(UPDATE_NETWORK_RULE_DONE)
export const updateNetworkRuleError = createAction(UPDATE_NETWORK_RULE_ERROR)

export const resetNetworkRulesError = createAction(RESET_NETWORK_RULES_ERROR)
export const resetNetworkRulesSuccess = createAction(
  RESET_NETWORK_RULES_SUCCESS
)
export const resetNetworkData = createAction(RESET_NETWORK_RULES_DATA)

export const resetOpenedNetworkRulesError = createAction(
  RESET_OPENED_NETWORK_RULES_ERROR
)
export const resetOpenedNetworkRulesSuccess = createAction(
  RESET_OPENED_NETWORK_RULES_SUCCESS
)
export const resetOpenedNetworkData = createAction(
  RESET_OPENED_NETWORK_RULES_DATA
)
