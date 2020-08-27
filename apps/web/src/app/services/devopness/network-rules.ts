import devopnessApi, { handleApiResponse } from '../../services/devopness/api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchNetworRulesByProjectId: (projectId: number, ...others: any): SdkModels.NetworkRule[] => handleApiResponse(
    devopnessApi.projects.networkRules.listProjectNetworkRules(projectId),
    ...others
  ),
  fetchNetworRulesById: (ruleId: number, ...others: any) => handleApiResponse(
    devopnessApi.networkRules.getNetworkRule(ruleId),
    ...others
  ),
  addNetworkRule: (projectId: number, networkRuleCreate: SdkModels.NetworkRuleCreate, ...others: any) => handleApiResponse(
    devopnessApi.projects.networkRules.addNetworkRuleToProject(projectId, networkRuleCreate),
    ...others
  ),
  deleteNetworkRule: (ruleId: number, ...others: any) => handleApiResponse(
    devopnessApi.networkRules.deleteNetworkRule(ruleId),
    ...others
  ),
}
