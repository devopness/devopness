import { useSelector, useDispatch } from 'react-redux'
import { useProjects } from 'app/redux/projects'

import { useNotificationWithEffect } from 'app/hooks/notification'

import {
  createServer,
  createServerError,
  fetchServersByProjectId,
  getConnectionCommand,
  getConnectionCommandError,
  selectOpenedServer,
  resetOpenedServer,
  setServers,
  resetServers,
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
  const { openedProject } = useProjects()

  const dispatch = useDispatch()

  const actions = { // set actions with dispatch
    setServers: servers => dispatch(setServers(servers)),
    selectOpenedServer: id => dispatch(selectOpenedServer(id)),
    createServer: (data) => dispatch(createServer({ data, projectId: openedProject.id })),
    createServerError: data => dispatch(createServerError(data)),
    getConnectionCommand: data => dispatch(getConnectionCommand(data)),
    getConnectionCommandError: data => dispatch(getConnectionCommandError(data)),
    fetchServersByProjectId: () => dispatch(fetchServersByProjectId(openedProject.id)),
    resetOpenedServer: data => dispatch(resetOpenedServer()),
    resetServers: data => dispatch(resetServers()),
  }

  useNotificationWithEffect(() => actions.createServerError(null), state.createServerReq.error)
  useNotificationWithEffect(() => actions.getConnectionCommandError(null), state.connectionCommand.error)

  return {
    ...state,
    ...actions,
  }
}
