import { useSelector, useDispatch } from 'react-redux'
import * as actionCreators from './constants'
import { resetState } from 'src/redux/constants'

import reducer, { initialState, InitialStateRoutes } from './reducer'
import { InitialStateRoot } from '../type'

export {
  reducer,
  initialState,
}

// Setup redux hook
export const useRoutes = () => {
  const state = useSelector<InitialStateRoot, InitialStateRoutes>(state => state.routes)

  const dispatch = useDispatch()
  const actions = {
    setPath: (path: string) => dispatch(actionCreators.setPath(path)),
    resetRoot: () => dispatch(resetState()),
  }

  return {
    ...state,
    ...actions,
  }
}
