import { useEffect } from 'react'
import { SdkExceptions } from '@devopness/sdk-js'
import { ErrorOption } from 'react-hook-form'

const useFormError = (
  /**
   * Error response data
   */
  resourceError: SdkExceptions.ErrorResponseData | null | undefined,
  /** [!] This function belongs to the react-hook-form library.
   * The function allows you to manually set one or more errors.
   */
  setError: (name: any, error: ErrorOption) => void,
  /**
   * Names of inputs to be checked by the hook
   */
  validateFields: string[],
  /**
   * Error clearing function
   */
  cleanResourceError?: Function,
) => {
  const handleSetFormErrors = (errors: Record<string, string>[]) => {
    Object.entries(errors)
      .map(([name, message]) => {
        const splitedName = name.split('.')

        const parsedName = (splitedName.length > 1)
          ? splitedName[splitedName.length - 1]
          : splitedName[0]

        if (validateFields.includes(parsedName)) {
          setError(parsedName, { type: 'api', message: message[0] })
        }
      })
  }

  useEffect(function handleErrors() {
    if (resourceError) {
      if (resourceError.errors) {
        handleSetFormErrors(resourceError.errors)
      }

      const debounceCleanError: number = setTimeout(() => {
        cleanResourceError && cleanResourceError()
      }, 1000)

      return function handleClearTimeout() {
        clearTimeout(debounceCleanError)
      }
    }
  }, [resourceError])
}

export default useFormError
