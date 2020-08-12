import { useSelector, useDispatch } from 'react-redux'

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
  fetchServerById,
  deleteServers,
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
  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const projectId = getParameter('/projects/[0-9]+')

  const dispatch = useDispatch()

  const actions = { // set actions with dispatch
    setServers: servers => dispatch(setServers(servers)),
    selectOpenedServer: id => dispatch(selectOpenedServer(id)),
    createServer: (data) => dispatch(createServer({ data, projectId: projectId })),
    fetchServerById: serverId => dispatch(fetchServerById(serverId)),
    createServerError: data => dispatch(createServerError(data)),
    getConnectionCommand: data => dispatch(getConnectionCommand(data)),
    getConnectionCommandError: data => dispatch(getConnectionCommandError(data)),
    fetchServersByProjectId: () => dispatch(fetchServersByProjectId(projectId)),
    resetOpenedServer: data => dispatch(resetOpenedServer()),
    resetServers: data => dispatch(resetServers()),
    deleteServers: id => dispatch(deleteServers()),
  }

  useNotificationWithEffect(() => actions.createServerError(null), state.createServerReq.error)
  useNotificationWithEffect(() => actions.getConnectionCommandError(null), state.connectionCommand.error)

  return {
    ...state,
    ...actions,
  }
}
