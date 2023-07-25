import { useSelector, useDispatch } from 'react-redux'

import type { SdkModels } from '@devopness/sdk-js'

import type { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import epics from './epics'
import type { InitialStateServices } from './reducer';
import reducer, { initialState } from './reducer'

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
