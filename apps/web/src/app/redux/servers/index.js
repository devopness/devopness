import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'app/hooks/notification'

import {
  createServer,
  getServerCommand,
  startStatusPooling,
  stopStatusPooling,
  setRequestErrors,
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

  const { errorResponse } = state

  const actions = { // set actions with dispatch
    createServer: data => dispatch(createServer(data)),
    startStatusPooling: data => dispatch(startStatusPooling(data)),
    stopStatusPooling: data => dispatch(stopStatusPooling(data)),
    getServerCommand: data => dispatch(getServerCommand(data)),
    setRequestErrors: data => dispatch(setRequestErrors(data)),
  }

  useNotificationWithEffect(() => actions.setRequestErrors(null), errorResponse)

  return {
    ...state,
    ...actions,
  }
}
