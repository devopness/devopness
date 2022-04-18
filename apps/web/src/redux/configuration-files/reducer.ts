/**
 * NOTE: this file is the reducer, function which effectively changes
 * redux state.
 */
import * as actions from './constants'
import { SdkModels } from '@devopness/sdk-js'

import { CreateActionProps } from '../../helpers/redux'
import { GenericData, GenericDataList } from '../type'

export interface InitialStateConfigFiles {
  configFiles: GenericDataList<SdkModels.Variable>
  openedConfigFile: GenericData<SdkModels.Variable>
}

export const initialState: InitialStateConfigFiles = {
  configFiles: {
    data: null,
    pageCount: null,
    error: null,
    success: null,
    loading: false,
  },
  openedConfigFile: {
    data: null,
    error: null,
    success: null,
    loading: false,
  },
}

const handleRemoveConfigFileById = (
  configFileId: number,
  configFiles: GenericDataList<SdkModels.Variable>
) => {
  let newListConfigFiles: SdkModels.Variable[] = []

  if (configFiles.data) {
    newListConfigFiles = configFiles.data.filter((configFile) => {
      return configFile.id !== configFileId
    })
  }

  return newListConfigFiles
}

export default (
  state: InitialStateConfigFiles = initialState,
  action: CreateActionProps
) => {
  switch (action.type) {
    case actions.FETCH_APPLICATION_CONFIG_FILES:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          loading: true,
        },
      }

    case actions.FETCH_APPLICATION_CONFIG_FILES_DONE:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          pageCount: action.payload.pageCount,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.FETCH_APPLICATION_CONFIG_FILES_ERROR:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_CONFIG_FILE:
      return {
        ...state,
        openedConfigFile: {
          ...state.openedConfigFile,
          loading: true,
        },
      }

    case actions.FETCH_CONFIG_FILE_ERROR:
      return {
        ...state,
        openedConfigFile: {
          ...state.openedConfigFile,
          error: action.payload,
          loading: false,
        },
      }

    case actions.FETCH_CONFIG_FILE_DONE:
      return {
        ...state,
        openedConfigFile: {
          ...state.openedConfigFile,
          data: action.payload.data,
          loading: false,
        },
      }

    case actions.DELETE_APPLICATION_CONFIG_FILE:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          loading: true,
        },
      }

    case actions.DELETE_APPLICATION_CONFIG_FILE_DONE:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          loading: false,
          data: handleRemoveConfigFileById(
            action.payload.data.configFileId,
            state.configFiles
          ),
          success:
            'File removed. A new deployment is required for your changes to take effect.',
        },
      }

    case actions.DELETE_APPLICATION_CONFIG_FILE_ERROR:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          loading: false,
          error: action.payload,
        },
      }

    case actions.ADD_CONFIG_FILE_TO_APPLICATION:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
        },
      }

    case actions.UPDATE_APPLICATION_CONFIG_FILE:
      return {
        ...state,
        openedConfigFile: {
          ...state.openedConfigFile,
          loading: true,
        },
      }

    case actions.ADD_CONFIG_FILE_TO_APPLICATION_DONE:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          loading: false,
          success:
            'File added. A new deployment is required for your changes to take effect.',
        },
      }

    case actions.ADD_CONFIG_FILE_TO_APPLICATION_ERROR:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          loading: false,
          error: action.payload,
        },
      }

    case actions.UPDATE_APPLICATION_CONFIG_FILE_ERROR:
      return {
        ...state,
        openedConfigFile: {
          ...state.openedConfigFile,
          error: action.payload,
          loading: false,
        },
      }

    case actions.UPDATE_APPLICATION_CONFIG_FILE_DONE:
      return {
        ...state,
        openedConfigFile: {
          ...state.openedConfigFile,
          success:
            'File edited. A new deployment is required for your changes to take effect.',
          loading: false,
        },
      }

    case actions.RESET_CONFIG_FILES_ERROR:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          error: null,
        },
      }

    case actions.RESET_CONFIG_FILES_SUCCESS:
      return {
        ...state,
        configFiles: {
          ...state.configFiles,
          success: null,
        },
      }

    case actions.RESET_CONFIG_FILES_DATA:
      return {
        ...state,
        configFiles: initialState.configFiles,
      }

    case actions.RESET_OPENED_CONFIG_FILE_ERROR:
      return {
        ...state,
        openedConfigFile: {
          ...state.openedConfigFile,
          error: null,
        },
      }

    case actions.RESET_OPENED_CONFIG_FILE_SUCCESS:
      return {
        ...state,
        openedConfigFile: {
          ...state.openedConfigFile,
          success: null,
        },
      }

    case actions.RESET_OPENED_CONFIG_FILE_DATA:
      return {
        ...state,
        openedConfigFile: initialState.openedConfigFile,
      }

    default:
      return state
  }
}
