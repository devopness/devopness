import { Text } from '@components/Forms'
import NavigationLink from '@components/NavigationLink'

function FormHeader() {
  return (
    <>
      <Text
        title="Add an Organization to Devopness"
        subTitle={
          <>
            Organizations are groups of projects.{' '}
            <NavigationLink
              to={`${import.meta.env.VITE_DEVOPNESS_URL_DOCS}/organizations/`}
              isExternalUrl
            >
              Organizations
            </NavigationLink>
          </>
        }
      />
    </>
  )
}

export { FormHeader }
