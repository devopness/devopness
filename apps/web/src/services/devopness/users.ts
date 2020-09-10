import devopnessApi, { setApiAccessToken, handleApiResponse } from './api'
import { ApiResponse, SdkModels } from '@devopness/sdk-js'

export default {
  signUp: (body: SdkModels.UserCreate, ...others: any): void => handleApiResponse(
    devopnessApi.users.addUser(body),
    ...others
  ),
  login: (body: SdkModels.LoginCredentials, callbackSuccess: any, callbackError: any) => handleApiResponse(
    devopnessApi.users.login({ email: body.email, password: body.password }),
    (response: ApiResponse<SdkModels.UserTokens>) => {
      if (response && response.data) {
        setApiAccessToken(response.data.access_token)
      }
      return callbackSuccess(response)
    },
    callbackError
  ),
  logout: (...others: any): void => handleApiResponse(
    devopnessApi.users.logout(),
    ...others
  ),
  getMyProfile: (...others: any) => handleApiResponse(
    devopnessApi.users.getCurrentUser(),
    ...others
  ),
  refreshToken: (options: SdkModels.UserRefreshTokenCreate, ...others: any): SdkModels.UserTokens => handleApiResponse(
    devopnessApi.users.refreshToken(options),
    ...others
  ),
  sendPasswordResetLink: (userPasswordSendResetLink: SdkModels.UserPasswordSendResetLink, ...others: any): void => handleApiResponse(
    devopnessApi.users.sendUserPasswordResetLink(userPasswordSendResetLink),
    ...others
  ),
  resetUserPassword: (userPasswordReset: SdkModels.UserPasswordReset, ...others: any): void => handleApiResponse(
    devopnessApi.users.resetUserPassword(userPasswordReset),
    ...others
  ),
}
