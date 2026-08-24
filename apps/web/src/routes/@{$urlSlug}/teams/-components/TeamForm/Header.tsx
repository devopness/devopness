import { FormText as Text } from '@devopness/ui-react'

interface HeaderProps {
  mode: 'add' | 'edit'
}

function Header({ mode }: HeaderProps) {
  const isAddMode = mode === 'add'

  return (
    <Text
      title={isAddMode ? 'Create a team' : 'Edit team'}
      subTitle="In Devopness, teams enable collaboration within your organization. Teams can be granted access to specific projects or environments with different permission levels through roles."
    />
  )
}

export default Header
