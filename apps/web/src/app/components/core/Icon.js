import React from 'react'
import PropTypes from 'prop-types'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const Icon = (props) => {
  library.add(fas, fab)

  return (
    <FontAwesomeIcon color={props.color} size={`${props.size}x`} icon={[props.brand ? 'fab' : 'fas', props.name]} />
  )
}

Icon.propTypes = {
  brand: PropTypes.boolean,
  name: PropTypes.string.isRequired,
  size: PropTypes.number,
  color: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.object,
  ]),
}

export default Icon
