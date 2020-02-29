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
export const useProcesses = () => {
  const state = useSelector(state => state.processes) // select duck from store
  const { openedProject } = useProjects()

  const { processes } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    addProcesses: data => dispatch(actionCreators.addProcesses({ data, projectId: openedProject.id })),
    fetchProcessesByProjectId: data => dispatch(actionCreators.fetchProcessesByProjectId({ data, projectId: openedProject.id })),
    deleteProcesses: processId => dispatch(actionCreators.deleteProcesses({ processId })),
    resetProcessesError: data => dispatch(actionCreators.resetProcessesError({ data })),
    resetProcessesSuccess: data => dispatch(actionCreators.resetProcessesSuccess({ data })),
  }

  useNotificationWithEffect(() => actions.resetProcessesError(), processes.error)
  useNotificationWithEffect(() => actions.resetProcessesSuccess(), processes.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
