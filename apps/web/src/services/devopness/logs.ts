import devopnessApi, { handleApiResponse } from './api'

export default {
  getActionLog: (actionId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.logs.getActionLog(actionId),
    ...others
  ),
  getActionStepLog: (actionId: number, serverId: number, actionStepOrder: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.logs.getActionStepLog(actionId, serverId, actionStepOrder),
    ...others
  ),
  getDeploymentStepLog: (deploymentId: number, serverId: number, deploymentStepOrder: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.logs.getActionStepLog(deploymentId, serverId, deploymentStepOrder),
    ...others
  ),
  getServiceReloadLog: (serviceId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.logs.getServiceReloadLog(serviceId),
    ...others
  ),
  getServiceRestartLog: (serviceId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.logs.getServiceRestartLog(serviceId),
    ...others
  ),
  getServiceStartLog: (serviceId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.logs.getServiceStartLog(serviceId),
    ...others
  ),
  getServiceStatusLog: (serviceId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.logs.getServiceStatusLog(serviceId),
    ...others
  ),
  getServiceStopLog: (serviceId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.logs.getServiceStopLog(serviceId),
    ...others
  ),
}
