import { useSelector, useDispatch } from 'react-redux'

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
  const { applications } = state

  const href = window.location.href
  const matchProjectId = href.match('/projects/[0-9]+')
  const splitedMatch = matchProjectId ? matchProjectId[0].split('/') : []
  const projectId = splitedMatch[splitedMatch.length - 1]

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    addApplication: application => dispatch(actionCreators.addApplication({ application, projectId: projectId })),
    updateApplication: application => dispatch(actionCreators.updateApplication({ application, projectId: projectId })),
    setApplications: data => dispatch(actionCreators.setApplications({ data, projectId: projectId })),
    fetchApplications: data => dispatch(actionCreators.fetchApplications({ data, projectId: projectId })),
    fetchApplication: applicationId => dispatch(actionCreators.fetchApplication(applicationId)),
    fetchApplicationFrameworks: () => dispatch(actionCreators.fetchApplicationFrameworks()),
    deleteApplication: appId => dispatch(actionCreators.deleteApplication(appId)),
    resetApplicationsError: data => dispatch(actionCreators.resetApplicationsError({ data })),
    resetApplicationsSuccess: data => dispatch(actionCreators.resetApplicationsSuccess({ data })),
    selectApplication: appId => dispatch(actionCreators.selectApplication(appId)),
    resetOpenedApplication: () => dispatch(actionCreators.resetOpenedApplication()),
    resetApplications: () => dispatch(actionCreators.resetApplications()),
  }

  useNotificationWithEffect(() => actions.resetApplicationsSuccess(), applications.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
