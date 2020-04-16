import React from 'react'
import PropTypes from 'prop-types'

class ErrorBoundary extends React.Component {
  constructor (props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError (error) {
    // Update state so the next render will show the fallback UI.
    return { error: error }
  }

  render () {
    if (this.state.error) {
      this.props.onError(this.state.error)
    }

    return this.props.children
  }
}

ErrorBoundary.propTypes = {
  onError: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
}

export default ErrorBoundary
