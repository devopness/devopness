import { useSelector, useDispatch } from 'react-redux'
import { SdkModels } from '@devopness/sdk-js'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import reducer, { initialState, InitialStateServices } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

export const useServices = () => {
  const state = useSelector<InitialStateRoot, InitialStateServices>(state => state.services)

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
    reloadServiceById: (serviceId: number, serviceReload: SdkModels.ServiceReload) => {
      return dispatch(actionCreators.reloadServiceById({ serviceId, serviceReload }))
    },
    restartServiceById: (serviceId: number, serviceRestart: SdkModels.ServiceRestart) => {
      return dispatch(actionCreators.restartServiceById({ serviceId, serviceRestart }))
    },
    updateStatusServiceById: (serviceId: number, serviceStatusUpdate: SdkModels.ServiceStatusUpdate) => {
      return dispatch(actionCreators.updateStatusServiceById({ serviceId, serviceStatusUpdate }))
    },
    fetchServiceById: (serviceId: number) => dispatch(actionCreators.fetchServiceById({ serviceId })),
    deleteServiceById: (serviceId: number) => dispatch(actionCreators.deleteServiceById({ serviceId })),
    fetchServicesByProjectId: () => dispatch(actionCreators.fetchServicesByProjectId({ projectId })),
    addServiceToProject: (serviceCreate: SdkModels.ServiceCreate) => {
      return dispatch(actionCreators.addServiceToProject({ projectId, serviceCreate }))
    },
    resetServicesData: () => dispatch(actionCreators.resetServicesData()),
    resetServiceData: () => dispatch(actionCreators.resetServiceData()),
    resetServiceActions: () => dispatch(actionCreators.resetServiceActions()),
  }

  return {
    ...state,
    ...actions,
  }
}
