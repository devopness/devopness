import { useSelector, useDispatch } from 'react-redux'

import { SdkModels } from '@devopness/sdk-js'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import epics from './epics'
import reducer, { initialState, InitialStateServices } from './reducer'

export { epics, reducer, initialState }

export const useServices = () => {
  const state = useSelector<InitialStateRoot, InitialStateServices>(
    (state) => state.services
  )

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
    fetchServiceById: (serviceId: number) => {
      return dispatch(
        actionCreators.fetchServiceById({
          params: { serviceId },
        })
      )
    },
    fetchServicesByProjectId: () => {
      return dispatch(
        actionCreators.fetchServicesByProjectId({
          params: { projectId },
        })
      )
    },
    addServiceToProject: (serviceCreate: SdkModels.ServiceProjectCreate) => {
      return dispatch(
        actionCreators.addServiceToProject({
          params: { projectId, serviceCreate },
        })
      )
    },
    deleteServiceById: (serviceId: number) => {
      return dispatch(
        actionCreators.deleteServiceById({
          params: { serviceId },
        })
      )
    },
    reloadServiceById: (
      serviceId: number,
      serviceReload: SdkModels.ServiceReload
    ) => {
      return dispatch(
        actionCreators.reloadServiceById({
          params: { serviceId, serviceReload },
        })
      )
    },
    restartServiceById: (
      serviceId: number,
      serviceRestart: SdkModels.ServiceRestart
    ) => {
      return dispatch(
        actionCreators.restartServiceById({
          params: { serviceId, serviceRestart },
        })
      )
    },
    updateStatusServiceById: (
      serviceId: number,
      serviceStatusUpdate: SdkModels.ServiceUpdateStatus
    ) => {
      return dispatch(
        actionCreators.updateStatusServiceById({
          params: { serviceId, serviceStatusUpdate },
        })
      )
    },
    updateServiceById: (
      serviceId: number,
      serviceUpdate: SdkModels.ServiceUpdate
    ) => {
      return dispatch(
        actionCreators.updateService({
          params: { serviceId, serviceUpdate },
        })
      )
    },
    resetServicesData: () => dispatch(actionCreators.resetServicesData()),
    resetOpenedServiceData: () =>
      dispatch(actionCreators.resetOpenedServiceData()),
    resetServiceActions: () => dispatch(actionCreators.resetServiceActions()),
  }

  return {
    ...state,
    ...actions,
  }
}
