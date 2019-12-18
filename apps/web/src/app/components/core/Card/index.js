import React from 'react'
import PropTypes from 'prop-types'

import BaseCard from './BaseCard'
import ProjectMiniCard from './ProjectMiniCard'
import DashboardCard from './DashboardCard'

const variants = {
  default: BaseCard,
  projectMiniCard: ProjectMiniCard,
  dashboardCard: DashboardCard,
}
const Card = ({ variant, ...restProps }) => {
  const SelectedCard = variants[variant]

  return (<SelectedCard {...restProps} />)
}

Card.propTypes = {
  variant: PropTypes.oneOf(Object.keys(variants)),
}
Card.defaultProps = {
  variant: 'default',
}

export default Card
