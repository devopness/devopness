/**
 * NOTE: Epics are used to take care of side-effects in redux.
 * They are action streamers which can be subscribed.
 *
 * Refs: [rxjs, redux-observable]
 */
import pick from 'lodash/pick'
import { ofType, combineEpics } from 'redux-observable'
import { map, mergeMap } from 'rxjs/operators'

import { cookieHandler, hasRefreshCookie, deleteCookies } from 'app/helpers/request'
import { users } from 'app/services/devopness'

import {
  // Actions
  setIsLogged,
  setRequestErrors,
  setSignupDone,
  // Types
  LOGIN,
  LOGOUT,
  SIGN_UP,
  VALIDATE_AUTH_KEY,
} from './constants'

const loginHandler = response => {
  cookieHandler(response)
  return setIsLogged(true)
}
const logoutHandler = response => {
  deleteCookies()
  return setIsLogged(false)
}

export const signup = action$ => action$.pipe(
  ofType(SIGN_UP),
  mergeMap(action =>
    users.signUp(
      pick(action.payload, ['email', 'name', 'password']),
      () => setSignupDone(true),
      setRequestErrors,
    ))
)

export const login = (action$, state$) => action$.pipe(
  ofType(LOGIN),
  mergeMap(action =>
    users.login(
      pick(action.payload, ['email', 'password']),
      loginHandler,
      setRequestErrors
    )
  )
)

export const logout = (action$, state$) => action$.pipe(
  ofType(LOGOUT),
  mergeMap(action => users.logout(
    logoutHandler,
    setRequestErrors,
  )),
)

export const validateAuthKey = (action$, state$) => action$.pipe(
  ofType(VALIDATE_AUTH_KEY),
  map(hasRefreshCookie),
  map(isValidKey => setIsLogged(Boolean(isValidKey))),
)

export default combineEpics(
  validateAuthKey,
  logout,
  login,
  signup
)
