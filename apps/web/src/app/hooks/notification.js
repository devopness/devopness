import { useSnackbar } from 'notistack'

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
    const errorList = errorResponse.errors
      ? errorResponse.errors
      : [errorResponse.message]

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
