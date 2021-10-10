import devopnessApi, { handleApiResponse } from './api'
import { SdkModels } from '@devopness/sdk-js'

export default {
  fetchSSHKeysByProjectId: (
    projectId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.projects.sshKeys.listProjectSshKeys(projectId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchListEnvironmentSshKeys: (
    environmentId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.environments.sshKeys.listEnvironmentSshKeys(environmentId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  fetchSSHKeysById: (
    sshKeyId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.sshKeys.getSshKey(sshKeyId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  addSSHKeys: (
    projectId: number,
    sshKeyCreate: SdkModels.SshKeyCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.projects.sshKeys.addSshKeyToProject(
          projectId,
          sshKeyCreate
        ),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  deleteSSHKeys: (
    sshKeyId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.sshKeys.deleteSshKey(sshKeyId),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
  updateSSHKeys: (
    sshKeyId: number,
    sshKeyUpdate: SdkModels.SshKeyUpdate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.sshKeys.updateSshKey(sshKeyId, sshKeyUpdate),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
