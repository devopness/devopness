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
export const useDaemons = () => {
  // select duck from store
  const state = useSelector(state => state.daemons)
  const { projectId } = useParams()
  const { daemons } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setDaemons: daemons => dispatch(actionCreators.setDaemons(daemons)),
    addDaemons: data => dispatch(actionCreators.addDaemons({ data, projectId: projectId })),
    fetchDaemonsByProjectId: data => dispatch(actionCreators.fetchDaemonsByProjectId(projectId)),
    deleteDaemons: daemonsId => dispatch(actionCreators.deleteDaemons(daemonsId)),
    resetDaemonsError: data => dispatch(actionCreators.resetDaemonsError({ data })),
    resetDaemonsSuccess: data => dispatch(actionCreators.resetDaemonsSuccess({ data })),
  }

  useNotificationWithEffect(() => actions.resetDaemonsSuccess(), daemons.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
