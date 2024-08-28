import { useSelector, useDispatch } from 'react-redux'

import * as actionCreators from './constants'
import epics from './epics'
import type { InitialState } from './reducer'
import reducer, { initialState } from './reducer'
export { epics, reducer, initialState }

// Setup redux hook
export const useStaticData = () => {
  const state = useSelector<any, InitialState>((state) => state.staticData) // select duck from store
  const dispatch = useDispatch()

  const actions = {
    // set actions with dispatch
    fetchEnvironmentOptions: () =>
      dispatch(actionCreators.fetchEnvironmentOptions()),
    fetchServiceOptions: () => dispatch(actionCreators.fetchServiceOptions()),
    fetchCloudProviderService: (serviceCode: string) =>
      dispatch(actionCreators.fetchCloudProviderService({ serviceCode })),
    fetchCloudProviderServiceRegions: (
      serviceCode: string,
      regionCode: string
    ) =>
      dispatch(
        actionCreators.fetchCloudProviderServiceRegions({
          serviceCode,
          regionCode,
        })
      ),
    resetOptions: () => dispatch(actionCreators.resetOptions()),
    fetchPermissions: () => dispatch(actionCreators.fetchPermissions()),
  }

  return {
    ...state,
    ...actions,
  }
}
