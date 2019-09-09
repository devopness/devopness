import { connectDuck } from 'app/helpers/redux'

import {
  fetchProfile,
  setOnboardingFinished,
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

const mapDispatchToProps = (dispatch, props) => ({
  fetchProfile: data => dispatch(fetchProfile(data)),
  setOnboardingFinished: data => dispatch(setOnboardingFinished(data)),
})

export default connectDuck('profile', mapDispatchToProps)
export {
  epics,
  reducer,
  initialState,
}
