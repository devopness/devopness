import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import reducer, { initialState, InitialStateServers } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

export const useServers = () => {
  const state = useSelector<InitialStateRoot, InitialStateServers>(state => state.servers)

  const dispatch = useDispatch()

  const getParameter = (entryPoint: string): number => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
    return parameter
  }

  const projectId = getParameter('/projects/[0-9]+')

  const actions = {
    fetchServerById: (serverId: number) => dispatch(actionCreators.fetchServerById(serverId)),
    fetchServersByProjectId: () => dispatch(actionCreators.fetchServersByProjectId(projectId)),
    fetchConnectionCommand: (serverId: number) => dispatch(actionCreators.fetchConnectionCommand(serverId)),
    addServerToProject: (createServerData: SdkModels.ServerCreate) => {
      return dispatch(actionCreators.addServerToProject({ createServerData, projectId }))
    },
    resetOpenedServer: () => dispatch(actionCreators.resetOpenedServer()),
    resetServers: () => dispatch(actionCreators.resetServers()),
  }

  return {
    ...state,
    ...actions,
  }
}
