import devopnessApi, { handleApiResponse } from './api'

export default {
  getActionLog: (actionId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.actions.getAction(actionId),
      ...others
    ),
  getActionStepLog: (
    actionId: number,
    serverId: number,
    actionStepOrder: number,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () => devopnessApi.logs.getActionLog(actionId, actionStepOrder, serverId),
      ...others
    ),
  getDeploymentStepLog: (
    deploymentId: number,
    serverId: number,
    deploymentStepOrder: number,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.logs.getActionLog(
          deploymentId,
          serverId,
          deploymentStepOrder
        ),
      ...others
    ),
}
