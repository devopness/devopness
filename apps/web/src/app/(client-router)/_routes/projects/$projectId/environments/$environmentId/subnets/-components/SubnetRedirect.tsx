import ViewDetailsLoading from 'src/components/ViewDetails/Loading'
import { useSubnet } from 'src/services/hooks/subnet'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'

interface SubnetRedirectProps {
  projectId: number
  environmentId: number
  subnetId: number
}

/**
 * Redirect component for direct subnet access.
 * When accessing /subnets/:subnetId directly, redirect to the parent network's subnet view:
 * /networks/:networkId/subnets/:subnetId
 */
function SubnetRedirect({
  projectId,
  environmentId,
  subnetId,
}: SubnetRedirectProps) {
  const { data: subnet, isLoading } = useSubnet(int(subnetId))

  if (isLoading || !subnet) {
    return <ViewDetailsLoading />
  }

  if (!subnet.network?.id) {
    return <ViewDetailsLoading />
  }

  return (
    <Redirect
      to={`/projects/${projectId}/environments/${environmentId}/networks/${subnet.network.id}/subnets/${subnetId}`}
      replace
    />
  )
}

export { SubnetRedirect }
