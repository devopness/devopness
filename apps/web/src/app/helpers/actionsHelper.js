import { get } from 'lodash'

const ActionsHelper = () => {
  const getActionByResource = (actions, resourceEntity) => {
    const filteredActions = actions.filter(item => item.resource_entity === resourceEntity)
    return get(filteredActions, '[0]', null)
  }
  return {
    getActionByResource,
  }
}

export default ActionsHelper
