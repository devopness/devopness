import { useEffect } from 'react'
import { useNotifications } from 'app/hooks/notification'

export const useFormError = (resourceError, setError, cleanResourceError, notification = true) => {
  const { notifyWarning } = useNotifications()

  useEffect(() => {
    if (resourceError) {
      const { message, errors } = resourceError

      if (notification) {
        message && notifyWarning(message)
      }

      errors &&
        Object.entries(errors)
          .map(([name, message]) => {
            const splitedName = name.split('.')
            const parsedName = splitedName.length > 1 ? splitedName[splitedName.length - 1] : splitedName[0]

            return setError([{
              type: 'api',
              name: parsedName,
              message: message[0],
            }])
          }
          )
      const debounceCleanError = () => {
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
