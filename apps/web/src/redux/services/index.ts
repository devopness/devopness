import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import * as actionCreators from './constants'

import reducer, { initialState, InitialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

export const useServices = () => {
  const state = useSelector<any, InitialState>(state => state.services)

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
    setServices: (services: SdkModels.Service[]) => dispatch(actionCreators.setServices(services)),
    reloadServiceById: (serviceId: number) => dispatch(actionCreators.reloadServiceById({ serviceId })),
    restartServiceById: (serviceId: number) => dispatch(actionCreators.restartServiceById({ serviceId })),
    updateStatusServiceById: (serviceId: number) => dispatch(actionCreators.updateStatusServiceById({ serviceId })),
    fetchServiceById: (serviceId: number) => dispatch(actionCreators.fetchServiceById({ serviceId })),
    deleteServiceById: (serviceId: number) => dispatch(actionCreators.deleteServiceById({ serviceId })),
    fetchServicesByProjectId: () => dispatch(actionCreators.fetchServicesByProjectId({ projectId })),
    addServiceToProject: (serviceCreate: SdkModels.ServiceCreate) => {
      return dispatch(actionCreators.addServiceToProject({ projectId, serviceCreate }))
    },
    resetServicesData: () => dispatch(actionCreators.resetServicesData()),
    resetServiceActions: () => dispatch(actionCreators.resetServiceActions()),
  }

  return {
    ...state,
    ...actions,
  }
}
