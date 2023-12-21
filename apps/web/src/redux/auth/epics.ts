/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import { navigate } from '@reach/router'
import pick from 'lodash/pick'
import type { ActionsObservable } from 'redux-observable'
import { ofType, combineEpics } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'

import type { Actions } from './constants'
import {
  // Actions
  setIsLogged,
  setRequestErrors,
  setSignupDone,
  sendPasswordResetLinkDone,
  sendPasswordResetLinkError,
  resetUserPasswordDone,
  resetUserPasswordError,
  activateUserAccountDone,
  activateUserAccountError,
  // Types
  LOGIN,
  LOGOUT,
  SIGN_UP,
  SEND_PASSWORD_RESET_LINK,
  RESET_USER_PASSWORD,
  ACTIVATE_USER_ACCOUNT,
} from './constants'
import type { LogoutType } from './reducer'
import { Analytics } from 'src/helpers/Analytics'
import { cookieHandler, deleteCookies } from 'src/helpers/cookie'
import type { CreateActionProps } from 'src/helpers/redux'
import { users } from 'src/services/devopness'

const loginHandler = (response: any) => {
  cookieHandler(response)

  const result = setIsLogged({ isLogged: true })
  Analytics.trackActionEvent('User Logged In', { email: response.email })
  return result
}

export interface LogoutHandlerProps {
  logoutType?: LogoutType
  redirect?: boolean
}

export const logoutHandler = ({
  logoutType,
  redirect = true,
}: LogoutHandlerProps) => {
  deleteCookies()

  const result = setIsLogged({ isLogged: false, logoutType })
  // TODO: ideally this should be in a callback for logout action, when called from the logout click in Avatar component
  redirect && navigate('/signin', { replace: true })

  return result
}

export const login = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(LOGIN),
    mergeMap<CreateActionProps, any>((action) =>
      users.login(
        pick(action.payload, [
          'email',
          'password',
        ]),
        loginHandler,
        setRequestErrors
      )
    )
  )

export const logout = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(LOGOUT),
    mergeMap<CreateActionProps, any>((action) =>
      users.logout(() => logoutHandler(action.payload), setRequestErrors)
    )
  )

export const signup = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(SIGN_UP),
    mergeMap<CreateActionProps, any>((action) =>
      users.signUp(
        pick(action.payload, [
          'email',
          'name',
          'password',
        ]),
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

export const activateUserAccount = (action$: ActionsObservable<Actions>) =>
  action$.pipe(
    ofType(ACTIVATE_USER_ACCOUNT),
    mergeMap<CreateActionProps, any>((action) =>
      users.activeUserAccount(
        action.payload.userVerify,
        () => {
          if (action.payload.callbackSuccess) action.payload.callbackSuccess()
          return activateUserAccountDone()
        },
        activateUserAccountError
      )
    )
  )

export default combineEpics(
  logout,
  login,
  signup,
  sendPasswordResetLink,
  resetUserPassword,
  activateUserAccount
)
