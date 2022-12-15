import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from '../../services/devopness/api'

export default {
  fetchNetworkRulesById: (
    ruleId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.networkRules.getNetworkRule(ruleId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addNetworkRule: (
    environmentId: number,
    networkRuleCreate: SdkModels.NetworkRuleEnvironmentCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.environments.networkRules.addEnvironmentNetworkRule(
          environmentId,
          networkRuleCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  deleteNetworkRule: (
    ruleId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.networkRules.deleteNetworkRule(ruleId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  updateNetworkRule: (
    ruleId: number,
    networkRuleUpdate: SdkModels.NetworkRuleUpdate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.networkRules.updateNetworkRule(ruleId, networkRuleUpdate),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
