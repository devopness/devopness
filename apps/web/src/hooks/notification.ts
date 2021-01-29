/* eslint-disable no-undef */
import { useEffect } from 'react'
import { useSnackbar } from 'notistack'
import { isArray, remove } from 'lodash'
import { ApiResponse } from '@devopness/sdk-js'
import { SnackbarOrigin } from '@material-ui/core'

const notifiedList: any = []

interface OPptionsData {
  anchorOrigin: SnackbarOrigin;
}

interface HandlersData {
  [key: string]: (...props: any) => void;
}

export const useNotifications = () => {
  const { enqueueSnackbar } = useSnackbar()
  const notificationOptions: OPptionsData = {
    anchorOrigin: {
      vertical: 'bottom',
      horizontal: 'left',
    }
  }

  const notifyWarning = (message: string) => {
    enqueueSnackbar(message, {
      variant: 'warning',
      ...notificationOptions,
    })
  }

  const notifyError = (message: string) =>
    enqueueSnackbar(message, {
      variant: 'error',
      ...notificationOptions,
    })

  const notifySuccess = (message: string | ApiResponse<any>) =>
    enqueueSnackbar(message, {
      variant: 'success',
      ...notificationOptions,
    })

  const notifyResponseErrors = (errorResponse: any) => {
    const errorList = [
      { ...errorResponse.errors },
    ]

    errorList.map(values =>
      Object.values(values)
        .flatMap(errorMessages => isArray(errorMessages) ? errorMessages : [])
        .map(notifyWarning)
    )
  }

  const notifyError403 = (message: string) =>
    enqueueSnackbar(message, {
      variant: 'error',
      ...notificationOptions,
    })

  return {
    notifyWarning,
    notifyError,
    notifySuccess,
    notifyResponseErrors,
    notifyError403
  }
}

export const useNotificationWithEffect = (callback: (...props: any) => void, notification: any, notificationType: string | null) => {
  const {
    notifyResponseErrors,
    notifySuccess,
    notifyWarning,
    notifyError,
    notifyError403
  } = useNotifications()

  const timeout = 500 // tempo em ms

  const notificationHandlers: HandlersData = {
    responseError: notifyResponseErrors,
    success: notifySuccess,
    Warning: notifyWarning,
    Error: notifyError,
    Forbidden: notifyError403
  }

  const method = notificationType ? notificationHandlers[notificationType] : notificationHandlers.responseError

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
