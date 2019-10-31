import { get } from 'lodash'

const ActionsHelper = () => {
  const getActionByResource = (actions, resourceEntity) => {
    const filteredActions = actions.filter(item => item.resource_entity === resourceEntity)
    return get(filteredActions, '[0]', null)
  }

  const getPendingActionByResource = (actions, resourceEntity) => {
    const filteredActions = actions.filter(item => item.resource_entity === resourceEntity)
    return filteredActions.filter(item => item.status !== 'conmpleted')
  }

  const actionFollower = (action, resource, checkActionState, successCalback) => {
    const followupAction = getActionByResource(action, resource)
    if (checkActionState(followupAction)) {
      successCalback()
    }
  }

  return {
    actionFollower,
    getActionByResource,
    getPendingActionByResource,
  }
}

export default ActionsHelper
