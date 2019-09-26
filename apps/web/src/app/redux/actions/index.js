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
export const useActions = () => {
  const state = useSelector(state => state.actions) // select duck from store
  const { openedProject } = useProjects()
  const { actions } = state

  const dispatch = useDispatch()
  const _actions = { // set actions with dispatch
    fetchActions: data => dispatch(actionCreators.fetchActions({ data, projectId: openedProject.id })),
    resetactionsError: data => dispatch(actionCreators.resetactionsError({ data })),
  }

  useNotificationWithEffect(() => _actions.resetactionsError(), actions.error)

  return {
    ...state,
    ...actions,
  }
}
