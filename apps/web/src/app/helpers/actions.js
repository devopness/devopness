import { get } from 'lodash'

const ActionsHelper = () => {
  const getActionByResource = (actions, resourceEntity) => {
    const filteredActions = actions.filter(item => item.resource_entity === resourceEntity)
    return get(filteredActions, '[0]', null)
  }

  const actionFollower = (action, resource, checkActionState, successCalback) => {
    const followupAction = getActionByResource(action, resource)
    if (checkActionState(followupAction)) {
      successCalback()
    }
  }

  return {
    getActionByResource,
    actionFollower,
  }
}

export default ActionsHelper
