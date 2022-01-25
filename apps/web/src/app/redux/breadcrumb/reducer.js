import * as constants from './constants'

export const initialState = null

export default (state = initialState, action) => {
  switch (action.type) {
    case constants.SET_BREADCRUMB:
      return action.payload
    default:
      return state
  }
}
