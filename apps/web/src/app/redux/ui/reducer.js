/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  ui: {
    anchorEditApp: null,
    deleteDialogOpen: false,
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.SET_DELETE_DIALOG:
      return {
        ui: {
          ...state.ui,
          deleteDialogOpen: action.payload,
        },
      }

    default:
      return state
  }
}
