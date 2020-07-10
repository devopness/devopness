/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'

export const initialState = {
  ui: {
    appDeployDialog: false,
    anchorEditApp: null,
    deleteDialogOpen: false
  },
}

export default (state = initialState, action) => {
  switch (action.type) {
    case actions.SET_APP_DEPLOY_DIALOG:
      return {
        ui: {
          ...state.ui,
          appDeployDialog: action.payload
        }
      }
    case actions.SET_ANCHOR_EDIT_APP:
      return {
        ui: {
          ...state.ui,
          anchorEditApp: action.payload
        }
      }
    case actions.SET_DELETE_DIALOG:
      return {
        ui: {
          ...state.ui,
          deleteDialogOpen: action.payload
        }
      }

    default:
      return state
  }
}
