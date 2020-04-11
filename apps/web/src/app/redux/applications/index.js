import { useSelector, useDispatch } from 'react-redux'
import { useProjects } from 'app/redux/projects'

import { useNotificationWithEffect } from 'app/hooks/notification'
import * as actionCreators from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useApplications = () => {
  const state = useSelector(state => state.applications) // select duck from store
  const { openedProject } = useProjects()

  const { applications } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    upsertApplication: data => dispatch(actionCreators.upsertApplication({ data, projectId: openedProject.id })),
    setApplications: data => dispatch(actionCreators.setApplications({ data, projectId: openedProject.id })),
    fetchApplications: data => dispatch(actionCreators.fetchApplications({ data, projectId: openedProject.id })),
    fetchApplication: applicationId => dispatch(actionCreators.fetchApplication(applicationId)),
    fetchApplicationFrameworks: () => dispatch(actionCreators.fetchApplicationFrameworks()),
    deleteApplication: appId => dispatch(actionCreators.deleteApplication(appId)),
    resetApplicationsError: data => dispatch(actionCreators.resetApplicationsError({ data })),
    resetApplicationsSuccess: data => dispatch(actionCreators.resetApplicationsSuccess({ data })),
    selectApplication: appId => dispatch(actionCreators.selectApplication(appId)),
    resetOpenedApplication: () => dispatch(actionCreators.resetOpenedApplication()),

  }

  useNotificationWithEffect(() => actions.resetApplicationsError(), applications.error)
  useNotificationWithEffect(() => actions.resetApplicationsSuccess(), applications.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
