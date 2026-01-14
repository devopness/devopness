// Shim to ensure `findDOMNode` exists on the react-dom entry used by Next/Turbopack.
// Some Next/Turbopack compiled react-dom builds omit `findDOMNode`, while
// third-party libs (e.g. react-transition-group) still call it.
// This module provides a safe fallback that resolves common cases.
try {
  const ReactDOM = require('react-dom')
  const currentReactDOM = ReactDOM

  if (typeof currentReactDOM.findDOMNode !== 'function') {
    currentReactDOM.findDOMNode = function findDOMNode(instance: any) {
      if (instance == null) return null
      // If it's already a DOM node
      if (instance instanceof Element) return instance
      // If it's a ref object
      if (typeof instance === 'object' && 'current' in instance) {
        return instance.current
      }
      // As a last resort, try to read `node` property (some libs attach it)
      if (instance && typeof instance === 'object' && 'node' in instance) {
        return instance.node
      }
      return null
    }
  }
} catch (error) {
  // Ignore - if require fails in some environment just skip shim.
  console.error('react-dom-findDOMNode shim failed:', error)
}
