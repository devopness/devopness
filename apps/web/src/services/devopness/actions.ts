import devopnessApi, { handleApiResponse } from './api'

export default {
  getActions: (...others: Function[]) =>
    handleApiResponse(() => devopnessApi.actions.listActions(), ...others),
  getAction: (actionId: number, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.actions.getAction(actionId),
      ...others
    ),
}
