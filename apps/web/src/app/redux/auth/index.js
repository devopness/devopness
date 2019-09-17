import { useSelector, useDispatch } from 'react-redux'
import { connectDuck } from 'app/helpers/redux'

import {
  login,
  logout,
  signUp,
  setRequestErrors,
  setSignupDone,
  validateAuthKey
} from './constants'
// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

const mapDispatchToProps = (dispatch, props) => ({
  login: data => dispatch(login(data)),
  logout: data => dispatch(logout(data)),
  signUp: data => dispatch(signUp(data)),
  setRequestErrors: data => dispatch(setRequestErrors(data)),
  setSignupDone: data => dispatch(setSignupDone(data)),
  validateAuthKey: data => dispatch(validateAuthKey(data)),
})

export default connectDuck('auth', mapDispatchToProps)
export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useAuth = () => {
  const state = useSelector(state => state.auth) // select duck from store

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    login: data => dispatch(login(data)),
    logout: data => dispatch(logout(data)),
    signUp: data => dispatch(signUp(data)),
    setRequestErrors: data => dispatch(setRequestErrors(data)),
    setSignupDone: data => dispatch(setSignupDone(data)),
    validateAuthKey: data => dispatch(validateAuthKey(data)),
  }

  return {
    ...state,
    ...actions,
  }
}
