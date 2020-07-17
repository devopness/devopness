import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  fetchNetworRulesByProjectId: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.networkRules.listProjectNetworkRules(projectId),
    ...others
  ),
  fetchNetworRulesById: (ruleId, ...others) => handleApiResponse(
    devopnessApi.networkRules.getNetworkRule(ruleId),
    ...others
  ),
  addNetworkRule: (projectId, networkRuleCreate, ...others) => handleApiResponse(
    devopnessApi.projects.networkRules.addNetworkRuleToProject(projectId, networkRuleCreate),
    ...others
  ),
  deleteNetworkRule: (ruleId, ...others) => handleApiResponse(
    devopnessApi.networkRules.deleteNetworkRule(ruleId),
    ...others
  ),
}
