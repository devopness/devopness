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

export const getParameterWithRegex = (entryPoint: string): number => {
  const href = window.location.href
  const matchId = href.match(`${entryPoint}`)
  const splitedMatch = matchId ? matchId[0].split('/') : []

  const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
  return parameter
}

export const useServers = () => {
  const state = useSelector<InitialStateRoot, InitialStateServers>(state => state.servers)

  const dispatch = useDispatch()

  const projectId = getParameterWithRegex('/projects/[0-9]+')

  const actions = {
    fetchServerById: (serverId: number) => dispatch(actionCreators.fetchServerById(serverId)),
    fetchServersByProjectId: () => dispatch(actionCreators.fetchServersByProjectId(projectId)),
    fetchConnectionCommand: (serverId: number) => dispatch(actionCreators.fetchConnectionCommand(serverId)),
    addServerToProject: (createServerData: SdkModels.ServerCreate) => {
      return dispatch(actionCreators.addServerToProject({ createServerData, projectId }))
    },
    updateServer: (serverId: number, serverUpdate: SdkModels.ServerUpdate) => {
      return dispatch(actionCreators.updateServer({ serverId, serverUpdate }))
    },
    resetServersData: () => dispatch(actionCreators.resetServersData()),
    resetServersError: () => dispatch(actionCreators.resetServersError()),
    resetServersDone: () => dispatch(actionCreators.resetServersDone()),
    resetOpenedServerData: () => dispatch(actionCreators.resetOpenedServerData()),
    resetOpenedServerError: () => dispatch(actionCreators.resetOpenedServerError()),
    resetOpenedServerDone: () => dispatch(actionCreators.resetOpenedServerDone()),
  }

  return {
    ...state,
    ...actions,
  }
}
