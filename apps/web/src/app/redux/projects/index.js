import { useSelector, useDispatch } from 'react-redux'
import { connectDuck } from 'app/helpers/redux'

import {
  changeCurrentProject,
  fetchProjectsList,
  upsertProject,
  setRequestErrors,
  resetProjects
} from './constants'

// Make easy to import all important ducks information
import reducer, { initialState } from './reducer'
import epics from './epics'

const mapDispatchToProps = (dispatch, props) => ({
  changeCurrentProject: data => dispatch(changeCurrentProject(data)),
  fetchProjectsList: data => dispatch(fetchProjectsList(data)),
  upsertProject: data => dispatch(upsertProject(data)),
  setRequestErrors: data => dispatch(setRequestErrors(data)),
  resetProjects: () => dispatch(resetProjects()),
})

export default connectDuck('projects', mapDispatchToProps)
export {
  epics,
  reducer,
  initialState,
}

// Setup redux hook
export const useProjects = () => {
  const state = useSelector(state => state.projects) // select duck from store

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    changeCurrentProject: data => dispatch(changeCurrentProject(data)),
    fetchProjectsList: data => dispatch(fetchProjectsList(data)),
    upsertProject: data => dispatch(upsertProject(data)),
    setRequestErrors: data => dispatch(setRequestErrors(data)),
    resetProjects: () => dispatch(resetProjects()),
  }

  return {
    ...state,
    ...actions,
  }
}
