import devopnessApi, { handleApiResponse } from 'app/services/devopness/api'

export default {
  fetchSSHKeys: (projectId, ...others) => handleApiResponse(
    devopnessApi.projects.sshKeys.listProjectSshKeys(projectId),
    ...others
  ),
  addSSHKeys: (projectId, sshKey, ...others) => handleApiResponse(
    devopnessApi.projects.sshKeys.addSshKeyToProject(projectId, sshKey),
    ...others
  ),
  deleteSSHKeys: (sshKeyId, ...others) => handleApiResponse(
    devopnessApi.sshKeys.deleteSshKey(sshKeyId),
    ...others
  ),
}
