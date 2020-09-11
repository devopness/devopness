import devopnessApi, { handleApiResponse } from './api'

export default {
  getActions: (...others: Function[]) => handleApiResponse(
    devopnessApi.actions.listActions(),
    ...others
  ),
}
