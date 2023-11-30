import { useVariable } from '../variables'

// TODO: once https://devopness.atlassian.net/browse/DVN-12346 is done, remove this type dependency from `useVariables`
// and follow types patterns used in other hooks, e.g: `useVariables`, `useNetworks`, etc.
type UseConfigFile = (
  ...args: Parameters<typeof useVariable>
) => ReturnType<typeof useVariable>
const useConfigFile: UseConfigFile = (configFilesFetchParams, options) => {
  const variableMethods = useVariable(configFilesFetchParams, options)

  return { ...variableMethods }
}

export { useConfigFile }
