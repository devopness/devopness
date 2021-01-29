import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'src/hooks/notification'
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
export const useDaemons = () => {
  // select duck from store
  const state = useSelector(state => state.daemons)
  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const projectId = getParameter('/projects/[0-9]+')

  const { daemons, openedDaemons } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    addDaemons: data => dispatch(actionCreators.addDaemons({ data, projectId: projectId })),
    updateDaemon: data => dispatch(actionCreators.updateDaemon({ data })),
    fetchDaemonsByProjectId: () => dispatch(actionCreators.fetchDaemonsByProjectId(projectId)),
    resetDaemonsError: () => dispatch(actionCreators.resetDaemonsError()),
    resetDaemonsSuccess: () => dispatch(actionCreators.resetDaemonsSuccess()),
    resetDaemonsData: () => dispatch(actionCreators.resetDaemonsData()),
    fetchDaemonById: daemonId => dispatch(actionCreators.fetchDaemonById(daemonId)),
    deleteDaemon: daemonsId => dispatch(actionCreators.deleteDaemon(daemonsId)),
    resetOpenedDaemonError: () => dispatch(actionCreators.resetOpenedDaemonError()),
    resetOpenedDaemonSuccess: () => dispatch(actionCreators.resetOpenedDaemonSuccess()),
    resetOpenedDaemonData: () => dispatch(actionCreators.resetOpenedDaemonData()),
  }

  useNotificationWithEffect(() => actions.resetDaemonsSuccess(), daemons.success, 'success')
  useNotificationWithEffect(() => actions.resetOpenedDaemonSuccess(), openedDaemons.success, 'success')
  useNotificationWithEffect(() => actions.resetOpenedDaemonError(), openedDaemons.error, 'error')

  return {
    ...state,
    ...actions,
  }
}
