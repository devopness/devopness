import { useEffect } from 'react'
import { useNotifications } from '../hooks/notification'

interface ErrorData {
  name?: string;
  message?: string;
}

export const useFormError = (resourceError: Record<string, any> | null | undefined, setError: (...props: any) => void, cleanResourceError: Function, notification = true) => {
  const { notifyWarning } = useNotifications()

  const handleErrors = (errors: ErrorData) => {
    Object.entries(errors)
      .map(([name, message]) => {
        const splitedName = name.split('.')
        const parsedName = splitedName.length > 1 ? splitedName[splitedName.length - 1] : splitedName[0]

        return setError(parsedName, { type: 'api', message: message[0] })
      })
  }

  useEffect(() => {
    if (resourceError) {
      const { message, errors } = resourceError

      if (notification && message) {
        notifyWarning(message)
      }

      errors && handleErrors(errors)

      const debounceCleanError: any = () => {
        setTimeout(() => {
          cleanResourceError()
        }, 1000)
      }

      debounceCleanError()

      return () => clearTimeout(debounceCleanError)
    }
  }, [resourceError])
}

export default useFormError
