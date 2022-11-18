import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from '../../services/devopness/api'

export default {
  fetchNetworRulesByProjectId: (
    projectId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.projects.networkRules.listProjectNetworkRules(projectId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchNetworRulesById: (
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
    projectId: number,
    networkRuleCreate: SdkModels.NetworkRuleProjectCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.projects.networkRules.addProjectNetworkRule(
          projectId,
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
