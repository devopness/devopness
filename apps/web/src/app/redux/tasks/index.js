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
export const useTasks = () => {
  const state = useSelector(state => state.tasks) // select duck from store
  const { projectId } = useParams()
  const { tasks } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setTasks: tasks => dispatch(actionCreators.setTasks(tasks)),
    addTasks: data => dispatch(actionCreators.addTasks({ data, projectId: projectId })),
    fetchTasksByProjectId: data => dispatch(actionCreators.fetchTasksByProjectId({ data, projectId: projectId })),
    deleteTasks: keyId => dispatch(actionCreators.deleteTasks({ keyId, projectId: projectId })),
    resetTasksError: data => dispatch(actionCreators.resetTasksError({ data })),
    resetTasksSuccess: data => dispatch(actionCreators.resetTasksSuccess({ data })),
  }

  useNotificationWithEffect(() => actions.resetTasksSuccess(), tasks.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
