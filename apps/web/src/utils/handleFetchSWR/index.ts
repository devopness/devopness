export const handleFetchSWR = <T>(condition: boolean, returnValue: T) =>
  condition ? returnValue : null
