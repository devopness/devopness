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
          .map(([name, message]) => {
            const splitedName = name.split('.')
            const parsedName = splitedName.length > 1 ? splitedName[splitedName.length - 1] : splitedName
            console.log(parsedName)

            return setError([{
              type: 'api',
              name: parsedName,
              message: message[0],
            }])
          }
          )

      cleanResourceError()
    }
  }, [resourceError])
}

export default useFormError
