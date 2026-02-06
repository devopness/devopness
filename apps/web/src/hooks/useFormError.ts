import { useEffect } from 'react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { isDefined } from 'src/utils/type-guards'

type ErrorOption = {
  type: 'api'
  message: string
  shouldFocus?: boolean
}

type ParseApiError = (error: SdkExceptions.ErrorResponseData) => {
  formError: { field: string; apiMessage: string }
  fieldError: [string, ErrorOption]
}

const parseApiError: ParseApiError = (error) => {
  const apiMessage = error.message ?? ''
  if (error.status === 403) {
    return {
      formError: {
        field: '',
        apiMessage,
      },
      fieldError: [
        apiMessage,
        {
          type: 'api',
          message: apiMessage,
        },
      ],
    }
  } else {
    const parsedError: SdkExceptions.ErrorResponseData['errors'] = JSON.parse(
      JSON.stringify(error)
    ).errors

    if (!parsedError || !Object.keys(parsedError).length)
      return {
        formError: {
          field: '',
          apiMessage,
        },
        fieldError: [
          apiMessage,
          {
            type: 'api',
            message: apiMessage,
          },
        ],
      }

    const firstError = Object.entries(parsedError)[0]
    const [
      name,
      message,
    ] = firstError
    const splitedName = name.split('.')
    const parsedName = splitedName[splitedName.length - 1]

    return {
      formError: {
        field: name,
        apiMessage,
      },
      fieldError: [
        parsedName,
        {
          type: 'api',
          message: message[0],
        },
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
   *
   * @deprecated this hook should not clear errors
   */
  cleanResourceError?: () => void
) => {
  useEffect(() => {
    if (!isDefined(resourceError?.errors)) return

    Object.entries(resourceError.errors).forEach(
      ([
        name,
        message,
      ]) => {
        const splitedName = name.split('.')

        const parsedName = splitedName[splitedName.length - 1]

        if (validateFields.includes(parsedName)) {
          setError(parsedName, {
            type: 'api',
            message: message[0],
          })
        }
      }
    )
  }, [
    resourceError,
  ])
}

export default useFormError
export { parseApiError }
