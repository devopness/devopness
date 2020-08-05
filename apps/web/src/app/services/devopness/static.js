import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  listLanguageRuntimes: (listLanguageRuntimesDone, listLanguageRuntimesError) => handleApiResponse(
    devopnessApi.static.listLanguageRuntimes(),
    listLanguageRuntimesDone,
    listLanguageRuntimesError
  ),
}
