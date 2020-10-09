import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'app/hooks/notification'

import {
  changeCurrentProject,
  fetchProjectsList,
  fetchProject,
  setProjectError,
  setProjectListErrors,
  addProject,
  updateProject,
  setRequestSuccess,
  resetCurrentProject,
  resetProjects,
  resetProjectsError
} from './constants'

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
  const state = useSelector(state => state.projects) // select duck from store
  const { errors: { fetchProjectsList: fetchProjectsListerrors } } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    changeCurrentProject: data => dispatch(changeCurrentProject(data)),
    resetCurrentProject: data => dispatch(resetCurrentProject(data)),
    fetchProjectsList: data => dispatch(fetchProjectsList(data)),
    addProject: data => {
      dispatch(addProject(data))
      dispatch(fetchProjectsList(data))
    },
    updateProject: data => {
      dispatch(updateProject(data))
      dispatch(fetchProjectsList(data))
    },
    fetchProject: data => dispatch(fetchProject(data)),
    setRequestSuccess: data => dispatch(setRequestSuccess(data)),
    setProjectError: data => dispatch(setProjectError(data)),
    setProjectListErrors: data => dispatch(setProjectListErrors(data)),
    resetProjects: () => dispatch(resetProjects()),
    resetProjectsError: () => dispatch(resetProjectsError())
  }

  useNotificationWithEffect(() => actions.setProjectListErrors(null), fetchProjectsListerrors)

  return {
    ...state,
    ...actions,
  }
}
