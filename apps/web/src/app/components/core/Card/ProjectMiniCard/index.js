import React from 'react'
import PropTypes from 'prop-types'

import ExistingProjectCard from './ExistingProjectCard'
import EmptyProjectCard from './EmptyProjectCard'

import {
  MiniCard,
} from './styled'

const ProjectMiniCard = (props) => {
  const { title } = props
  return (
    <MiniCard title={title}>
      {
        title
          ? <ExistingProjectCard
            {...props} />
          : <EmptyProjectCard />
      }
    </MiniCard>
  )
}

ProjectMiniCard.propTypes = {
  title: PropTypes.string,
}

export default ProjectMiniCard
