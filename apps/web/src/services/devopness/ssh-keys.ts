import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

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
    environmentId: number,
    sshKeyCreate: SdkModels.SshKeyEnvironmentCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.environments.sshKeys.addEnvironmentSshKey(
          environmentId,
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
