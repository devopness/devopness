import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  fetchNetworRuleskByProjectId: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.networkRules.listProjectNetworkRules(projectId),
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
