import devopnessApi, { setApiAccessToken, handleApiResponse } from './api'
import { ApiResponse, SdkModels } from '@devopness/sdk-js'

export default {
  signUp: (body: SdkModels.UserCreate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.users.addUser(body),
    ...others
  ),
  login: (body: SdkModels.LoginCredentials, callbackSuccess: Function, callbackError: Function) => handleApiResponse(
    () => devopnessApi.users.login({ email: body.email, password: body.password }),
    (response: ApiResponse<SdkModels.UserTokens>) => {
      if (response && response.data) {
        setApiAccessToken(response.data.access_token)
      }
      return callbackSuccess(response)
    },
    callbackError
  ),
  logout: (...others: Function[]) => handleApiResponse(
    () => devopnessApi.users.logout(),
    ...others
  ),
  getMyProfile: (...others: Function[]) => handleApiResponse(
    () => devopnessApi.users.getCurrentUser(),
    ...others
  ),
  refreshToken: (options: SdkModels.UserRefreshTokenCreate, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.users.refreshToken(options),
    ...others
  ),
  sendPasswordResetLink: (userPasswordSendResetLink: SdkModels.UserPasswordSendResetLink, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.users.sendUserPasswordResetLink(userPasswordSendResetLink),
    ...others
  ),
  resetUserPassword: (userPasswordReset: SdkModels.UserPasswordReset, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.users.resetUserPassword(userPasswordReset),
    ...others
  ),
  activeUserAccount: (userId: number, activationHash: string, expires: number, signature: string, ...others: Function[]) => handleApiResponse(
    () => devopnessApi.users.activateUser(userId, activationHash, expires, signature),
    ...others
  ),
}
