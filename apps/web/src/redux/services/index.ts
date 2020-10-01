import { useSelector, useDispatch } from 'react-redux'

import * as actionCreators from './constants'

import reducer, { initialState, InitialState } from './reducer'
import epics from './epics'
import { SdkModels } from '@devopness/sdk-js'

export {
  epics,
  reducer,
  initialState,
}

export const useServices = () => {
  const state = useSelector<any, InitialState>(state => state.services)

  const getParameter = (entryPoint: string): number => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    const parameter = Number(splitedMatch[splitedMatch.length - 1]) || 0
    return parameter
  }

  const projectId = getParameter('/projects/[0-9]+')

  const dispatch = useDispatch()

  const actions = {
    addServiceToProject: (serviceCreate: SdkModels.ServiceCreate) => {
      return dispatch(actionCreators.addServiceToProject({ projectId, serviceCreate }))
    },
    resetServicesData: () => dispatch(actionCreators.resetServicesData()),
  }

  return {
    ...state,
    ...actions,
  }
}
