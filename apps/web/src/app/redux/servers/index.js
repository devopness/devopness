import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'app/hooks/notification'

import {
  createServer,
  createServerError,
  fetchServers,
  getConnectionCommand,
  getConnectionCommandError,
  startStatusPooling,
  stopStatusPooling,
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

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
    createServerError: data => dispatch(createServerError(data)),
    getConnectionCommand: data => dispatch(getConnectionCommand(data)),
    getConnectionCommandError: data => dispatch(getConnectionCommandError(data)),
    startStatusPooling: data => dispatch(startStatusPooling(data)),
    stopStatusPooling: data => dispatch(stopStatusPooling(data)),
    fetchServers: data => dispatch(fetchServers(data)),
  }

  useNotificationWithEffect(() => actions.createServerError(null), state.createServerReq.error)
  useNotificationWithEffect(() => actions.getConnectionCommandError(null), state.connectionCommand.error)

  return {
    ...state,
    ...actions,
  }
}
