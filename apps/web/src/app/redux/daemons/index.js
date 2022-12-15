import { useSelector, useDispatch } from 'react-redux'

import * as actionCreators from './constants'

// Make easy to import all important ducks information
import epics from './epics'
import reducer, { initialState } from './reducer'
import { useNotificationWithEffect } from 'src/hooks/notification'

export { epics, reducer, initialState }

// Setup redux hook
export const useDaemons = () => {
  // select duck from store
  const state = useSelector((state) => state.daemons)

  const dispatch = useDispatch()

  const actions = {
    // set actions with dispatch
    fetchDaemonById: (daemonId) => {
      if (daemonId) {
        return dispatch(
          actionCreators.fetchDaemonById({
            params: { daemonId },
          })
        )
      }
    },
    updateDaemon: (data) => {
      if (data) {
        return dispatch(
          actionCreators.updateDaemon({
            params: { data },
          })
        )
      }
    },
    deleteDaemon: (daemonsId) => {
      if (daemonsId) {
        return dispatch(
          actionCreators.deleteDaemon({
            params: { daemonsId },
          })
        )
      }
    },
    resetDaemonsError: () => dispatch(actionCreators.resetDaemonsError()),
    resetDaemonsSuccess: () => dispatch(actionCreators.resetDaemonsSuccess()),
    resetDaemonsData: () => dispatch(actionCreators.resetDaemonsData()),
    resetOpenedDaemonError: () =>
      dispatch(actionCreators.resetOpenedDaemonError()),
    resetOpenedDaemonSuccess: () =>
      dispatch(actionCreators.resetOpenedDaemonSuccess()),
    resetOpenedDaemonData: () =>
      dispatch(actionCreators.resetOpenedDaemonData()),
  }

  useNotificationWithEffect(
    actions.resetDaemonsSuccess,
    state.daemons.success,
    'success'
  )
  useNotificationWithEffect(
    actions.resetOpenedDaemonSuccess,
    state.openedDaemon.success,
    'success'
  )

  return {
    ...state,
    ...actions,
  }
}
