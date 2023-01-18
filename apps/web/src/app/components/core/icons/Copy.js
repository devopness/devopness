// ^
// v
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCopy } from '@fortawesome/free-solid-svg-icons'

const Icon = (props) => (
  <div>
    <FontAwesomeIcon icon={faCopy} {...props} />
  </div>
)

export default Icon
