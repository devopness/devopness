import { ApiResponse, SdkModels } from '@devopness/sdk-js'

import devopnessApi, { setApiAccessToken, handleApiResponse } from './api'
import { Analytics } from 'src/helpers/Analytics'
import { hasRefreshCookie, hasAccessCookie } from 'src/helpers/cookie'

export default {
  signUp: (body: SdkModels.UserCreate, ...others: Function[]) =>
    handleApiResponse(() => devopnessApi.users.addUser(body), ...others),
  login: (
    body: SdkModels.LoginCredentials,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      (): any => {
        const accessToken = hasAccessCookie()
        const refreshToken = hasRefreshCookie()

        if (accessToken && refreshToken) {
          // if we already have the tokens, we return them instead of fetching again
          return new Promise<Partial<ApiResponse<SdkModels.UserTokens>>>(
            (resolve) => {
              resolve({
                data: {
                  access_token: accessToken,
                  refresh_token: refreshToken,
                },
                status: 200,
              })
            }
          )
        }
        return devopnessApi.users.login({
          email: body.email,
          password: body.password,
        })
      },
      (response: SdkModels.UserTokens) => {
        if (response.access_token) {
          setApiAccessToken(response.access_token)
        }
        // TODO: get currentUser without an extra/dedicated API call just for that
        devopnessApi.users.getCurrentUser().then((user) => {
          const currentUser: SdkModels.User = user.data
          Analytics.trackUserIdentity(
            currentUser.id,
            currentUser.name,
            currentUser.email
          )
        })
        return callbackSuccess(response)
      },
      callbackError
    ),
  logout: (...others: Function[]) =>
    handleApiResponse(() => devopnessApi.users.logout(), ...others),
  getMyProfile: (...others: Function[]) =>
    handleApiResponse(() => devopnessApi.users.getCurrentUser(), ...others),
  refreshToken: (
    options: SdkModels.UserRefreshTokenCreate,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () => devopnessApi.users.refreshToken(options),
      ...others
    ),
  newRefreshToken: (
    options: SdkModels.UserRefreshTokenCreate,
    ...others: Function[]
  ) => devopnessApi.users.refreshToken(options),
  sendPasswordResetLink: (
    userPasswordSendResetLink: SdkModels.UserPasswordSendResetLink,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.users.sendUserPasswordResetLink(userPasswordSendResetLink),
      ...others
    ),
  resetUserPassword: (
    userPasswordReset: SdkModels.UserPasswordReset,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () => devopnessApi.users.resetUserPassword(userPasswordReset),
      ...others
    ),
  activeUserAccount: (
    userAccountActivate: SdkModels.UserAccountActivate,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.users.activateUser(userAccountActivate),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
