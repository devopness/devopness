type ToIntParam = undefined | number | null | string
type ToIntType = undefined | number

export const int = (value: ToIntParam): ToIntType => {
  if (value === undefined || value === null) return undefined
  const stringValue = ('' + value) as string
  if (!isNaN(value as number) && !isNaN(parseFloat(stringValue))) {
    return parseInt(stringValue)
  }
  return undefined
}

export default int
