import { useEffect } from 'react'

import type { SdkExceptions } from '@devopness/sdk-js'

type ErrorOption = {
  type: 'api'
  message: string
  shouldFocus?: boolean
}

type ParseApiError = (
  error: Error & {
    status?: number
  }
) => {
  formError: { field: string; apiMessage: string }
  fieldError: [string, ErrorOption]
}

export const parseApiError: ParseApiError = (error) => {
  if (error.status === 403) {
    return {
      formError: { field: '', apiMessage: error.message },
      fieldError: [
        error.message,
        { type: 'api', message: error.message },
      ],
    }
  } else {
    const parsedError: SdkExceptions.ErrorResponseData['errors'] = JSON.parse(
      JSON.stringify(error)
    ).errors

    if (!parsedError || !Object.keys(parsedError).length)
      return {
        formError: { field: '', apiMessage: error.message },
        fieldError: [
          error.message,
          { type: 'api', message: error.message },
        ],
      }

    const apiMessage = error.message
    const firstError = Object.entries(parsedError)[0]
    const [
      name,
      message,
    ] = firstError
    const splitedName = name.split('.')
    const parsedName = splitedName[splitedName.length - 1]

    return {
      formError: { field: name, apiMessage },
      fieldError: [
        parsedName,
        { type: 'api', message: message[0] },
      ],
    }
  }
}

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
  cleanResourceError?: Function
) => {
  const handleSetFormErrors = (errors: Record<string, string>[]) => {
    Object.entries(errors).map(
      ([
        name,
        message,
      ]) => {
        const splitedName = name.split('.')

        const parsedName = splitedName[splitedName.length - 1]

        if (validateFields.includes(parsedName)) {
          setError(parsedName, { type: 'api', message: message[0] })
        }
      }
    )
  }

  useEffect(
    function handleErrors() {
      if (resourceError) {
        if (resourceError.errors) {
          handleSetFormErrors(resourceError.errors)
        }
        const debounceCleanError: number | undefined = window.setTimeout(() => {
          cleanResourceError && cleanResourceError()
        }, 1000)

        return function handleClearTimeout() {
          clearTimeout(debounceCleanError)
        }
      }
    },
    [
      resourceError,
    ]
  )
}

export default useFormError
