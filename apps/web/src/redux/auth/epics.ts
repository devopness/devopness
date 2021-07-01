/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { navigate } from '@reach/router'
import pick from 'lodash/pick'
import { map, mergeMap } from 'rxjs/operators'
import { ofType, combineEpics, ActionsObservable } from 'redux-observable'

import { users } from '../../services/devopness'

import { CreateActionProps } from '../../helpers/redux'
import {
  cookieHandler,
  hasRefreshCookie,
  deleteCookies,
} from '../../helpers/cookie'

import {
  Actions,
  // Actions
  setIsLogged,
  setRequestErrors,
  setSignupDone,
  sendPasswordResetLinkDone,
  sendPasswordResetLinkError,
  resetUserPasswordDone,
  resetUserPasswordError,
  activeUserAccountDone,
  activeUserAccountError,
  // Types
  LOGIN,
  LOGOUT,
  SIGN_UP,
  VALIDATE_AUTH_KEY,
  SEND_PASSWORD_RESET_LINK,
  RESET_USER_PASSWORD,
  ACTIVE_USER_ACCOUNT,
} from './constants'

const loginHandler = (response: any) => {
  cookieHandler(response)

  const result = setIsLogged(true)
  return result
}

const logoutHandler = () => {
  deleteCookies()

  const result = setIsLogged(false)
  // TODO: ideally this should be in a callback for logout action, when called from the logout click in Avatar component
  navigate('/signin', { replace: true })

  return result
}

export const login = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(LOGIN),
    mergeMap<CreateActionProps, any>((action) =>
      users.login(
        pick(action.payload, ['email', 'password']),
        loginHandler,
        setRequestErrors
      )
    )
  )

export const logout = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(LOGOUT),
    mergeMap<CreateActionProps, any>(() =>
      users.logout(logoutHandler, setRequestErrors)
    )
  )

export const signup = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(SIGN_UP),
    mergeMap<CreateActionProps, any>((action) =>
      users.signUp(
        pick(action.payload, ['email', 'name', 'password']),
        () => setSignupDone(true),
        setRequestErrors
      )
    )
  )

export const sendPasswordResetLink = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(SEND_PASSWORD_RESET_LINK),
    mergeMap<CreateActionProps, any>((action) =>
      users.sendPasswordResetLink(
        action.payload.userPasswordSendResetLink,
        sendPasswordResetLinkDone,
        sendPasswordResetLinkError
      )
    )
  )

export const resetUserPassword = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(RESET_USER_PASSWORD),
    mergeMap<CreateActionProps, any>((action) =>
      users.resetUserPassword(
        action.payload.userPasswordReset,
        resetUserPasswordDone,
        resetUserPasswordError
      )
    )
  )

export const validateAuthKey = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(VALIDATE_AUTH_KEY),
    map(hasRefreshCookie),
    map((isValidKey) => setIsLogged(Boolean(isValidKey)))
  )

export const activeUserAccount = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(ACTIVE_USER_ACCOUNT),
    mergeMap<CreateActionProps, any>((action) =>
      users.activeUserAccount(
        action.payload.userId,
        action.payload.activationHash,
        action.payload.expires,
        action.payload.signature,
        activeUserAccountDone,
        activeUserAccountError
      )
    )
  )

export default combineEpics(
  validateAuthKey,
  logout,
  login,
  signup,
  sendPasswordResetLink,
  resetUserPassword,
  activeUserAccount
)
