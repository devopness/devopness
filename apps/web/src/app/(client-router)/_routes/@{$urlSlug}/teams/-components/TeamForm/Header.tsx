import { Container, Text } from 'src/components/Forms'

function Header() {
  return (
    <Text
      title="Manage your resources with teams"
      subTitle={`In Devopness, a team groups members, roles, and permissions to manage
                   Organization, Project, and Environment resources. It enables structured collaboration,
                   centralized access control, and clear ownership across your infrastructure.`}
    />
  )
}

export default Header
