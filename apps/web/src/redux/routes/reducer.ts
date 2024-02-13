import * as actions from './constants'
import type { RouteParams } from 'src/constants/routes'
import type { CreateActionProps } from 'src/helpers/redux'

export interface InitialStateRoutes {
  routes: {
    params: RouteParams | null
  }
}

export const initialState: InitialStateRoutes = {
  routes: {
    params: null,
  },
}

export default (
  state: InitialStateRoutes = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.SET_PATH:
      return {
        routes: {
          ...state.routes,
          params: action.payload,
        },
      }

    default:
      return state
  }
}
