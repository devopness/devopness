import { useSelector, useDispatch } from 'react-redux'
import { connectDuck } from 'app/helpers/redux'

import {
  createServer,
  getServerCommand,
  startStatusPooling,
  stopStatusPooling,
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

const mapDispatchToProps = (dispatch, props) => ({
  createServer: data => dispatch(createServer(data)),
  startStatusPooling: data => dispatch(startStatusPooling(data)),
  stopStatusPooling: data => dispatch(stopStatusPooling(data)),
  getServerCommand: data => dispatch(getServerCommand(data)),
})

export default connectDuck('servers', mapDispatchToProps)
export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useServers = () => {
  const state = useSelector(state => state.servers) // select duck from store

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    createServer: data => dispatch(createServer(data)),
    startStatusPooling: data => dispatch(startStatusPooling(data)),
    stopStatusPooling: data => dispatch(stopStatusPooling(data)),
    getServerCommand: data => dispatch(getServerCommand(data)),
  }

  return {
    ...state,
    ...actions,
  }
}
