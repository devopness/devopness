import devopnessApi, { handleApiResponse } from '../../services/devopness/api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchNetworRulesByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.networkRules.listProjectNetworkRules(projectId),
    ...others
  ),
  fetchNetworRulesById: (ruleId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.networkRules.getNetworkRule(ruleId),
    ...others
  ),
  addNetworkRule: (projectId: number, networkRuleCreate: SdkModels.NetworkRuleCreate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.networkRules.addNetworkRuleToProject(projectId, networkRuleCreate),
    ...others
  ),
  deleteNetworkRule: (ruleId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.networkRules.deleteNetworkRule(ruleId),
    ...others
  ),
}
