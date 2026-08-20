import { FormText as Text } from '@devopness/ui-react'
import NavigationLink from '@components/NavigationLink'

interface FormHeaderProps {
  mode: 'add' | 'edit'
}

function FormHeader({ mode }: FormHeaderProps) {
  const isAddMode = mode === 'add'

  return (
    <Text
      title={isAddMode ? 'Create an organization' : 'Edit organization'}
      subTitle={
        <>
          In Devopness, an{' '}
          <NavigationLink
            to={`${import.meta.env.VITE_DEVOPNESS_URL_DOCS}/organizations/`}
            isExternalUrl={true}
            style={{
              display: 'inline',
              margin: '0px',
            }}
          >
            Organization
          </NavigationLink>{' '}
          is the foundation where everything lives. Here you'll create projects
          to organize your infrastructure, define teams for collaboration,
          assign roles for access control, and manage billing. Think of it as
          your company workspace that contains all your projects.
        </>
      }
    />
  )
}

export { FormHeader }
