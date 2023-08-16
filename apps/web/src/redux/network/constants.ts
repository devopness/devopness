import { createAction } from '../../helpers/redux'

const duckNamePrefix = 'NETWORK_RULES'

// Redux Types
export const FETCH_NETWORK_RULES_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_NETWORK_RULES_BY_PROJECT_ID`
export const FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_NETWORK_RULES_BY_PROJECT_ID_DONE`
export const FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_NETWORK_RULES_BY_PROJECT_ID_ERROR`

export const FETCH_NETWORK_RULE_BY_ID = `${duckNamePrefix}/FETCH_NETWORK_RULE_BY_ID`
export const FETCH_NETWORK_RULE_BY_ID_DONE = `${duckNamePrefix}/FETCH_NETWORK_RULE_BY_ID_DONE`
export const FETCH_NETWORK_RULE_BY_ID_ERROR = `${duckNamePrefix}/FETCH_NETWORK_RULE_BY_ID_ERROR`

export const RESET_NETWORK_RULES_ERROR = `${duckNamePrefix}/RESET_NETWORK_RULES_ERROR`
export const RESET_NETWORK_RULES_SUCCESS = `${duckNamePrefix}/RESET_NETWORK_RULES_SUCCESS`
export const RESET_NETWORK_RULES_DATA = `${duckNamePrefix}/RESET_NETWORK_RULES_DATA`

export const RESET_OPENED_NETWORK_RULES_ERROR = `${duckNamePrefix}/RESET_OPENED_NETWORK_RULES_ERROR`
export const RESET_OPENED_NETWORK_RULES_SUCCESS = `${duckNamePrefix}/RESET_OPENED_NETWORK_RULES_SUCCESS`
export const RESET_OPENED_NETWORK_RULES_DATA = `${duckNamePrefix}/RESET_OPENED_NETWORK_RULES_DATA`

// Redux Actions (format: { type, payload })
export const fetchNetworkRuleById = createAction(FETCH_NETWORK_RULE_BY_ID)
export const fetchNetworkRuleByIdDone = createAction(
  FETCH_NETWORK_RULE_BY_ID_DONE
)
export const fetchNetworkRuleByIdError = createAction(
  FETCH_NETWORK_RULE_BY_ID_ERROR
)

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
