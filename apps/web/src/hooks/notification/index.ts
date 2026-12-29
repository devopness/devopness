/*
  toast notification using notistack library
  see docs: https://notistack.com/features/customization
*/
import type React from 'react'
import { useEffect } from 'react'
import { camelCase, isArray } from 'lodash'
import { useSnackbar } from 'notistack'
import type {
  DevopnessResourceType,
  ResourceType,
} from 'src/constants/resourceTypes'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { SUPPORTED_OPERATIONS } from 'src/helpers/pageHelpUrl'
import type { CamelCase, TypeGuardReadonlyArray } from 'src/utils/typeGuards'

const UNTYPED_OPERATIONS_WITH_PAST_TENSE = [
  'accept',
  'edit',
  'add',
  'remove',
  'archive',
  'unarchive',
  'link',
  'unlink',
  'reject',
  'restart',
  'reload',
  'rotate',
  'start',
  'stop',
  'provision',
  'retry',
] as const satisfies (typeof SUPPORTED_OPERATIONS)[number][]

const OPERATIONS_WITH_PAST_TENSE =
  UNTYPED_OPERATIONS_WITH_PAST_TENSE as unknown as TypeGuardReadonlyArray<
    (typeof UNTYPED_OPERATIONS_WITH_PAST_TENSE)[number]
  >

type Operation =
  | (typeof OPERATIONS_WITH_PAST_TENSE)[number]
  | 'deploy'
  | 'revoke'
  | 'retry'

type OperationToPastTense<TOperation extends Operation> =
  TOperation extends 'stop'
    ? 'stopped'
    : TOperation extends `${string}e`
      ? `${TOperation}d`
      : `${TOperation}ed`

/**
 * Map resource type operations to past tense format
 *
 * @see {triggerNotification}
 */
function formatOperationToPastTense<TOperation extends Operation>(
  operation: TOperation
): OperationToPastTense<TOperation> {
  if (operation === 'stop') return 'stopped' as OperationToPastTense<TOperation>
  if (operation === 'retry')
    return 'retried' as OperationToPastTense<TOperation>
  if (operation.endsWith('e'))
    return `${operation}d` as OperationToPastTense<TOperation>
  return `${operation}ed` as OperationToPastTense<TOperation>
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
    [
      key in NonNullable<
        NonNullable<Parameters<typeof enqueueSnackbar>[1]>['variant']
      >
    ]?: (message: string) => void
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
    TOperation extends Operation,
  >(props: {
    isPipeline?: boolean
    resourceType: TResource
    operation: TOperation
    notificationType?: 'toast'
    notificationVariant?: 'success'
  }) => {
    const resourceType =
      label[
        camelCase(props.resourceType) as CamelCase<typeof props.resourceType>
      ]
    const operation =
      !props.isPipeline && OPERATIONS_WITH_PAST_TENSE.includes(props.operation)
        ? formatOperationToPastTense(props.operation)
        : props.operation
    const message = [
      resourceType,
      operation,
      props.isPipeline ? 'triggered' : '',
      'successfully!',
    ]
      .filter(Boolean)
      .join(' ')
    const notificationType = props.notificationType ?? 'toast'

    switch (notificationType) {
      case 'toast':
        triggerNotificationToast({
          message,
          variant: props.notificationVariant ?? 'success',
        })
        break
      default:
        throw new Error(`notification type "${notificationType}" not supported`)
    }

    return message
  }

  const notifyResponseErrors = (errorResponse: any) => {
    const errorList = [
      {
        ...errorResponse.errors,
      },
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
  }, [notification])
}

export { useNotifications, useNotificationWithEffect }
