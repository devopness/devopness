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

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    addCronJobs: data => dispatch(actionCreators.addCronJobs({ data, projectId })),
    updateCronJob: data => dispatch(actionCreators.updateCronJob({ data })),
    fetchCronJobsByProjectId: () => dispatch(actionCreators.fetchCronJobsByProjectId({ projectId })),
    fetchCronJobsById: cronJobId => dispatch(actionCreators.fetchCronJobsById({ cronJobId })),
    deleteCronJobs: keyId => dispatch(actionCreators.deleteCronJobs({ keyId, projectId })),
    resetCronJobData: () => dispatch(actionCreators.resetCronJobData()),
    resetCronJobsError: () => dispatch(actionCreators.resetCronJobsError()),
    resetCronJobsSuccess: () => dispatch(actionCreators.resetCronJobsSuccess()),
    resetOpenedCronJobData: () => dispatch(actionCreators.resetOpenedCronJobData()),
    resetOpenedCronJobsError: () => dispatch(actionCreators.resetOpenedCronJobsError()),
    resetOpenedCronJobsSuccess: () => dispatch(actionCreators.resetOpenedCronJobsSuccess()),
  }

  useNotificationWithEffect(() => actions.resetCronJobsSuccess(), state.cronJobs.success, 'success')
  useNotificationWithEffect(() => actions.resetOpenedCronJobsSuccess(), state.openedCronJob.success, 'success')
  useNotificationWithEffect(() => actions.resetOpenedCronJobsError(), state.openedCronJob.error, 'error')

  return {
    ...state,
    ...actions,
  }
}
