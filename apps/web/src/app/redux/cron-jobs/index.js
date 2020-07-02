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
export const useCronJobs = () => {
  const state = useSelector(state => state.cronJobs) // select duck from store
  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const projectId = getParameter('/projects/[0-9]+')

  const { cronJobs } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setCronJobs: data => dispatch(actionCreators.setCronJobs(data)),
    addCronJobs: data => dispatch(actionCreators.addCronJobs({ data, projectId: projectId })),
    fetchCronJobsByProjectId: () => dispatch(actionCreators.fetchCronJobsByProjectId({ projectId: projectId })),
    fetchCronJobsById: cronJobId => dispatch(actionCreators.fetchCronJobsById({ cronJobId })),
    deleteCronJobs: keyId => dispatch(actionCreators.deleteCronJobs({ keyId, projectId: projectId })),
    resetCronJobsError: data => dispatch(actionCreators.resetCronJobsError({ data })),
    resetCronJobsSuccess: data => dispatch(actionCreators.resetCronJobsSuccess({ data })),
    resetCronJobData: () => dispatch(actionCreators.resetCronJobData()),
  }

  useNotificationWithEffect(() => actions.resetCronJobsSuccess(), cronJobs.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
