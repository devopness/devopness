import PropTypes from 'prop-types'

import { useActions } from 'app/redux/actions'

const useActionsReconciliation = (data, resource) => {
  const { getFilteredActionsByResource } = useActions()
  const resourceActions = getFilteredActionsByResource(resource)

  const mergedData = data &&
    data.map((resourceData) => {
      resourceActions.map(resourceActions => {
            resourceActions?.resource?.id === resourceData.id
              ? resourceData.actions = resourceActions
              : resourceData.actions = resourceData?.status
                ? { status: resourceData.status }
                : { status: 'completed' }
      })
      return resourceData
    }).sort((a, b) => (new Date(b.created_at) - new Date(a.created_at)))

  return mergedData
}

useActionsReconciliation.propTypes = {
  data: PropTypes.object,
  resource: PropTypes.string,
}

export default useActionsReconciliation
