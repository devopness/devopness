import { useSelector, useDispatch } from 'react-redux'

import { SdkModels } from '@devopness/sdk-js'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import epics from './epics'
import reducer, { initialState, InitialStateServers } from './reducer'

export { epics, reducer, initialState }

export const getParameterWithRegex = (entryPoint: string): number => {
  const href = window.location.href
  const matchId = href.match(`${entryPoint}`)
  const splitedMatch = matchId ? matchId[0].split('/') : []

  const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
  return parameter
}

export const useServers = () => {
  const state = useSelector<InitialStateRoot, InitialStateServers>(
    (state) => state.servers
  )

  const dispatch = useDispatch()

  const projectId = getParameterWithRegex('/projects/[0-9]+')

  const actions = {
    fetchServerById: (serverId: number) => {
      if (serverId) {
        return dispatch(
          actionCreators.fetchServerById({
            params: { serverId },
          })
        )
      }
    },
    fetchServersByProjectId: () => {
      if (projectId) {
        return dispatch(
          actionCreators.fetchServersByProjectId({
            params: { projectId },
          })
        )
      }
    },
    fetchConnectionCommand: (serverId: number) => {
      if (serverId) {
        return dispatch(
          actionCreators.fetchConnectionCommand({
            params: { serverId },
          })
        )
      }
    },
    addServerToProject: (
      environmentId: number,
      createServerData: SdkModels.ServerEnvironmentCreate
    ) => {
      if (createServerData) {
        return dispatch(
          actionCreators.addServerToProject({
            params: { createServerData, environmentId },
          })
        )
      }
    },
    updateServer: (serverId: number, serverUpdate: SdkModels.ServerUpdate) => {
      if (serverId && serverUpdate) {
        return dispatch(
          actionCreators.updateServer({
            params: { serverId, serverUpdate },
          })
        )
      }
    },
    resetServersData: () => dispatch(actionCreators.resetServersData()),
    resetServersError: () => dispatch(actionCreators.resetServersError()),
    resetServersDone: () => dispatch(actionCreators.resetServersDone()),
    resetOpenedServerData: () =>
      dispatch(actionCreators.resetOpenedServerData()),
    resetOpenedServerError: () =>
      dispatch(actionCreators.resetOpenedServerError()),
    resetOpenedServerDone: () =>
      dispatch(actionCreators.resetOpenedServerDone()),
  }

  return {
    ...state,
    ...actions,
  }
}
