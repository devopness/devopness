import { useSelector, useDispatch } from 'react-redux'
import { useProviders } from 'app/redux/providers'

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
export const useRepositories = () => {
  const state = useSelector(state => state.repositories) // select duck from store
  const { openedProvider } = useProviders()
  const { repositories } = state

  const dispatch = useDispatch()
  const actions = { // set actions with dispatch
    fetchRepository: data => dispatch(actionCreators.fetchRepository(data)),
    fetchRepositories: data => dispatch(actionCreators.fetchRepositories(openedProvider.provider)),
    selectRepository: data => dispatch(actionCreators.selectRepository(data)),
    resetOpenedRepository: data => dispatch(actionCreators.resetOpenedRepository(data)),
  }

  useNotificationWithEffect(() => actions.resetRepositoriesError(), repositories.error)
  useNotificationWithEffect(() => actions.resetRepositoriesSuccess(), repositories.success, 'success')

  return {
    ...state,
    ...actions,
  }
}
