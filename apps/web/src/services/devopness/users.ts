import { ApiResponse, SdkModels } from '@devopness/sdk-js'

import devopnessApi, { setApiAccessToken, handleApiResponse } from './api'
import { Analytics } from 'src/helpers/Analytics'
import { hasRefreshCookie, hasAccessCookie } from 'src/helpers/cookie'

export default {
  signUp: (body: SdkModels.UserCreate, ...others: Function[]) =>
    handleApiResponse(() => devopnessApi.users.addUser(body), ...others),
  login: (
    body: SdkModels.UserLogin,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      (): any => {
        const accessToken = hasAccessCookie()
        const refreshToken = hasRefreshCookie()

        if (accessToken && refreshToken) {
          // if we already have the tokens, we return them instead of fetching again
          return new Promise<
            Partial<
              ApiResponse<
                Pick<
                  SdkModels.UserLoginResponse,
                  'access_token' | 'refresh_token'
                >
              >
            >
          >((resolve) => {
            resolve({
              data: {
                access_token: accessToken,
                refresh_token: refreshToken,
              },
              status: 200,
            })
          })
        }
        return devopnessApi.users.loginUser({
          email: body.email,
          password: body.password,
        })
      },
      (response: SdkModels.UserRefreshTokenResponse) => {
        if (response.access_token) {
          setApiAccessToken(response.access_token)
        }
        // TODO: get currentUser without an extra/dedicated API call just for that
        devopnessApi.users.getUserMe().then((user) => {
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
    handleApiResponse(() => devopnessApi.users.getUserLogout(), ...others),
  getMyProfile: (...others: Function[]) =>
    handleApiResponse(() => devopnessApi.users.getUserMe(), ...others),
  refreshToken: (options: SdkModels.UserRefreshToken, ...others: Function[]) =>
    handleApiResponse(
      () => devopnessApi.users.refreshTokenUser(options),
      ...others
    ),
  newRefreshToken: (
    options: SdkModels.UserRefreshToken,
    ...others: Function[]
  ) => devopnessApi.users.refreshTokenUser(options),
  sendPasswordResetLink: (
    userPasswordSendResetLink: SdkModels.PasswordUserSendResetLink,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () =>
        devopnessApi.users.passwords.sendResetLinkUserPassword(
          userPasswordSendResetLink
        ),
      ...others
    ),
  resetUserPassword: (
    userPasswordReset: SdkModels.PasswordUserReset,
    ...others: Function[]
  ) =>
    handleApiResponse(
      () => devopnessApi.users.passwords.resetUserPassword(userPasswordReset),
      ...others
    ),
  activeUserAccount: (
    userVerify: SdkModels.UserVerify,
    callbackSuccess: Function,
    callbackError: Function
  ) =>
    handleApiResponse(
      () => devopnessApi.users.verifyUser(userVerify),
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    ),
}
