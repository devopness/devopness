import { useParams } from '@tanstack/react-router'
import { RemoveResourceContent } from 'src/components/Resources/Remove/RemoveResourceContent'

interface TeamRemoveProps {
  teamId: number
}

function TeamRemove({ teamId }: TeamRemoveProps) {
  return (
    <RemoveResourceContent
      collection="teams"
      collectionId={teamId}
    />
  )
}

export { TeamRemove }
