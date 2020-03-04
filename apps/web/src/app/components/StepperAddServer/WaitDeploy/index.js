import React from 'react'
import PropTypes from 'prop-types'
import LoaderView from './LoaderView'

const WaitStep = ({ data, handleClose }) => {
  return <LoaderView data={data} handleClose={handleClose} />
}

WaitStep.propTypes = {
  data: PropTypes.object.isRequired,
  handleClose: PropTypes.func.isRequired,
}

export default WaitStep
