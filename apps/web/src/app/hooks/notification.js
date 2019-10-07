import { useEffect } from 'react'
import { useSnackbar } from 'notistack'
import { isArray } from 'lodash'

const notifiedList = []

export const useNotifications = () => {
  const { enqueueSnackbar } = useSnackbar()
  const notificationOptions = {
    anchorOrigin: {
      vertical: 'bottom',
      horizontal: 'right',
    }
  }

  const notifyWarning = message =>
    enqueueSnackbar(message, {
      variant: 'warning',
      ...notificationOptions,
    })

  const notifyError = message =>
    enqueueSnackbar(message, {
      variant: 'error',
      ...notificationOptions,
    })

  const notifySuccess = message =>
    enqueueSnackbar(message, {
      variant: 'success',
      ...notificationOptions,
    })

  const notifyResponseErrors = errorResponse => {
    // eslint-disable-next-line no-debugger
    debugger
    const errorList = [
      ...isArray(errorResponse.errors) ? errorResponse.errors : [],
      errorResponse.message,
    ]

    Object.values(errorList)
      .flatMap(x => x)
      .map(notifyWarning)
  }

  return {
    notifyWarning,
    notifyError,
    notifySuccess,
    notifyResponseErrors,
  }
}

export const useNotificationWithEffect = (callback, notification) => {
  // TODO Need to change this function to support all notifications.
  const { notifyResponseErrors } = useNotifications()

  useEffect(() => {
    if (notification) {
      if (!notifiedList.includes(notification)) {
        notifyResponseErrors(notification)
        callback()
        notifiedList.push(notification)
      }
    }
  }, [notification])
}
