import { useVariable } from '../variables'

// TODO: once https://devopness.atlassian.net/browse/DVN-12346 is done, remove this type dependency from `useVariables`
// and follow types patterns used in other hooks, e.g: `useVariables`, `useNetworks`, etc.
export { useVariable as useConfigFile }
