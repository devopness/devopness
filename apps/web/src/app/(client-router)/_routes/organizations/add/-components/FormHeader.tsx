import { Text } from '@components/Forms'
import NavigationLink from '@components/NavigationLink'

function FormHeader() {
  return (
    <Text
      title="Organize your infrastructure with organizations"
      subTitle={
        <>
          In Devopness, an{' '}
          <NavigationLink
            to={`${import.meta.env.VITE_DEVOPNESS_URL_DOCS}/organizations/`}
            isExternalUrl
          >
            Organization
          </NavigationLink>{' '}
          is the top-level entity that groups projects, teams, and members under
          a unified structure, centralizing billing, simplifying access
          management, and enabling collaborative resource ownership across your
          infrastructure.
        </>
      }
    />
  )
}

export { FormHeader }
