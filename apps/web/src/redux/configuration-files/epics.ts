import { ofType, combineEpics, ActionsObservable } from 'redux-observable'
import { mergeMap } from 'rxjs/operators'
import { CreateActionProps } from '../../helpers/redux'

import { variables } from '../../services/devopness'

import {
  // Actions
  fetchApplicationConfigFilesDone,
  fetchApplicationConfigFilesError,
  deleteApplicationConfigFileDone,
  deleteApplicationConfigFileError,
  fetchConfigFileDone,
  fetchConfigFileError,

  // Types
  FETCH_APPLICATION_CONFIG_FILES,
  FETCH_CONFIG_FILE,
  DELETE_APPLICATION_CONFIG_FILE,
} from './constants'

export const fetchApplicationConfigFiles = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_APPLICATION_CONFIG_FILES),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.applicationId) {
        return variables.listApplicationVariables(
          action.payload.params.applicationId,
          action.payload.params.pagination,
          fetchApplicationConfigFilesDone,
          fetchApplicationConfigFilesError
        )
      }
    })
  )

export const fetchConfigFile = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(FETCH_CONFIG_FILE),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.configFileId) {
        return variables.getVariable(
          action.payload.params.configFileId,
          fetchConfigFileDone,
          fetchConfigFileError
        )
      }
    })
  )

export const deleteConfigFile = (
  action$: ActionsObservable<CreateActionProps>
) =>
  action$.pipe(
    ofType(DELETE_APPLICATION_CONFIG_FILE),
    mergeMap<CreateActionProps, any>((action) => {
      if (action.payload.params.configFileId) {
        return variables.deleteVariable(
          action.payload.params.configFileId,
          () =>
            deleteApplicationConfigFileDone({
              data: { configFileId: action.payload.params.configFileId },
            }),
          deleteApplicationConfigFileError
        )
      }
    })
  )

export default combineEpics(
  fetchApplicationConfigFiles,
  fetchConfigFile,
  deleteConfigFile
)
