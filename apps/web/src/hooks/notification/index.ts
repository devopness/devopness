import type React from 'react'
import { useEffect } from 'react'

import { isArray, camelCase } from 'lodash'
import { useSnackbar } from 'notistack'

import type {
  DevopnessResourceType,
  ResourceType,
} from 'src/constants/resourceTypes'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { SUPPORTED_OPERATIONS } from 'src/helpers/pageHelpUrl'
import type { CamelCase } from 'src/utils/type-guards'

type Operation = (typeof SUPPORTED_OPERATIONS)[number] | 'deploy'

/**
 * Map resource type operations to human readable format
 *
 * @see {triggerNotification}
 */
const operationToHumanReadable = {
  add: 'added',
  edit: 'edited',
  remove: 'removed',
  deploy: 'deployed',
  link: 'linked',
  unlink: 'unlinked',
} as const satisfies {
  [key in Operation]?: string
}

const notifiedList: any = []

const useNotifications = () => {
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

  const toastNotificationHandlers = {
    success: notifySuccess,
    error: notifyError,
    warning: notifyWarning,
  } as const satisfies {
    [key in NonNullable<
      NonNullable<Parameters<typeof enqueueSnackbar>[1]>['variant']
    >]?: Function
  }

  const triggerNotificationToast = (props: {
    message: string
    variant: keyof typeof toastNotificationHandlers
  }) => toastNotificationHandlers[props.variant](props.message)

  /**
   * Formats notification message and sends message to user,
   * currently only supports 'toast' type and 'success' variant
   */
  const triggerNotification = <
    TResource extends ResourceType | DevopnessResourceType,
    TOperation extends keyof typeof operationToHumanReadable,
  >(props: {
    resourceType: TResource
    operation: TOperation
    notificationType?: 'toast'
    notificationVariant?: 'success'
  }) => {
    const resourceType =
      label[
        camelCase(props.resourceType) as CamelCase<typeof props.resourceType>
      ]
    const operation = operationToHumanReadable[props.operation]
    const message = `${resourceType} ${operation} successfully!` as const
    const notificationType = props.notificationType ?? 'toast'

    switch (notificationType) {
      case 'toast':
        triggerNotificationToast({
          message,
          variant: props.notificationVariant ?? 'success',
        })
        break
      default:
        throw new Error(
          `notification type "${notificationType}" not supported`
        )
    }

    return message
  }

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
    triggerNotification,
  }
}

const useNotificationWithEffect = (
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

export { useNotifications, useNotificationWithEffect }
