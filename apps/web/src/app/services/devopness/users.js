import devopnessApi, { setApiAccessToken, handleApiResponse } from 'app/services/devopness/api'

export default {
  signUp: (body, ...others) => handleApiResponse(
    devopnessApi.users.addUser(body),
    ...others
  ),
  login: (body, callbackSuccess, callbackError) => handleApiResponse(
    devopnessApi.users.login({ email: body.email, password: body.password }),
    (response) => {
      if (response && response.data) {
        setApiAccessToken(response.data.access_token)
      }
      return callbackSuccess(response)
    },
    callbackError
  ),
  logout: (...others) => handleApiResponse(
    devopnessApi.users.logout(),
    ...others
  ),
  getMyProfile: (...others) => handleApiResponse(
    devopnessApi.users.getUser('me'),
    ...others
  ),
  refreshToken: (options, ...others) => handleApiResponse(
    devopnessApi.users.refreshToken(options),
    ...others
  )
}
