/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'
import { SdkModels } from '@devopness/sdk-js'

import { CreateActionProps } from '../../helpers/redux'
import { GenericData, GenericDataList } from '../type'

export interface InitialStateVariables {
  variables: GenericDataList<SdkModels.Variable>
  openedVariable: GenericData<SdkModels.Variable>
}

export const initialState: InitialStateVariables = {
  variables: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
  openedVariable: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

const handleRemoveVariableById = (
  variableId: number,
  variables: GenericDataList<SdkModels.Variable>
) => {
  let newListVariables: SdkModels.Variable[] = []

  if (variables.data) {
    newListVariables = variables.data.filter((variable) => {
      return variable.id !== variableId
    })
  }

  return newListVariables
}

export default (
  state: InitialStateVariables = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.FETCH_APPLICATION_VARIABLE:
      return {
        ...state,
        variables: {
          ...state.variables,
          loading: true,
        },
      }

    case actions.FETCH_APPLICATION_VARIABLE_DONE:
      return {
        ...state,
        variables: {
          ...state.variables,
          pageCount: action.payload.pageCount,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATION_VARIABLE_ERROR:
      return {
        ...state,
        variables: {
          ...state.variables,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_VARIABLE:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          loading: true,
        },
      }

    case actions.FETCH_VARIABLE_ERROR:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_VARIABLE_DONE:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.ADD_VARIABLE_APPLICATION:
      return {
        ...state,
        variables: {
          ...state.variables,
          loading: true,
        },
      }

    case actions.ADD_VARIABLE_APPLICATION_DONE:
      return {
        ...state,
        variables: {
          ...state.variables,
          success: 'New application variable added',
          loading: false,
        },
      }

    case actions.ADD_VARIABLE_APPLICATION_ERROR:
      return {
        ...state,
        variables: {
          ...state.variables,
          error: action.payload,
          loading: false,
        },
      }

    case actions.UPDATE_APPLICATION_VARIABLE:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          loading: true,
        },
      }

    case actions.UPDATE_APPLICATION_VARIABLE_ERROR:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          error: action.payload,
          loading: false,
        },
      }

    case actions.UPDATE_APPLICATION_VARIABLE_DONE:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          success:
            'Application variable updated, to apply the changes in your Application you need to make a deploy.',
          loading: false,
        },
      }

    case actions.DELETE_APPLICATION_VARIABLE:
      return {
        ...state,
        variables: {
          ...state.variables,
          loading: true,
        },
      }

    case actions.DELETE_APPLICATION_VARIABLE_DONE:
      return {
        ...state,
        variables: {
          ...state.variables,
          loading: false,
          data: handleRemoveVariableById(
            action.payload.data.variableId,
            state.variables
          ),
          success: 'Application variable successfully deleted',
        },
      }

    case actions.DELETE_APPLICATION_VARIABLE_ERROR:
      return {
        ...state,
        variables: {
          ...state.variables,
          loading: false,
          error: action.payload,
        },
      }

    case actions.RESET_VARIABLES_ERROR:
      return {
        ...state,
        variables: {
          ...state.variables,
          error: null,
        },
      }

    case actions.RESET_VARIABLES_SUCCESS:
      return {
        ...state,
        variables: {
          ...state.variables,
          success: null,
        },
      }

    case actions.RESET_VARIABLES_DATA:
      return {
        ...state,
        variables: initialState.variables,
      }

    case actions.RESET_OPENED_VARIABLE_ERROR:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          error: null,
        },
      }

    case actions.RESET_OPENED_VARIABLE_SUCCESS:
      return {
        ...state,
        openedVariable: {
          ...state.openedVariable,
          success: null,
        },
      }

    case actions.RESET_OPENED_VARIABLE_DATA:
      return {
        ...state,
        openedVariable: initialState.openedVariable,
      }

    default:
      return state
  }
}
