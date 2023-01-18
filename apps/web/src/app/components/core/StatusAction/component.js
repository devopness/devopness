import React from 'react'
import PropTypes from 'prop-types'

import { faTimesCircle, faCheckCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const SUCCESS_TYPE = 'success'
const ERROR_TYPE = 'error'

const StatusAction = ({
  className,
  text,
  type,
  onClick,
}) => {
  const getIcon = () => {
    if (type === SUCCESS_TYPE) {
      return <FontAwesomeIcon icon={faCheckCircle} />
    }

    return <FontAwesomeIcon icon={faTimesCircle} />
  }

  return (
    <span onClick={onClick} className={className}>
      <span>{text}</span>
      {getIcon()}
    </span>
  )
}

StatusAction.propTypes = {
  className: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  type: PropTypes.oneOf([SUCCESS_TYPE, ERROR_TYPE]).isRequired,
  onClick: PropTypes.func,
}

export default StatusAction
