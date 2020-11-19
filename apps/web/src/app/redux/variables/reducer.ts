/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'
import { SdkModels } from '@devopness/sdk-js'
import { CreateActionProps } from '../../helpers/redux'

interface DefaultProps {
  error?: string | object | null;
  success?: string | object | null;
  loading: boolean;
}
export interface Variables extends DefaultProps {
  data: SdkModels.Variable[] | null;
}
export interface OpenedVariable extends DefaultProps {
  data: SdkModels.Variable | null;
}
export interface InitialState {
  variables: Variables;
  openedVariable: OpenedVariable;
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

    case actions.GET_VARIABLE:
      return {
        openedVariable: {
          ...state.openedVariable,
          loading: true
        },
        variables: {
          ...state.variables,
        }
      }

    case actions.GET_VARIABLE_ERROR:
      return {
        variables: {
          ...state.variables,
        },
        openedVariable: {
          ...state.openedVariable,
          loading: false,
          error: action.payload
        }
      }

    case actions.GET_VARIABLE_DONE:
      return {
        openedVariable: {
          ...state.openedVariable,
          loading: false,
          data: action.payload
        },
        variables: {
          ...state.variables,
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

    case actions.UPDATE_APPLICATION_VARIABLE:
      return {
        openedVariable: {
          ...state.openedVariable,
          loading: true
        },
        variables: {
          ...state.variables,
        }
      }

    case actions.UPDATE_APPLICATION_VARIABLE_ERROR:
      return {
        variables: {
          ...state.variables,
        },
        openedVariable: {
          ...state.openedVariable,
          loading: false,
          error: action.payload
        }
      }

    case actions.UPDATE_APPLICATION_VARIABLE_DONE:
      return {
        openedVariable: {
          ...state.openedVariable,
          loading: false,
          success: 'Application variable updated, to apply the changes in your Application you need to make a deploy.',
        },
        variables: {
          ...state.variables,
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
      const variableData = state.variables.data
        ? removeVariableOfTheList(state.variables.data, action.payload?.variableId)
        : null

      return {
        variables: {
          ...state.variables,
          data: variableData,
          success: 'Application variable successfully removed',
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

    case actions.RESET_VARIABLE_STATE_ERROR:
      return {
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
