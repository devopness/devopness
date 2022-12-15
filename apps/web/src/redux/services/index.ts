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

  const actions = {
    fetchServiceById: (serviceId: number) => {
      return dispatch(
        actionCreators.fetchServiceById({
          params: { serviceId },
        })
      )
    },
    addService: (
      serviceCreate: SdkModels.ServiceEnvironmentCreate,
      environmentId: number
    ) => {
      return dispatch(
        actionCreators.addService({
          params: { environmentId, serviceCreate },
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
