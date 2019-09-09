import { connectDuck } from 'app/helpers/redux'

import {
  createServer,
  getServerCommand,
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

const mapDispatchToProps = (dispatch, props) => ({
  createServer: data => dispatch(createServer(data)),
  getServerCommand: data => dispatch(getServerCommand(data)),
})

export default connectDuck('servers', mapDispatchToProps)
export {
  epics,
  reducer,
  initialState,
}
