import React from 'react'
import PropTypes from 'prop-types'

import ExistingProjectCard from './ExistingProjectCard'
import EmptyProjectCard from './EmptyProjectCard'

import {
  MiniCard,

} from './styled'

const ProjectMiniCard = ({ title, index, imagePath }) => {
  return (
    <MiniCard title={title}>
      {
        title
          ? <ExistingProjectCard title={title} index={index} imagePath={imagePath} />
          : <EmptyProjectCard />
      }
    </MiniCard>
  )
}
ProjectMiniCard.propTypes = {
  title: PropTypes.string,
  index: PropTypes.number,
  imagePath: PropTypes.string
}
ProjectMiniCard.defaultProps = {
  index: 0,
}
export default ProjectMiniCard
