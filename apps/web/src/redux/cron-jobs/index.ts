import { useDispatch, useSelector } from 'react-redux'

import { SdkModels } from '@devopness/sdk-js'

import { InitialStateRoot } from '../type'
import * as actionCreators from './constants'
import epics from './epics'
import reducer, { InitialStateCronJob, initialState } from './reducer'
import { useNotificationWithEffect } from 'src/hooks/notification'

export { epics, reducer, initialState }

export const useCronJobs = () => {
  const state = useSelector<InitialStateRoot, InitialStateCronJob>(
    (state) => state.cronJobs
  )

  const getParameter = (entryPoint: string) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const projectId = getParameter('/projects/[0-9]+')

  const dispatch = useDispatch()
  const actions = {
    addCronJobs: (
      environmentId: string,
      data: SdkModels.CronJobEnvironmentCreate
    ) =>
      dispatch(
        actionCreators.addCronJobs({
          params: { data, environmentId },
        })
      ),
    updateCronJob: (data: SdkModels.CronJobUpdate) =>
      dispatch(actionCreators.updateCronJob({ params: { data } })),
    fetchCronJobsByProjectId: () =>
      dispatch(
        actionCreators.fetchCronJobsByProjectId({
          params: { projectId },
        })
      ),
    fetchCronJobsById: (cronJobId: number) =>
      dispatch(
        actionCreators.fetchCronJobsById({
          params: { cronJobId },
        })
      ),
    deleteCronJobs: (keyId: number) =>
      dispatch(
        actionCreators.deleteCronJobs({
          params: { keyId, projectId },
        })
      ),
    resetCronJobData: () => dispatch(actionCreators.resetCronJobData()),
    resetCronJobsError: () => dispatch(actionCreators.resetCronJobsError()),
    resetCronJobsSuccess: () => dispatch(actionCreators.resetCronJobsSuccess()),
    resetOpenedCronJobData: () =>
      dispatch(actionCreators.resetOpenedCronJobData()),
    resetOpenedCronJobsError: () =>
      dispatch(actionCreators.resetOpenedCronJobsError()),
    resetOpenedCronJobsSuccess: () =>
      dispatch(actionCreators.resetOpenedCronJobsSuccess()),
  }

  useNotificationWithEffect(
    actions.resetCronJobsSuccess,
    state.cronJobs.success,
    'success'
  )
  useNotificationWithEffect(
    actions.resetOpenedCronJobsSuccess,
    state.openedCronJob.success,
    'success'
  )

  return {
    ...state,
    ...actions,
  }
}
