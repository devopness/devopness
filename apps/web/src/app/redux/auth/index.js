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
