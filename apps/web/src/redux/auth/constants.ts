import { createAction, CreateActionProps } from '../../app/helpers/redux'

const duckNamePrefix = 'AUTH'

// Redux Types
export const LOGIN = `${duckNamePrefix}/LOGIN`

export const LOGOUT = `${duckNamePrefix}/LOGOUT`

export const SET_IS_LOGGED = `${duckNamePrefix}/SET_IS_LOGGED`

export const VALIDATE_AUTH_KEY = `${duckNamePrefix}/VALIDATE_AUTH_KEY`

export const SIGN_UP = `${duckNamePrefix}/SIGN_UP`

export const SET_ERRORS = `${duckNamePrefix}/SET_ERRORS`

export const RESET_ERRORS = `${duckNamePrefix}/RESET_ERRORS`

export const SET_SIGNUP_DONE = `${duckNamePrefix}/SET_SIGNUP_DONE`

export const SEND_PASSWORD_RESET_LINK = `${duckNamePrefix}/SEND_PASSWORD_RESET_LINK`
export const SEND_PASSWORD_RESET_LINK_DONE = `${duckNamePrefix}/SEND_PASSWORD_RESET_LINK_DONE`
export const SEND_PASSWORD_RESET_LINK_ERROR = `${duckNamePrefix}/SEND_PASSWORD_RESET_LINK_ERROR`

export const RESET_SEND_PASSWORD_RESET_LINK_ERROR = `${duckNamePrefix}/RESET_SEND_PASSWORD_RESET_LINK_ERROR`
export const RESET_SEND_PASSWORD_RESET_LINK_SUCCESS = `${duckNamePrefix}/RESET_SEND_PASSWORD_RESET_LINK_SUCCESS`

export const RESET_USER_PASSWORD = `${duckNamePrefix}/RESET_USER_PASSWORD`
export const RESET_USER_PASSWORD_DONE = `${duckNamePrefix}/RESET_USER_PASSWORD_DONE`
export const RESET_USER_PASSWORD_ERROR = `${duckNamePrefix}/RESET_USER_PASSWORD_ERROR`

export const ACTIVE_USER_ACCOUNT = `${duckNamePrefix}/ACTIVE_USER_ACCOUNT`
export const ACTIVE_USER_ACCOUNT_DONE = `${duckNamePrefix}/ACTIVE_USER_ACCOUNT_DONE`
export const ACTIVE_USER_ACCOUNT_ERROR = `${duckNamePrefix}/ACTIVE_USER_ACCOUNT_ERROR`

// Redux Actions (format: { type, payload })
export const login = createAction(LOGIN)

export const logout = createAction(LOGOUT)

export const signUp = createAction(SIGN_UP)

export const setIsLogged = createAction(SET_IS_LOGGED)

export const setRequestErrors = createAction(SET_ERRORS)

export const resetErrors = createAction(RESET_ERRORS)

export const setSignupDone = createAction(SET_SIGNUP_DONE)

export const validateAuthKey = createAction(VALIDATE_AUTH_KEY)

export const sendPasswordResetLink = createAction(SEND_PASSWORD_RESET_LINK)
export const sendPasswordResetLinkDone = createAction(SEND_PASSWORD_RESET_LINK_DONE)
export const sendPasswordResetLinkError = createAction(SEND_PASSWORD_RESET_LINK_ERROR)

export const resetPasswordResetLinkError = createAction(RESET_SEND_PASSWORD_RESET_LINK_ERROR)
export const resetPasswordResetLinkSuccess = createAction(RESET_SEND_PASSWORD_RESET_LINK_SUCCESS)

export const resetUserPassword = createAction(RESET_USER_PASSWORD);
export const resetUserPasswordDone = createAction(RESET_USER_PASSWORD_DONE);
export const resetUserPasswordError = createAction(RESET_USER_PASSWORD_ERROR);

export const activeUserAccount = createAction(ACTIVE_USER_ACCOUNT)
export const activeUserAccountDone = createAction(ACTIVE_USER_ACCOUNT_DONE)
export const activeUserAccountError = createAction(ACTIVE_USER_ACCOUNT_ERROR)

export type Actions = CreateActionProps
