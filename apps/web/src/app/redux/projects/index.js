import { useSelector, useDispatch } from 'react-redux'

import { useNotificationWithEffect } from 'app/hooks/notification'

import {
  changeCurrentProject,
  fetchProjectsList,
  fetchProject,
  upsertProject,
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
    fetchProject: data => dispatch(fetchProject(data)),
    setRequestErrors: data => dispatch(setRequestErrors(data)),
    selectProject: data => dispatch(fetchProject(data)), // TODO remove selectProject in favor of fetchProject in ref
    resetProjects: () => dispatch(resetProjects()),
  }

  useNotificationWithEffect(() => actions.setRequestErrors(null), errorResponse)

  return {
    ...state,
    ...actions,
  }
}
