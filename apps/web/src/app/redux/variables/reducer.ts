/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../helpers/redux'

export interface InitialState {
  variables: {
    data: SdkModels.ApplicationVariable[] | undefined | null;
    error?: string | object | undefined | null;
    success?: string | object | undefined | null;
    loading: boolean;
  },
  openedVariable: {
    data: SdkModels.ApplicationVariable | null
  }
}

export const initialState: InitialState = {
  variables: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  openedVariable: {
    data: null,
  }
}

export default (state = initialState, action: CreateActionProps): InitialState => {
  switch (action.type) {
    case actions.FETCH_APPLICATION_VARIABLE:
    case actions.ADD_VARIABLE_APPLICATION:
    case actions.DELETE_APPLICATION_VARIABLE:
      return {
        ...state,
        variables: {
          ...state.variables,
          loading: true
        },
        openedVariable: {
          ...state.openedVariable
        }
      }
    case actions.ADD_VARIABLE_APPLICATION_DONE:
      return {
        variables: {
          ...state.variables,
          loading: false,
          success: 'New application variable added',
        },
        openedVariable: {
          ...state.openedVariable
        }
      }
    case actions.FETCH_APPLICATION_VARIABLE:
      return {
        variables: {
          ...state.variables,
          loading: true
        },
        openedVariable: {
          ...state.openedVariable
        }
      }
    case actions.FETCH_APPLICATION_VARIABLE_DONE:
      return {
        variables: {
          ...state.variables,
          data: action.payload,
          loading: false
        },
        openedVariable: {
          ...state.openedVariable
        }
      }
    case actions.FETCH_APPLICATION_VARIABLE_DONE:
      return {
        variables: {
          ...state.variables,
          data: action.payload,
          loading: false
        },
        openedVariable: {
          ...state.openedVariable
        }
      }
    case actions.DELETE_APPLICATION_VARIABLE_DONE:
      return {
        variables: {
          ...state.variables,
          data: state.variables.data?.filter(variable => (variable.id !== action.payload.variableId)),
          success: 'application variable successfully removed',
          loading: false
        },
        openedVariable: {
          ...state.openedVariable
        }
      }
    case actions.FETCH_APPLICATION_VARIABLE_ERROR:
    case actions.ADD_VARIABLE_APPLICATION_ERROR:
    case actions.DELETE_APPLICATION_VARIABLE_ERROR:
      return {
        ...state,
        variables: {
          ...state.variables,
          error: action.payload,
          loading: false
        },
        openedVariable: {
          ...state.openedVariable
        }
      }
    case actions.RESET_APPLICATION_VARIABLE_ERROR:
      return {
        variables: {
          ...state.variables,
          error: null,
        },
        openedVariable: {
          ...state.openedVariable
        }
      }
    case actions.RESET_APPLICATION_VARIABLE_SUCCESS:
      return {
        variables: {
          ...state.variables,
          success: null,
        },
        openedVariable: {
          ...state.openedVariable
        }
      }
    default:
      return state
  }
}
