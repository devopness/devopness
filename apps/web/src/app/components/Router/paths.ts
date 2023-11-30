import path from 'path'

const baseResourceTypePath = path.join(':resourceType', ':resourceId')
const baseResourceTypeVariablesPath = path.join(
  baseResourceTypePath,
  'variables'
)
const baseResourceTypeConfigFilesPath = path.join(baseResourceTypePath, 'files')

export {
  baseResourceTypePath,
  baseResourceTypeVariablesPath,
  baseResourceTypeConfigFilesPath,
}
