import { useSelector, useDispatch } from 'react-redux'

import * as actionCreators from './constants'

import reducer, { initialState, InitialStateConfigFiles } from './reducer'
import epics from './epics'
import { InitialStateRoot } from '../type'
import { useNotificationWithEffect } from 'src/hooks/notification'
import { SdkModels } from '@devopness/sdk-js'

export { epics, reducer, initialState }
interface PaginateProps {
  page?: number
  perPage?: number
}

export const useConfigFiles = () => {
  const state = useSelector<InitialStateRoot, InitialStateConfigFiles>(
    (state) => state.configFiles
  )

  const dispatch = useDispatch()

  const actions = {
    fetchApplicationConfigFiles: (
      applicationId: number,
      pagination?: PaginateProps
    ) => {
      return dispatch(
        actionCreators.fetchApplicationConfigFiles({
          params: {
            applicationId,
            pagination: { ...(pagination || {}) },
          },
        })
      )
    },
    fetchConfigFile: (configFileId: number) =>
      dispatch(
        actionCreators.fetchConfigFile({
          params: { configFileId },
        })
      ),
    deleteConfigFile: (configFileId: number) =>
      dispatch(
        actionCreators.deleteApplicationConfigFile({
          params: { configFileId },
        })
      ),
    addConfigFileToApplication: (
      applicationId: number,
      createConfigFileData: SdkModels.VariableCreate
    ) =>
      dispatch(
        actionCreators.addConfigFileToApplication({
          params: { applicationId, createConfigFileData },
        })
      ),
    updateApplicationConfigFile: (
      configFileId: number,
      configFileData: SdkModels.VariableUpdate
    ) => {
      return dispatch(
        actionCreators.updateApplicationConfigFile({
          params: { configFileId, configFileData },
        })
      )
    },
    resetConfigFileStateSuccess: () =>
      dispatch(actionCreators.resetConfigFileStateSuccess()),
    resetConfigFileStateError: () =>
      dispatch(actionCreators.resetConfigFileStateError()),
    resetConfigFilesData: () => dispatch(actionCreators.resetConfigFilesData()),
    resetOpenedConfigFileData: () =>
      dispatch(actionCreators.resetOpenedConfigFileData()),
    resetOpenedConfigFileSuccess: () =>
      dispatch(actionCreators.resetOpenedConfigFileSuccess()),
    resetOpenedConfigFileError: () =>
      dispatch(actionCreators.resetOpenedConfigFileError()),
  }

  const getTypeError = (error: any) => {
    if (error && error.status === 403) {
      return 'Forbidden'
    }
    return null
  }

  useNotificationWithEffect(
    actions.resetConfigFileStateError,
    state.configFiles.error,
    getTypeError(state.configFiles.error)
  )
  useNotificationWithEffect(
    actions.resetConfigFileStateSuccess,
    state.configFiles.success,
    'success'
  )
  useNotificationWithEffect(
    actions.resetOpenedConfigFileSuccess,
    state.openedConfigFile.success,
    'success'
  )

  return {
    ...state,
    ...actions,
  }
}
