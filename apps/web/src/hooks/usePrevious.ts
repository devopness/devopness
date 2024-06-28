/**
 * Code obtained from GitHub: https://github.com/uidotdev/usehooks/blob/16fb19bd0d5384b9a715c5e68096136e40486c9a/index.js#L1017-L1027
 * Source code from uidotdev @ https://github.com/uidotdev/usehooks
 */
import React from 'react'

function usePrevious<T extends any>(value: T) {
  const [
    current,
    setCurrent,
  ] = React.useState(value)
  const [
    previous,
    setPrevious,
  ] = React.useState<T | null>(null)

  if (value !== current) {
    setPrevious(current)
    setCurrent(value)
  }

  return previous
}

export { usePrevious }
