import { useParams } from '@tanstack/react-router'
import { RemoveResourceContent } from 'src/components/Resources/Remove/RemoveResourceContent'

interface TeamMemberRemoveProps {
  memberId: number
}

function TeamMemberRemove({ memberId }: TeamMemberRemoveProps) {
  return (
    <RemoveResourceContent
      collection="members"
      collectionId={memberId}
    />
  )
}

export { TeamMemberRemove }
