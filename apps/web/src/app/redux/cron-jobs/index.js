import { useSelector, useDispatch } from 'react-redux'
import { useParams } from '@reach/router'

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
export const useCronJobs = () => {
  const state = useSelector(state => state.cron_jobs) // select duck from store
  const { cron_jobs } = state
  const { projectId } = useParams()

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setCronJobs: data => dispatch(actionCreators.setCronJobs(data)),
    addCronJobs: data => dispatch(actionCreators.addCronJobs({ data, projectId: projectId })),
    fetchCronJobsByProjectId: data => dispatch(actionCreators.fetchCronJobsByProjectId({ data, projectId: projectId })),
    deleteCronJobs: keyId => dispatch(actionCreators.deleteCronJobs({ keyId, projectId: projectId })),
    resetCronJobsError: data => dispatch(actionCreators.resetCronJobsError({ data })),
    resetCronJobsSuccess: data => dispatch(actionCreators.resetCronJobsSuccess({ data })),
  }

  useNotificationWithEffect(() => actions.resetCronJobsSuccess(), cron_jobs.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
