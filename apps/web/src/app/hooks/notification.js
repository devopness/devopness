/* eslint-disable no-undef */
import { useEffect } from 'react'
import { useSnackbar } from 'notistack'
import { isArray, remove } from 'lodash'

const notifiedList = []

export const useNotifications = () => {
  const { enqueueSnackbar } = useSnackbar()
  const notificationOptions = {
    anchorOrigin: {
      vertical: 'bottom',
      horizontal: 'right',
    }
  }

  const notifyWarning = message => {
    // eslint-disable-next-line no-debugger
    // debugger
    enqueueSnackbar(message, {
      variant: 'warning',
      ...notificationOptions,
    })
  }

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
    const errorList = [
      { ...errorResponse.errors },
    ]

    errorList.map(values =>
      Object.values(values)
        .flatMap(errorMessages => isArray(errorMessages) ? errorMessages : [])
        .map(notifyWarning)
    )
  }

  return {
    notifyWarning,
    notifyError,
    notifySuccess,
    notifyResponseErrors,
  }
}

export const useNotificationWithEffect = (callback, notification, notificationType) => {
  const {
    notifyResponseErrors,
    notifySuccess,
    notifyWarning,
    notifyError,
  } = useNotifications()

  const timeout = 500 // tempo em ms

  const notificationHandlers = {
    responseError: notifyResponseErrors,
    success: notifySuccess,
    Warning: notifyWarning,
    Error: notifyError,
  }
  const method = notificationHandlers[notificationType] || notificationHandlers.responseError

  useEffect(() => {
    if (notification) {
      if (!notifiedList.includes(notification)) {
        method(notification)
        callback()
        notifiedList.push(notification)
        setTimeout(() => {
          remove(notifiedList, (value) => (value === notification))
        }, timeout)
      }
    }
  }, [notification && notification !== []])
}
