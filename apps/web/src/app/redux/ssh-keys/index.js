import { useSelector, useDispatch } from 'app/redux/ssh-keys/react-redux'
import { useProjects } from 'app/redux/projects'
import {
  fetchProfile,
  setOnboardingFinished,
  checkOnboardingFinished,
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
export const useProfile = () => {
  const state = useSelector(state => state.profile) // select duck from store
  const { openedProject } = useProjects()

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchProfile: data => dispatch(fetchProfile({ data, projectId: openedProject.id })),
    setOnboardingFinished: data => dispatch(setOnboardingFinished(data)),
    checkOnboardingFinished: data => dispatch(checkOnboardingFinished(data)),
  }

  return {
    ...state,
    ...actions,
  }
}
