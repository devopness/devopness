import * as constants from './constants'

export const initialState = {
  isLoading: false,
  isError: false,
  isValidating: false,
  meta: null,
}

export default (state = initialState, action) => {
  switch (action.type) {
    case constants.SET_BREADCRUMB:
      return action.payload
    case constants.SET_BREADCRUMB_LOADING:
      return { ...state, isLoading: action.payload }
    case constants.SET_BREADCRUMB_ERROR:
      return { ...state, isError: action.payload }
    case constants.SET_BREADCRUMB_VALIDATING:
      return { ...state, isValidating: action.payload }
    default:
      return state
  }
}
