import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  getActions: (...others) => handleApiResponse(
    devopnessApi.actions.listActions(),
    ...others
  ),
}
