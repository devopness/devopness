import { ServerRemoveWithDiskOptions } from './ServerRemoveWithDiskOptions'

interface ServerRemoveFormProps {
  projectId: string | number
  environmentId: string | number
  serverId: string | number
}

function ServerRemoveForm({
  projectId,
  environmentId,
  serverId,
}: ServerRemoveFormProps) {
  return (
    <ServerRemoveWithDiskOptions
      projectId={projectId}
      environmentId={environmentId}
      serverId={serverId}
    />
  )
}

export { ServerRemoveForm }
export type { ServerRemoveFormProps }
