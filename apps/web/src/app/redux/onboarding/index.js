import { connectDuck } from 'app/helpers/redux'

import {
  setOnboardingFinished,
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'

const mapDispatchToProps = (dispatch, props) => ({
  setOnboardingFinished: data => dispatch(setOnboardingFinished(data)),
})

export default connectDuck('onboarding', mapDispatchToProps)
export {
  reducer,
  initialState,
}
