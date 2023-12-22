import React from 'react'

import { Img } from './styled'
import { Text, Illustration } from 'src/components/Forms'
import { getImageAssetURLFor } from 'src/helpers/assets'

const projectImage = getImageAssetURLFor('add-project-image.png')

function ProjectHeader() {
  return (
    <>
      <Text
        title="Add a project"
        subTitle={`In Devopness, a project is a container used to organize teams, roles, permissions and group resources per environments..`}
      />
      <Illustration>
        <Img src={projectImage} />
      </Illustration>
    </>
  )
}

export default ProjectHeader
