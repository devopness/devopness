import { createAction, CreateActionProps } from '../../../helpers/redux'

const duckNamePrefix = 'STATIC'

// Redux Types
export const FETCH_APPLICATION_OPTIONS = `${duckNamePrefix}/FETCH_APPLICATION_OPTIONS`
export const FETCH_APPLICATION_OPTIONS_SUCCESS = `${duckNamePrefix}/FETCH_APPLICATION_OPTIONS_SUCCESS`
export const FETCH_APPLICATION_OPTIONS_ERROR = `${duckNamePrefix}/FETCH_LANGUAGE_RUNTIMES_APP_OPTIONS_ERROR`

export const FETCH_CRONJOB_OPTIONS = `${duckNamePrefix}/FETCH_CRONJOB_OPTIONS`
export const FETCH_CRONJOB_OPTIONS_SUCCESS = `${duckNamePrefix}/FETCH_CRONJOB_OPTIONS_SUCCESS`
export const FETCH_CRONJOB_OPTIONS_ERROR = `${duckNamePrefix}/FETCH_CRONJOB_OPTIONS_ERROR`

export const FETCH_ENVIRONMENT_OPTIONS = `${duckNamePrefix}/FETCH_ENVIRONMENT_OPTIONS`
export const FETCH_ENVIRONMENT_OPTIONS_SUCCESS = `${duckNamePrefix}/FETCH_ENVIRONMENT_OPTIONS_SUCCESS`
export const FETCH_ENVIRONMENT_OPTIONS_ERROR = `${duckNamePrefix}/FETCH_ENVIRONMENT_OPTIONS_ERROR`

export const FETCH_SERVICE_OPTIONS = `${duckNamePrefix}/FETCH_SERVICE_OPTIONS`
export const FETCH_SERVICE_OPTIONS_SUCCESS = `${duckNamePrefix}/FETCH_SERVICE_OPTIONS_SUCCESS`
export const FETCH_SERVICE_OPTIONS_ERROR = `${duckNamePrefix}/FETCH_SERVICE_OPTIONS_ERROR`

export const FETCH_SERVER_OPTIONS = `${duckNamePrefix}/FETCH_SERVER_OPTIONS`
export const FETCH_SERVER_OPTIONS_SUCCESS = `${duckNamePrefix}/FETCH_SERVER_OPTIONS_SUCCESS`
export const FETCH_SERVER_OPTIONS_ERROR = `${duckNamePrefix}/FETCH_SERVER_OPTIONS_ERROR`

export const FETCH_CLOUD_PROVIDERS = `${duckNamePrefix}/FETCH_CLOUD_PROVIDERS`
export const FETCH_CLOUD_PROVIDERS_SUCCESS = `${duckNamePrefix}/FETCH_CLOUD_PROVIDERS_SUCCESS`
export const FETCH_CLOUD_PROVIDERS_ERROR = `${duckNamePrefix}/FETCH_CLOUD_PROVIDERS_ERROR`

export const FETCH_CLOUD_PROVIDERS_SERVICE = `${duckNamePrefix}/FETCH_CLOUD_PROVIDERS_SERVICE`
export const FETCH_CLOUD_PROVIDERS_SERVICE_SUCCESS = `${duckNamePrefix}/FETCH_CLOUD_PROVIDERS_SERVICE_SUCCESS`
export const FETCH_CLOUD_PROVIDERS_SERVICE_ERROR = `${duckNamePrefix}/FETCH_CLOUD_PROVIDERS_SERVICE_ERROR`

export const FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS = `${duckNamePrefix}/FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS`
export const FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS_SUCCESS = `${duckNamePrefix}/FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS_SUCCESS`
export const FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS_ERROR = `${duckNamePrefix}/FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS_ERROR`

export const FETCH_PERMISSIONS = `${duckNamePrefix}/FETCH_PERMISSIONS`
export const FETCH_PERMISSIONS_SUCCESS = `${duckNamePrefix}/FETCH_PERMISSIONS_SUCCESS`
export const FETCH_PERMISSIONS_ERROR = `${duckNamePrefix}/FETCH_PERMISSIONS_ERROR`

export const RESET_OPTIONS = `${duckNamePrefix}/RESET_OPTIONS`

export const fetchApplicationOptions = createAction(FETCH_APPLICATION_OPTIONS)
export const fetchApplicationOptionsSuccess = createAction(
  FETCH_APPLICATION_OPTIONS_SUCCESS
)
export const fetchApplicationOptionsError = createAction(
  FETCH_APPLICATION_OPTIONS_ERROR
)

export const fetchCronJobOptions = createAction(FETCH_CRONJOB_OPTIONS)
export const fetchCronJobOptionsSuccess = createAction(
  FETCH_CRONJOB_OPTIONS_SUCCESS
)
export const fetchCronJobOptionsError = createAction(
  FETCH_CRONJOB_OPTIONS_ERROR
)

export const fetchEnvironmentOptions = createAction(FETCH_ENVIRONMENT_OPTIONS)
export const fetchEnvironmentOptionsSuccess = createAction(
  FETCH_ENVIRONMENT_OPTIONS_SUCCESS
)
export const fetchEnvironmentOptionsError = createAction(
  FETCH_ENVIRONMENT_OPTIONS_ERROR
)

export const fetchServiceOptions = createAction(FETCH_SERVICE_OPTIONS)
export const fetchServiceOptionsSuccess = createAction(
  FETCH_SERVICE_OPTIONS_SUCCESS
)
export const fetchServiceOptionsError = createAction(
  FETCH_SERVICE_OPTIONS_ERROR
)

export const fetchCloudProviders = createAction(FETCH_CLOUD_PROVIDERS)
export const fetchCloudProvidersSuccess = createAction(
  FETCH_CLOUD_PROVIDERS_SUCCESS
)
export const fetchCloudProvidersError = createAction(
  FETCH_CLOUD_PROVIDERS_ERROR
)

export const fetchCloudProviderService = createAction(
  FETCH_CLOUD_PROVIDERS_SERVICE
)
export const fetchCloudProviderServiceSuccess = createAction(
  FETCH_CLOUD_PROVIDERS_SERVICE_SUCCESS
)
export const fetchCloudProviderServiceError = createAction(
  FETCH_CLOUD_PROVIDERS_SERVICE_ERROR
)

export const fetchCloudProviderServiceRegions = createAction(
  FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS
)
export const fetchCloudProviderServiceRegionsSuccess = createAction(
  FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS_SUCCESS
)
export const fetchCloudProviderServiceRegionsError = createAction(
  FETCH_CLOUD_PROVIDERS_SERVICE_REGIONS_ERROR
)

export const fetchPermissions = createAction(FETCH_PERMISSIONS)
export const fetchPermissionsSuccess = createAction(FETCH_PERMISSIONS_SUCCESS)
export const fetchPermissionsError = createAction(FETCH_PERMISSIONS_ERROR)

export const resetOptions = createAction(RESET_OPTIONS)

export type Actions = CreateActionProps
