import { useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'src/hooks/notification'

import * as actionCreator from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

export { epics, reducer, initialState }

// Setup redux hook
export const useProjects = () => {
  const state = useSelector((state) => state.projects)
  const { openedProject } = state

  const dispatch = useDispatch()

  function getActions() {
    return {
      fetchProjects: () => dispatch(actionCreator.fetchProjects()),
      fetchProject: (projectId) => {
        return dispatch(actionCreator.fetchProject({ projectId }))
      },
      addProject: (data) => {
        dispatch(actionCreator.addProject(data))
      },
      changeCurrentProject: (data) => {
        return dispatch(actionCreator.changeCurrentProject(data))
      },
      resetProjects: () => dispatch(actionCreator.resetProjects()),
      resetProjectsDone: () => dispatch(actionCreator.resetProjectsDone()),
      resetProjectsError: () => dispatch(actionCreator.resetProjectsError()),
      resetOpenedProject: () => dispatch(actionCreator.resetOpenedProject()),
      resetOpenedProjectDone: () => {
        return dispatch(actionCreator.resetOpenedProjectDone())
      },
      resetOpenedProjectError: () => {
        return dispatch(actionCreator.resetOpenedProjectError())
      },
    }
  }

  const actions = useRef(getActions())

  useEffect(() => {
    actions.current = getActions()
  }, [])

  useNotificationWithEffect(
    actions.current.resetProjectsDone,
    openedProject.success,
    'success'
  )

  return {
    ...state,
    ...actions.current,
  }
}
