import devopnessApi, { handleApiResponse } from './api'

export default {
  getActions: (...others) => handleApiResponse(
    devopnessApi.actions.listActions(),
    ...others
  ),
}
