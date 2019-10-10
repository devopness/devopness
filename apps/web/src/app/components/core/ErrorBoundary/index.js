import React from 'react'
import PropTypes from 'prop-types'

class ErrorBoundary extends React.Component {
  constructor (props) {
    super(props)
    this.state = { error: null }
  }

  componentDidUpdate () {
    if (this.state.error) {
      // eslint-disable-next-line no-debugger
      debugger
      this.props.onError(this.state.error)
      return <h1>Something went wrong.</h1>
    }
  }

  static getDerivedStateFromError (error) {
    // Update state so the next render will show the fallback UI.
    return { error: error }
  }

  render () {
    return this.props.children
  }
}

ErrorBoundary.propTypes = {
  onError: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
}

export default ErrorBoundary
