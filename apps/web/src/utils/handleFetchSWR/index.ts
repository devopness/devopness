/**
 * @name handleFetchSWR
 * @description Handles with fetch condition in SWR
 * @param condition Determines if the return value is returned or null
 * @param returnValue The value to be returned if the condition is true
 * @returns The return value or null
 */
export const handleFetchSWR = <T>(condition: boolean, returnValue: T) =>
  condition ? returnValue : null
