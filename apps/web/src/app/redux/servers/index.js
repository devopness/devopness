import { useSelector, useDispatch } from 'react-redux'

import * as actionCreators from './constants'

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
    fetchServerById: serverId => dispatch(actionCreators.fetchServerById(serverId)),
    fetchServersByProjectId: () => dispatch(actionCreators.fetchServersByProjectId(projectId)),
    setServers: servers => dispatch(actionCreators.setServers(servers)),
    selectOpenedServer: id => dispatch(actionCreators.selectOpenedServer(id)),
    createServer: (data) => dispatch(actionCreators.createServer({ data, projectId: projectId })),
    createServerError: data => dispatch(actionCreators.createServerError(data)),
    getConnectionCommand: data => dispatch(actionCreators.getConnectionCommand(data)),
    getConnectionCommandError: data => dispatch(actionCreators.getConnectionCommandError(data)),
    resetOpenedServer: () => dispatch(actionCreators.resetOpenedServer()),
    resetServers: () => dispatch(actionCreators.resetServers()),
  }

  return {
    ...state,
    ...actions,
  }
}
