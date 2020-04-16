import { useEffect } from 'react'
import { useNotifications } from 'app/hooks/notification'

export const useFormError = (resourceError, setError, cleanResourceError) => {
  const { notifyWarning } = useNotifications()

  useEffect(() => {
    if (resourceError) {
      const { message, errors } = resourceError

      message && notifyWarning(message)

      errors &&
        Object.entries(errors)
          .map(([name, message]) =>
            setError([{
              type: 'api',
              name: name,
              message: message[0],
            }])
          )

      cleanResourceError()
    }
  }, [resourceError])
}

export default useFormError
