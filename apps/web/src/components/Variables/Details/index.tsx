import { resourceDataToDetails } from '@components/Resources/Details/helpers'
import type { DetailsDataProps } from '@devopness/ui-react'
import { ViewDetailsLoading as Loading, ViewDetails } from '@devopness/ui-react'
import NavigationLink from 'src/components/NavigationLink'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { useVariable } from 'src/services/hooks/variables'

interface VariableDetailsProps {
  variableId: number
  resourceId: number
  resourceType: ResourceTypePlural
}

function VariableDetails({
  variableId,
  resourceId,
  resourceType,
}: VariableDetailsProps) {
  const { data: variable, isLoading } = useVariable({
    variableId,
    resourceId,
    resourceType,
  })

  if (isLoading || !variable) return <Loading />

  const detailsToComponent: DetailsDataProps[] = [
    {
      label: 'Variable',
      items: [
        resourceDataToDetails.name(variable),
        resourceDataToDetails.value(variable),
        resourceDataToDetails.target_human_readable(variable),
        resourceDataToDetails.variable_hidden(variable),
        resourceDataToDetails.description(variable),
      ],
    },
    {
      label: '',
      items: [
        resourceDataToDetails.created_at(variable),
        resourceDataToDetails.updated_at(variable),
        resourceDataToDetails.created_by_user(variable),
      ],
    },
  ]

  return (
    <ViewDetails
      navigationComponent={NavigationLink}
      data={detailsToComponent}
    />
  )
}

export { VariableDetails }
