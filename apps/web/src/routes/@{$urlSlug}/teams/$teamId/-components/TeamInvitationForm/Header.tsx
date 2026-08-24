import { FormText as Text } from '@devopness/ui-react'

function Header() {
  return (
    <Text
      title="Invite member to team"
      subTitle={`Invite new members to contribute to this project with same permissions of this team.
                   Restricted email invites are private, valid to only one person. Instructions will be sent directly to their inbox.
                   Public links are useful when you want to share access to this project with anyone who clicks the link and accepts the invitation.`}
    />
  )
}

export default Header
