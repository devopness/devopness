import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'app/hooks/notification'

import * as actionCreator from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useProjects = () => {
  const state = useSelector(state => state.projects)
  const { projects } = state

  const dispatch = useDispatch()

  const actions = {
    fetchProjects: data => dispatch(actionCreator.fetchProjects(data)),
    fetchProject: data => dispatch(actionCreator.fetchProject(data)),
    addProject: data => {
      dispatch(actionCreator.addProject(data))
      dispatch(actionCreator.fetchProjects(data))
    },
    updateProject: data => {
      dispatch(actionCreator.updateProject(data))
      dispatch(actionCreator.fetchProjects(data))
    },
    changeCurrentProject: data => dispatch(actionCreator.changeCurrentProject(data)),
    resetProjects: () => dispatch(actionCreator.resetProjects()),
    resetProjectsDone: () => dispatch(actionCreator.resetProjectsDone()),
    resetProjectsError: () => dispatch(actionCreator.resetProjectsError()),
    resetOpenedProject: () => dispatch(actionCreator.resetOpenedProject()),
    resetOpenedProjectDone: () => dispatch(actionCreator.resetOpenedProjectDone()),
    resetOpenedProjectError: () => dispatch(actionCreator.resetOpenedProjectError()),

  }

  const getTypeError = (error) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(() => actions.resetProjectsError(), projects.error, getTypeError(projects.error))

  return {
    ...state,
    ...actions,
  }
}
