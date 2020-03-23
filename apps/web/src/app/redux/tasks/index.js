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
export const useTasks = () => {
  const state = useSelector(state => state.tasks) // select duck from store
  const { openedProject } = useProjects()

  const { tasks } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    setTasks: tasks => dispatch(actionCreators.setTasks(tasks)),
    addTasks: data => dispatch(actionCreators.addTasks({ data, projectId: openedProject.id })),
    fetchTasksByProjectId: data => dispatch(actionCreators.fetchTasksByProjectId({ data, projectId: openedProject.id })),
    deleteTasks: keyId => dispatch(actionCreators.deleteTasks({ keyId, projectId: openedProject.id })),
    resetTasksError: data => dispatch(actionCreators.resetTasksError({ data })),
    resetTasksSuccess: data => dispatch(actionCreators.resetTasksSuccess({ data })),
  }

  useNotificationWithEffect(() => actions.resetTasksError(), tasks.error)
  useNotificationWithEffect(() => actions.resetTasksSuccess(), tasks.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
