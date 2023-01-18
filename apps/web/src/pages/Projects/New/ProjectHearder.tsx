import React from 'react'

import { Text, Illustration } from 'src/components/Forms'

import { getImageAssetURLFor } from 'src/helpers/assets'

import { Img } from './styled'

const projectImage = getImageAssetURLFor('add-project-image.png')

const ProjectHearder = () => (
  <>
    <Text
      title="Start your project"
      subTitle={`Its work toward infrastructure turns into modules within the Devopness system which help manage and optimize every process of these demands routine.`}
    />
    <Illustration>
      <Img src={projectImage} />
    </Illustration>
  </>
)

export default ProjectHearder
