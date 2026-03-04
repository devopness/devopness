import { useParams } from '@tanstack/react-router'
import { RemoveResourceContent } from 'src/components/Resources/Remove/RemoveResourceContent'

interface RoleRemoveProps {
  roleId: number
}

function RoleRemove({ roleId }: RoleRemoveProps) {
  return (
    <RemoveResourceContent
      collection="roles"
      collectionId={roleId}
    />
  )
}

export { RoleRemove }
