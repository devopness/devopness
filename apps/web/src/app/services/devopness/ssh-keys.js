import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'
import { apiRequest } from 'app/helpers/api'

export default {
  fetchSSHKeys: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.sshKeys.listProjectSshKeys(projectId),
    ...others
  ),
  addSSHKeys: (projectId, sshKey, ...others) => handleApiResponse(
    devopnessApi.projects.sshKeys.addSshKeyToProject(projectId, sshKey),
    ...others
  ),
  deleteSSHKeys: (keyId, ...others) => apiRequest(
    `/ssh-keys/${keyId}`,
    { method: 'DELETE' },
    ...others
  ),
}
