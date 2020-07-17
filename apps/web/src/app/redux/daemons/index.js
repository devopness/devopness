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

  const { daemons } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setDaemons: daemons => dispatch(actionCreators.setDaemons(daemons)),
    addDaemons: data => dispatch(actionCreators.addDaemons({ data, projectId: projectId })),
    fetchDaemonsByProjectId: () => dispatch(actionCreators.fetchDaemonsByProjectId(projectId)),
    fetchDaemonsById: daemonId => dispatch(actionCreators.fetchDaemonsById(daemonId)),
    deleteDaemons: daemonsId => dispatch(actionCreators.deleteDaemons(daemonsId)),
    resetDaemonsError: data => dispatch(actionCreators.resetDaemonsError({ data })),
    resetDaemonsSuccess: data => dispatch(actionCreators.resetDaemonsSuccess({ data })),
    resetDaemonsData: data => dispatch(actionCreators.resetDaemonsData({ data })),
  }

  useNotificationWithEffect(() => actions.resetDaemonsSuccess(), daemons.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
