import type { SdkModels } from '@devopness/sdk-js'

import { useVariables } from '../variables'

type ConfigFilesData = {
  actions?: any
} & SdkModels.VariableRelation

// TODO: once https://devopness.atlassian.net/browse/DVN-12346 is done, remove this type dependency from `useVariables`
// and follow types patterns used in other hooks, e.g: `useVariables`, `useNetworks`, etc.
type UseConfigFiles = (
  ...args: Parameters<typeof useVariables>
) => ReturnType<typeof useVariables>
const useConfigFiles: UseConfigFiles = (
  configFilesFetchParams,
  shouldFetch = true,
  options
) => {
  const variablesMethods = useVariables(
    configFilesFetchParams,
    shouldFetch,
    options
  )

  return { ...variablesMethods }
}

export { useConfigFiles }
export type { ConfigFilesData, UseConfigFiles }
