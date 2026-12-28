import { FormText, Illustration } from '@devopness/ui-react'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { Img } from './ImageStyled'

const projectImage = getImageAssetURLFor('add-project-image.png')

interface ProjectHeaderProps {
  isEditRoute?: boolean
}

function ProjectHeader({ isEditRoute = false }: ProjectHeaderProps) {
  return (
    <>
      <FormText
        title={isEditRoute ? 'Edit a project' : 'Create a project'}
        subTitle={`In Devopness, a project is the way to organize infrastructure within your organization. Projects contain environments (like Production, Staging, Development) where your actual resources like applications, servers, credentials, daemons, and more exist. You can grant your organization's teams access to specific projects with different permissions.`}
      />
      <Illustration>
        <Img src={projectImage} />
      </Illustration>
    </>
  )
}

export default ProjectHeader
