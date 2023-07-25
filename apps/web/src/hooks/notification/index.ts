import type React from 'react'
import { useEffect } from 'react'

import { isArray } from 'lodash'
import { useSnackbar } from 'notistack'

const notifiedList: any = []

export const useNotifications = () => {
  const { enqueueSnackbar } = useSnackbar()

  const notifyWarning = (message: string) => {
    enqueueSnackbar(message, {
      variant: 'warning',
    })
  }

  const notifyError = (message: string) =>
    enqueueSnackbar(message, {
      variant: 'error',
    })

  const notifySuccess = (message: string) =>
    enqueueSnackbar(message, {
      variant: 'success',
    })

  const notifyResponseErrors = (errorResponse: any) => {
    const errorList = [
      { ...errorResponse.errors },
    ]

    errorList.map((values) =>
      Object.values(values)
        .flatMap((errorMessages) =>
          isArray(errorMessages) ? errorMessages : []
        )
        .map(notifyWarning)
    )
  }

  const notifyError403 = ({ message }: any) =>
    enqueueSnackbar(message, {
      variant: 'error',
    })

  return {
    notifyWarning,
    notifyError,
    notifySuccess,
    notifyResponseErrors,
    notifyError403,
  }
}

export const useNotificationWithEffect = (
  callback: (...props: any) => void,
  notification: string | React.ReactNode,
  notificationType: string | null
) => {
  const {
    notifyResponseErrors,
    notifySuccess,
    notifyWarning,
    notifyError,
    notifyError403,
  } = useNotifications()

  const notificationHandlers: any = {
    responseError: notifyResponseErrors,
    success: notifySuccess,
    Warning: notifyWarning,
    Error: notifyError,
    Forbidden: notifyError403,
  }

  const method = notificationType
    ? notificationHandlers[notificationType]
    : notificationHandlers.responseError

  useEffect(() => {
    if (notification) {
      if (!notifiedList.includes(notification)) {
        method(notification)
        callback()
        notifiedList.push(notification)
      }
    }
  }, [
    notification,
  ])
}
