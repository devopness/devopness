// ^
// v
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'

const Icon = (props) => (
  <div>
    <FontAwesomeIcon icon={faCheck} {...props} />
  </div>
)

export default Icon
