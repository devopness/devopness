import { Illustration, Text } from '@components/Forms'
import { getImageAssetURLFor } from 'src/helpers/assets'

import { Img } from './ImageStyled'

const projectImage = getImageAssetURLFor('add-project-image.png')

function ProjectHeader() {
  return (
    <>
      <Text
        title="Manage your resources with projects"
        subTitle={`In Devopness, a project organizes teams, roles, permissions, 
        and resources by environment, simplifying resource management, enhancing collaboration, 
        and facilitating easy access to essential resources.`}
      />
      <Illustration>
        <Img src={projectImage} />
      </Illustration>
    </>
  )
}

export default ProjectHeader
