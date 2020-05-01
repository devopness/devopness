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
export const useProcesses = () => {
  const state = useSelector(state => state.processes) // select duck from store
  const { projectId } = useParams()
  const { processes } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setProcesses: processes => dispatch(actionCreators.setProcesses(processes)),
    addProcess: data => dispatch(actionCreators.addProcess({ data, projectId: projectId })),
    fetchProcessesByProjectId: data => dispatch(actionCreators.fetchProcessesByProjectId(projectId)),
    deleteProcess: processId => dispatch(actionCreators.deleteProcess(processId)),
    resetProcessesError: data => dispatch(actionCreators.resetProcessesError({ data })),
    resetProcessesSuccess: data => dispatch(actionCreators.resetProcessesSuccess({ data })),
  }

  useNotificationWithEffect(() => actions.resetProcessesSuccess(), processes.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
