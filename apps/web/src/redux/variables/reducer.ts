/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'
import { SdkModels } from '@devopness/sdk-js'

import { CreateActionProps } from '../../app/helpers/redux'
import { GenericData, GenericDataList } from '../type'

export interface InitialStateVariables {
  variables: GenericDataList<SdkModels.Variable>;
  openedVariable: GenericData<SdkModels.Variable>;
}

export const initialState: InitialStateVariables = {
  variables: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
  openedVariable: {
    data: null,
    error: null,
    success: null,
    loading: false,
  }
}

const removeVariableOfTheList = (variables: SdkModels.Variable[], variableId: number) => {
  return variables?.filter(variable => {
    return variable.id !== variableId
  })
}

export default (state: InitialStateVariables = initialState, action: CreateActionProps) => {
  switch (action.type) {
    case actions.FETCH_APPLICATION_VARIABLE:
      return {
        ...state,
        variables: {
          ...state.variables,
          loading: true
        }
      }

    case actions.FETCH_APPLICATION_VARIABLE_DONE:
      return {
        ...state,
        variables: {
          ...state.variables,
          data: action.payload,
          loading: false
        }
      }

    case actions.FETCH_APPLICATION_VARIABLE_ERROR:
      return {
        ...state,
        variables: {
          ...state.variables,
          error: action.payload,
          loading: false
        }
      }

    case actions.GET_VARIABLE:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          loading: true
        }
      }

    case actions.GET_VARIABLE_ERROR:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          error: action.payload,
          loading: false,
        }
      }

    case actions.GET_VARIABLE_DONE:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          data: action.payload,
          loading: false,
        }
      }

    case actions.ADD_VARIABLE_APPLICATION:
      return {
        ...state,
        variables: {
          ...state.variables,
          loading: true
        }
      }

    case actions.ADD_VARIABLE_APPLICATION_DONE:
      return {
        ...state,
        variables: {
          ...state.variables,
          success: 'New application variable added',
          loading: false,
        }
      }

    case actions.ADD_VARIABLE_APPLICATION_ERROR:
      return {
        ...state,
        variables: {
          ...state.variables,
          error: action.payload,
          loading: false
        }
      }

    case actions.UPDATE_APPLICATION_VARIABLE:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          loading: true
        }
      }

    case actions.UPDATE_APPLICATION_VARIABLE_ERROR:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          error: action.payload,
          loading: false,
        }
      }

    case actions.UPDATE_APPLICATION_VARIABLE_DONE:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          success: 'Application variable updated, to apply the changes in your Application you need to make a deploy.',
          loading: false,
        }
      }

    case actions.DELETE_APPLICATION_VARIABLE:
      return {
        ...state,
        variables: {
          ...state.variables,
          loading: true
        }
      }

    case actions.DELETE_APPLICATION_VARIABLE_DONE:
      const variableData = state.variables.data
        ? removeVariableOfTheList(state.variables.data, action.payload?.variableId)
        : null

      return {
        ...state,
        variables: {
          ...state.variables,
          data: variableData,
          success: 'Application variable successfully removed',
          loading: false
        }
      }

    case actions.DELETE_APPLICATION_VARIABLE_ERROR:
      return {
        ...state,
        variables: {
          ...state.variables,
          error: action.payload,
          loading: false
        }
      }

    case actions.RESET_VARIABLE_STATE_ERROR:
      return {
        ...state,
        variables: {
          ...state.variables,
          error: null,
        },
        openedVariable: {
          ...state.openedVariable,
          error: null,
        }
      }

    case actions.RESET_VARIABLE_STATE_SUCCESS:
      return {
        ...state,
        variables: {
          ...state.variables,
          success: null,
        },
        openedVariable: {
          ...state.openedVariable,
          success: null,
        }
      }

    case actions.RESET_VARIABLES_DATA:
      return {
        ...state,
        variables: {
          ...state.variables,
          data: null
        },
        openedVariable: {
          ...state.openedVariable,
        }
      }

    case actions.RESET_OPENED_VARIABLE_DATA:
      return {
        ...state,
        variables: {
          ...state.variables,
        },
        openedVariable: {
          ...state.openedVariable,
          data: null
        }
      }

    default:
      return state
  }
}
