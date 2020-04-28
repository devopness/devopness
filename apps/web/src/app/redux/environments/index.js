import { useSelector, useDispatch } from 'react-redux'
import { useProjects } from 'app/redux/projects'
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
export const useEnvironments = () => {
  const state = useSelector(state => state.environments);
  const { openedProject } = useProjects()

  const { environments } = state

  const dispatch = useDispatch();
  const actions = {
    setEnvironments: environments => dispatch(actionCreators.setEnvironments(environments)),
    deleteEnvironment: environmentId => dispatch(actionCreators.deleteEnvironment(environmentId)),
  }

  return {
    ...state,
    ...actions,
  }
}
