import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'app/hooks/notification'

import {
  changeCurrentProject,
  fetchProjectsList,
  fetchApplicationsList,
  upsertProject,
  selectProject,
  upsertApplication,
  setRequestErrors,
  resetCurrentProject,
  resetProjects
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
  const { errorResponse } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    changeCurrentProject: data => dispatch(changeCurrentProject(data)),
    resetCurrentProject: data => dispatch(resetCurrentProject(data)),
    fetchProjectsList: data => dispatch(fetchProjectsList(data)),
    upsertProject: data => {
      dispatch(upsertProject(data))
      dispatch(fetchProjectsList(data))
    },
    fetchApplicationsList: data => dispatch(fetchApplicationsList(data)),
    upsertApplication: data => dispatch(upsertApplication(data)),
    setRequestErrors: data => dispatch(setRequestErrors(data)),
    selectProject: data => dispatch(selectProject(data)),
    resetProjects: () => dispatch(resetProjects()),
  }

  useEffect(() => { // TODO add a listen for all need changes on openenedId
    state.openedProject.id &&
      actions.fetchApplicationsList(state.openedProject.id)
  }, [state.openedProject.id])

  useNotificationWithEffect(() => actions.setRequestErrors(null), errorResponse)

  return {
    ...state,
    ...actions,
  }
}
