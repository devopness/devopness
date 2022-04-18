import { createAction } from 'src/helpers/redux'

const duckNamePrefix = 'APPLICATION_CONFIG_FILE'

export const FETCH_APPLICATION_CONFIG_FILES = `${duckNamePrefix}/FETCH_APPLICATION_CONFIG_FILES`
export const FETCH_APPLICATION_CONFIG_FILES_DONE = `${duckNamePrefix}/FETCH_APPLICATION_CONFIG_FILES_DONE`
export const FETCH_APPLICATION_CONFIG_FILES_ERROR = `${duckNamePrefix}/FETCH_APPLICATION_CONFIG_FILES_ERROR`

export const FETCH_CONFIG_FILE = `${duckNamePrefix}/FETCH_CONFIG_FILE`
export const FETCH_CONFIG_FILE_DONE = `${duckNamePrefix}/FETCH_CONFIG_FILE_DONE`
export const FETCH_CONFIG_FILE_ERROR = `${duckNamePrefix}/FETCH_CONFIG_FILE_ERROR`

export const DELETE_APPLICATION_CONFIG_FILE = `${duckNamePrefix}/DELETE_APPLICATION_CONFIG_FILE`
export const DELETE_APPLICATION_CONFIG_FILE_DONE = `${duckNamePrefix}/DELETE_APPLICATION_CONFIG_FILE_DONE`
export const DELETE_APPLICATION_CONFIG_FILE_ERROR = `${duckNamePrefix}/DELETE_APPLICATION_CONFIG_FILE_ERROR`

export const RESET_CONFIG_FILES_ERROR = `${duckNamePrefix}/RESET_CONFIG_FILES_ERROR`
export const RESET_CONFIG_FILES_SUCCESS = `${duckNamePrefix}/RESET_CONFIG_FILES_SUCCESS`
export const RESET_CONFIG_FILES_DATA = `${duckNamePrefix}/RESET_CONFIG_FILES_DATA`

export const RESET_OPENED_CONFIG_FILE_ERROR = `${duckNamePrefix}/RESET_OPENED_CONFIG_FILE_ERROR`
export const RESET_OPENED_CONFIG_FILE_SUCCESS = `${duckNamePrefix}/RESET_OPENED_CONFIG_FILE_SUCCESS`
export const RESET_OPENED_CONFIG_FILE_DATA = `${duckNamePrefix}/RESET_OPENED_CONFIG_FILE_DATA`

export const ADD_CONFIG_FILE_TO_APPLICATION = `${duckNamePrefix}/ADD_CONFIG_FILE_TO_APPLICATION`
export const ADD_CONFIG_FILE_TO_APPLICATION_DONE = `${duckNamePrefix}/ADD_CONFIG_FILE_TO_APPLICATION_DONE`
export const ADD_CONFIG_FILE_TO_APPLICATION_ERROR = `${duckNamePrefix}/ADD_CONFIG_FILE_TO_APPLICATION_ERROR`

export const UPDATE_APPLICATION_CONFIG_FILE = `${duckNamePrefix}/UPDATE_APPLICATION_CONFIG_FILE`
export const UPDATE_APPLICATION_CONFIG_FILE_DONE = `${duckNamePrefix}/UPDATE_APPLICATION_CONFIG_FILE_DONE`
export const UPDATE_APPLICATION_CONFIG_FILE_ERROR = `${duckNamePrefix}/UPDATE_APPLICATION_CONFIG_FILE_ERROR`

export const fetchApplicationConfigFiles = createAction(
  FETCH_APPLICATION_CONFIG_FILES
)
export const fetchApplicationConfigFilesDone = createAction(
  FETCH_APPLICATION_CONFIG_FILES_DONE
)
export const fetchApplicationConfigFilesError = createAction(
  FETCH_APPLICATION_CONFIG_FILES_ERROR
)

export const fetchConfigFile = createAction(FETCH_CONFIG_FILE)
export const fetchConfigFileDone = createAction(FETCH_CONFIG_FILE_DONE)
export const fetchConfigFileError = createAction(FETCH_CONFIG_FILE_ERROR)

export const deleteApplicationConfigFile = createAction(
  DELETE_APPLICATION_CONFIG_FILE
)
export const deleteApplicationConfigFileDone = createAction(
  DELETE_APPLICATION_CONFIG_FILE_DONE
)
export const deleteApplicationConfigFileError = createAction(
  DELETE_APPLICATION_CONFIG_FILE_ERROR
)

export const addConfigFileToApplication = createAction(
  ADD_CONFIG_FILE_TO_APPLICATION
)
export const addConfigFileToApplicationDone = createAction(
  ADD_CONFIG_FILE_TO_APPLICATION_DONE
)
export const addConfigFileToApplicationError = createAction(
  ADD_CONFIG_FILE_TO_APPLICATION_ERROR
)

export const updateApplicationConfigFile = createAction(
  UPDATE_APPLICATION_CONFIG_FILE
)
export const updateApplicationConfigFileDone = createAction(
  UPDATE_APPLICATION_CONFIG_FILE_DONE
)
export const updateApplicationConfigFileError = createAction(
  UPDATE_APPLICATION_CONFIG_FILE_ERROR
)
export const resetConfigFileStateSuccess = createAction(
  RESET_CONFIG_FILES_SUCCESS
)
export const resetConfigFileStateError = createAction(RESET_CONFIG_FILES_ERROR)
export const resetConfigFilesData = createAction(RESET_CONFIG_FILES_DATA)

export const resetOpenedConfigFileError = createAction(
  RESET_OPENED_CONFIG_FILE_ERROR
)
export const resetOpenedConfigFileSuccess = createAction(
  RESET_OPENED_CONFIG_FILE_SUCCESS
)
export const resetOpenedConfigFileData = createAction(
  RESET_OPENED_CONFIG_FILE_DATA
)
