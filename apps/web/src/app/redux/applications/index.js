import { useSelector, useDispatch } from 'react-redux'

import * as actionCreators from './constants'

// Make easy to import all important ducks information
import epics from './epics'
import reducer, { initialState } from './reducer'
import { useNotificationWithEffect } from 'src/hooks/notification'

export { epics, reducer, initialState }

// Setup redux hook
export const useApplications = () => {
  const state = useSelector((state) => state.applications)

  const dispatch = useDispatch()
  const actions = {
    fetchApplications: (projectId) =>
      dispatch(
        actionCreators.fetchApplications({
          params: { projectId },
        })
      ),
    fetchApplicationById: (applicationId) =>
      dispatch(
        actionCreators.fetchApplicationById({
          params: { applicationId },
        })
      ),
    fetchListEnvironmentApplications: (environmentId) =>
      dispatch(
        actionCreators.fetchListEnvironmentApplications({
          params: { environmentId },
        })
      ),
    fetchApplicationFrameworks: () =>
      dispatch(actionCreators.fetchApplicationFrameworks()),
    addApplication: (environmentId, application) =>
      dispatch(
        actionCreators.addApplication({
          params: { application, environmentId },
        })
      ),
    updateApplication: (application) =>
      dispatch(
        actionCreators.updateApplication({
          params: { application },
        })
      ),
    deleteApplication: (applicationId) =>
      dispatch(
        actionCreators.deleteApplication({
          params: { applicationId },
        })
      ),
    resetApplicationsData: () =>
      dispatch(actionCreators.resetApplicationsData()),
    resetApplicationsError: () =>
      dispatch(actionCreators.resetApplicationsError()),
    resetApplicationsSuccess: () =>
      dispatch(actionCreators.resetApplicationsSuccess()),
    resetOpenedApplication: () =>
      dispatch(actionCreators.resetOpenedApplicationData()),
    resetOpenedApplicationError: () =>
      dispatch(actionCreators.resetOpenedApplicationError()),
    resetOpenedApplicationSuccess: () =>
      dispatch(actionCreators.resetOpenedApplicationSuccess()),
  }

  useNotificationWithEffect(
    actions.resetApplicationsSuccess,
    state.applications.success,
    'success'
  )
  useNotificationWithEffect(
    actions.resetApplicationsSuccess,
    state.openedApplication.success,
    'success'
  )

  return {
    ...state,
    ...actions,
  }
}
