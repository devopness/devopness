import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchSSHKeysByProjectId: (projectId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.sshKeys.listProjectSshKeys(projectId),
    ...others
  ),
  fetchSSHKeysById: (sshKeyId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.sshKeys.getSshKey(sshKeyId),
    ...others
  ),
  addSSHKeys: (projectId: number, sshKeyCreate: SdkModels.SshKeyCreate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.projects.sshKeys.addSshKeyToProject(projectId, sshKeyCreate),
    ...others
  ),
  deleteSSHKeys: (sshKeyId: number, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.sshKeys.deleteSshKey(sshKeyId),
    ...others
  ),
}
