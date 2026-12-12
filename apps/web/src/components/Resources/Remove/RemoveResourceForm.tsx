import { useCallback, useState } from 'react'
import {
  FormText,
  Container,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { useStaticCloudProviderServices } from '@hooks/static'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import {
  ConfirmationStep,
  confirmCheckboxInputKey,
  resourceNameInputKey,
  type ConfirmationStepConfig,
} from 'src/components/Resources/Remove/ConfirmationStep'
import {
  resourceTypePluralToHumanReadablePlural,
  type DevopnessResourceType,
  type ResourceType,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { BannerNotFoundContent as NotFound } from 'src/components/Banners/BannerNotFound'
import type { UseResourceLinksByLinkTypeDataProps } from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'
import { getResourceName, isResourceTypePlural } from 'src/utils/resourceType'
import {
  isDefined,
  isObjectKeyValidator,
  isValidAction,
} from 'src/utils/typeGuards'

type RemoveResourceAdapterPayload = {
  resourceId: string | number
  teamInvitationId?: string | number
  subResourceId?: string | number
  destroyServerDisk?: boolean
}

type RemoveResourceAdapter<TResourceData = unknown> = {
  data?: TResourceData
  error: SdkExceptions.ErrorResponseData | undefined
  isError: boolean
  isLoading: boolean
  isSubmitting: boolean
  isValidating: boolean
  remove: (
    payload: RemoveResourceAdapterPayload,
    onSuccess: (response: unknown) => void,
    onError?: (response: unknown) => void
  ) => void | Promise<void>
}

// Allowed operation labels used in success notifications from remove flows.
type RemoveResourceNotificationOperation =
  | 'revoke'
  | 'remove'
  | 'reject'
  | 'unlink'
  | 'archive'
  | 'unarchive'

export type RemoveResourceSuccessRedirectContext<TResourceData = unknown> = {
  /**
   * Resource type from the current URL, for example:
   * - `projects`
   * - `environments`
   * - `servers`
   */
  resourceTypePlural: string | undefined
  /**
   * Resource payload passed through `resourceContext`.
   * Pass a concrete payload type from the callback when you need typed fields.
   *
   * @example
   * { organization: { url_slug: 'acme-org' }, name: 'my-project' }
   */
  resource?: TResourceData
  /**
   * The response from the remove mutation.
   * @example
   * { actionId: 'ab12cd34' }
   */
  response: unknown
}

export type RemoveResourceSuccessRedirect<TResourceData = unknown> = (
  context: RemoveResourceSuccessRedirectContext<TResourceData>
) => string | undefined

/**
 * Shared context available to path resolvers.
 */
export type RemoveResourceNavigationContext<TResourceData = unknown> = Omit<
  RemoveResourceSuccessRedirectContext<TResourceData>,
  'response'
> & {
  /**
   * Current remove page path (for example `/projects/123/environments/456/remove`).
   */
  path: string
  /**
   * Current collection params from the shared remove wrapper.
   */
  collection?: string | undefined
  collectionId?: number | string | undefined
}

/**
 * Context object used when the caller decides a fallback success redirect.
 */
export type RemoveResourceSuccessFallbackRedirectContext<
  TResourceData = unknown,
> = RemoveResourceNavigationContext<TResourceData>

/**
 * Resolves a path from shared remove-context.
 */
export type RemoveResourcePathResolver<TResourceData = unknown> = (
  context: RemoveResourceNavigationContext<TResourceData>
) => string

/**
 * Callback type that can override the shared fallback success navigation path.
 */
export type RemoveResourceSuccessFallbackRedirect<TResourceData = unknown> =
  | string
  | RemoveResourcePathResolver<TResourceData>

/**
 * Optional resolver for the resource name shown in the confirmation step.
 * Return `undefined` to keep the default extraction behavior.
 */
export type RemoveResourceResourceNameResolver<TResourceData = unknown> = (
  context: RemoveResourceNavigationContext<TResourceData>
) => string | undefined

interface RemoveResourceContentBaseProps<TResourceData = unknown> {
  collection: string | undefined
  collectionId: number | string | undefined
  additionalSteppers?: StepperDataProps[]
  /**
   * Optional explicit resource context.
   *
   * Provide a resource adapter when the caller owns the data fetch and mutation
   * hooks (for example, project-scoped resources that need parent context).
   *
   * `RemoveResourceForm` uses this object for all render state and
   * submit calls.
   */
  resourceContext?: RemoveResourceAdapter<TResourceData>
  /**
   * Redirect target after a successful remove action.
   *
   * Can be either:
   * - a path string
   * - a resolver callback receiving remove context and remove API response
   */
  successRedirect?: string | RemoveResourceSuccessRedirect<TResourceData>
  /**
   * Destination used by the Cancel action.
   *
   * Can be either:
   * - a static path string
   * - a resolver function receiving shared remove context
   */
  cancelRedirect?: string | RemoveResourcePathResolver<TResourceData>
  /**
   * Fallback success redirect used when no action id is returned and
   * `successRedirect` does not provide a custom path.
   * Can be either:
   * - a static path string
   * - a resolver function receiving shared remove context
   *
   * This keeps caller-defined return paths near the caller.
   */
  fallbackRedirect?: RemoveResourceSuccessFallbackRedirect<TResourceData>
  /**
   * Optional label resolver used by ConfirmationStep.
   * Callers can provide this when the default label extraction
   * does not match their page-specific behavior.
   */
  confirmationResourceNameResolver?: RemoveResourceResourceNameResolver<TResourceData>

  /**
   * Optional resource type string used for success notification.
   * Useful when generic type-name resolution is not desired.
   */
  notificationResourceType?: ResourceType | DevopnessResourceType
  /**
   * Optional operation used when building the success notification text.
   * Use this when the shared remove operation label is not the right one.
   */
  notificationOperation?: RemoveResourceNotificationOperation
  /**
   * Optional form title displayed as the main heading above the form content.
   * Example: "Archive Environment my-env"
   */
  formTitle?: string
  /**
   * Optional form description/subtitle displayed below the form title.
   * This is independent of the danger message shown in the confirmation step.
   */
  formDescription?: string
}

type RemoveResourceContentPropsWithLinkedResourcesTable<
  TResourceData = unknown,
> = {
  /**
   * Configure `ConfirmationStep` to display linked resources table and provide
   * the base URL used by those links.
   *
   * `resourceBaseUrl` is required here because the table points to real pages
   * and needs a stable parent path.
   */
  confirmationStepConfig: Omit<
    ConfirmationStepConfig,
    'showLinkedResourcesTable'
  > & {
    showLinkedResourcesTable: true
  }
  /**
   * Absolute or relative base URL used by `ConfirmationStep` links.
   *
   * Can be either:
   * - a static path string
   * - a resolver function receiving shared remove context
   */
  resourceBaseUrl: string | RemoveResourcePathResolver<TResourceData>
}

type RemoveResourceContentProps<TResourceData = unknown> = {
  /**
   * When omitted or set to `false`, linked resources table is hidden.
   * In this mode, `resourceBaseUrl` is optional because the table is not rendered.
   */
  confirmationStepConfig?: Omit<
    ConfirmationStepConfig,
    'showLinkedResourcesTable'
  > & {
    showLinkedResourcesTable?: false
  }
  /**
   * Optional base URL used by `ConfirmationStep` links when linked resources
   * are hidden. For readability it can be provided, but it has no effect
   * unless linked-resource links are later enabled.
   */
  resourceBaseUrl?: string | RemoveResourcePathResolver<TResourceData>
}

type RemoveResourceContentPropsForComponent<TResourceData = unknown> =
  RemoveResourceContentBaseProps<TResourceData> &
    (
      | RemoveResourceContentProps<TResourceData>
      | RemoveResourceContentPropsWithLinkedResourcesTable<TResourceData>
    )

/**
 * Fallback ID used when the caller does not pass a valid resource ID.
 *
 * The request still goes through API validation, so we show the API error
 * in the normal remove flow UI instead of crashing the component.
 */
const INVALID_ID = -1

/**
 * Resolves a navigation target when a caller provides either:
 * - a static path string
 * - a callback that receives shared remove navigation context.
 */
const resolveNavigationPath = <TResourceData,>({
  configuredPath,
  context,
}: {
  configuredPath?: string | RemoveResourcePathResolver<TResourceData>
  context: RemoveResourceNavigationContext<TResourceData>
}): string | undefined => {
  if (typeof configuredPath === 'function') {
    return configuredPath(context)
  }

  return configuredPath
}

/**
 * Shared remove flow for delete/revoke pages.
 */
/**
 * This component owns the generic form flow.
 * Callers control labels, URLs, and where data comes from.
 */
function RemoveResourceForm<TResourceData = unknown>({
  collection,
  collectionId,
  confirmationStepConfig,
  resourceContext,
  successRedirect,
  resourceBaseUrl,
  cancelRedirect,
  fallbackRedirect,
  additionalSteppers = [],
  confirmationResourceNameResolver,
  notificationResourceType: notificationResourceTypeFromRoute,
  notificationOperation,
  formTitle,
  formDescription,
}: RemoveResourceContentPropsForComponent<TResourceData>) {
  const navigate = useNavigate()
  const returnTo = new URLSearchParams(window.location.search).get('returnTo')
  const path = location.pathname

  const confirmationFieldName =
    confirmationStepConfig?.confirmationFieldName ?? resourceNameInputKey
  const useFormMethods = useForm<Record<string, string | boolean>>({
    defaultValues: {
      deletePersistentDisks: 'no',
      [confirmCheckboxInputKey]: false,
      [confirmationFieldName]: '',
    },
    /**
     * Keep form validation on submit for destructive actions.
     * This avoids showing name/checkbox errors before the user confirms intent.
     *
     * While the app runs in React StrictMode, onChange revalidation prevents
     * stale errors from staying visible after the user fixes input.
     *
     * TODO (React Hook Form upgrade):
     * After upgrading RHF, check if this mode/revalidation pair is still needed.
     * If not, keep only the setting required by the new RHF behavior.
     */
    // reValidateMode: 'onChange',
    mode: 'onSubmit',
  })
  const { triggerNotification } = useNotifications()
  const [error, setError] = useState<SdkExceptions.ErrorResponseData | null>(
    null
  )

  const resourceTypePlural = collection
  const resolvedResourceId = collectionId

  const resourceHumanReadable =
    isDefined(resourceTypePlural) &&
    isObjectKeyValidator(resourceTypePluralToHumanReadablePlural)(
      resourceTypePlural
    )
      ? formatTextToSingular(
          resourceTypePluralToHumanReadablePlural[resourceTypePlural]
        )
      : String(resourceTypePlural)

  const resource = resourceContext as
    | RemoveResourceAdapter<TResourceData>
    | undefined
  const resourceData = resource?.data

  const resourceDataRecord =
    resourceData && typeof resourceData === 'object'
      ? (resourceData as Record<string, unknown>)
      : undefined
  const { data: staticData, isLoading: isLoadingStatic } =
    useStaticCloudProviderServices(
      resourceDataRecord && 'cloud_service_code' in resourceDataRecord
        ? (resourceDataRecord.cloud_service_code as string | undefined)
        : undefined
    )

  const resourceTypeData = staticData?.data.resource_types?.find(
    (resourceTypeData) =>
      resourceTypeData?.devopness_resource_type ===
      SdkModels.ResourceType.Server
  )
  const removeOperationSettings = resourceTypeData?.operation_custom_settings
  const isDeleteOperation =
    removeOperationSettings?.operation_human_readable === 'Delete'

  const resolvedConfirmButtonLabel =
    confirmationStepConfig?.confirmButtonLabel ??
    (confirmationStepConfig?.confirmationActionVerb
      ? `${confirmationStepConfig.confirmationActionVerb[0]?.toUpperCase()}${confirmationStepConfig.confirmationActionVerb.slice(1)}`
      : `${removeOperationSettings?.operation_human_readable || 'Remove'} ${resourceHumanReadable}`)

  /**
   * Linked-resource links are hidden unless the caller explicitly enables them.
   * When `showLinkedResourcesTable` is `true`, `resourceBaseUrl` must be
   * provided by the caller.
   */
  const removeNavigationContext: RemoveResourceNavigationContext<TResourceData> =
    {
      resourceTypePlural,
      resource: resource?.data as TResourceData,
      path,
      collection,
      collectionId,
    }

  const shouldShowLinkedResourcesTable =
    confirmationStepConfig?.showLinkedResourcesTable ?? false

  const defaultNotificationResourceType = isResourceTypePlural(
    resourceTypePlural
  )
    ? (formatTextToSingular(resourceTypePlural) as
        | ResourceType
        | DevopnessResourceType)
    : undefined
  const resolvedNotificationResourceType =
    notificationResourceTypeFromRoute ?? defaultNotificationResourceType

  const resourceName = confirmationResourceNameResolver
    ? (confirmationResourceNameResolver(removeNavigationContext) ??
      getResourceName(resourceData as Parameters<typeof getResourceName>[0]))
    : getResourceName(resourceData as Parameters<typeof getResourceName>[0])

  /**
   * Builds the generic fallback success redirect for a completed remove action.
   * Callers can override this by passing `fallbackRedirect`.
   */
  const resolveDefaultSuccessRedirect = ({
    path,
  }: {
    path: string
  }): string => {
    return `${path}/../`
  }

  /**
   * Resolves the final success redirect path for confirm submission.
   * Custom callback returns take precedence, then `fallbackRedirect` is used.
   */
  const resolveConfirmSuccessRedirectPath = ({
    path,
    response,
    removeResourceData,
  }: {
    path: string
    response: unknown
    removeResourceData: RemoveResourceSuccessRedirectContext<TResourceData>['resource']
  }): string => {
    const routeLevelSuccessRedirect =
      typeof successRedirect === 'string'
        ? successRedirect
        : successRedirect?.({
            resourceTypePlural,
            resource: removeResourceData,
            response,
          })

    const fallbackSuccessRedirectPath =
      resolveNavigationPath<TResourceData>({
        configuredPath: fallbackRedirect,
        context: {
          ...removeNavigationContext,
          path,
          resource: removeResourceData,
        },
      }) ?? resolveDefaultSuccessRedirect({ path })

    return routeLevelSuccessRedirect ?? fallbackSuccessRedirectPath
  }

  /**
   * Resolves the cancel path when the user aborts the remove flow.
   * Callers can override this with `cancelRedirect`.
   */
  const resolveCancelRedirect = ({ path }: { path: string }): string =>
    `${path}/../`

  /**
   * Resolves the `ConfirmationStep` base URL using a caller-provided resolver.
   * Callers can override this by passing `resourceBaseUrl` directly.
   */
  const resolveBaseUrl = () =>
    resolveNavigationPath<TResourceData>({
      configuredPath: resourceBaseUrl,
      context: removeNavigationContext,
    }) ?? ''

  const handleRemoveSuccess = (response: unknown) => {
    if (resolvedNotificationResourceType) {
      triggerNotification({
        resourceType: resolvedNotificationResourceType,
        operation: notificationOperation ?? 'remove',
      })
    }

    const actionId = int((response as { actionId?: string | number })?.actionId)
    if (isValidAction(actionId)) {
      navigate({ to: `/actions/${actionId}` })
    } else {
      if (returnTo) {
        navigate({ to: returnTo })
        return
      }

      const confirmSuccessRedirectPath = resolveConfirmSuccessRedirectPath({
        path,
        response,
        removeResourceData: resource?.data as TResourceData,
      })

      navigate({ to: confirmSuccessRedirectPath })
    }
  }

  /**
   * Handles remove errors from the backend and exposes them in shared form state.
   */
  const handleRemoveError = (response: unknown) => {
    setError(response as SdkExceptions.ErrorResponseData)
  }

  /**
   * Executes the confirm submit flow.
   */
  const handleConfirmSubmit = () => {
    const isToDestroyServerDisk =
      useFormMethods.watch('deletePersistentDisks') === 'yes'

    if (!!resource && !('remove' in resource)) return

    resource?.remove(
      {
        resourceId: resolvedResourceId as string | number,
        teamInvitationId: isDefined(resolvedResourceId)
          ? resolvedResourceId
          : String(INVALID_ID),
        subResourceId: INVALID_ID,
        destroyServerDisk: isToDestroyServerDisk,
      } as any,
      handleRemoveSuccess,
      handleRemoveError
    )
  }

  /**
   * Cancels the remove flow.
   */
  const handleConfirmCancel = useCallback(() => {
    if (returnTo) {
      navigate({ to: returnTo })
      return
    }

    navigate({
      to:
        resolveNavigationPath<TResourceData>({
          configuredPath: cancelRedirect,
          context: removeNavigationContext,
        }) ?? resolveCancelRedirect({ path }),
    })
  }, [
    navigate,
    cancelRedirect,
    removeNavigationContext,
    resourceTypePlural,
    path,
  ])

  const providerNameHumanReadable =
    resourceDataRecord && 'provider_name_human_readable' in resourceDataRecord
      ? (resourceDataRecord.provider_name_human_readable as
          | string
          | undefined
          | null)
      : undefined

  const baseUrl = shouldShowLinkedResourcesTable ? resolveBaseUrl() : ''

  const steppers: StepperDataProps[] = [
    ...additionalSteppers,
    {
      label: 'Confirmation',
      component: (
        <ConfirmationStep
          cspName={providerNameHumanReadable || ''}
          promptLabel={confirmationStepConfig?.promptLabel}
          promptResourceLabel={confirmationStepConfig?.promptResourceLabel}
          resourceLabel={confirmationStepConfig?.resourceLabel}
          confirmationActionVerb={
            confirmationStepConfig?.confirmationActionVerb
          }
          confirmationActionNoun={
            confirmationStepConfig?.confirmationActionNoun
          }
          confirmationActionLabel={
            confirmationStepConfig?.confirmationActionLabel
          }
          confirmationFieldName={confirmationFieldName}
          showLinkedResourcesTable={shouldShowLinkedResourcesTable}
          linkedResourcesTable={confirmationStepConfig?.linkedResourcesTable}
          customDangerMessage={confirmationStepConfig?.customDangerMessage}
          hideTitle={!!formTitle}
          resource={{
            id: resolvedResourceId as string | number,
            name: resourceName,
            type: resourceTypePlural as UseResourceLinksByLinkTypeDataProps['resourceType'],
            baseUrl,
            humanReadableType: resourceHumanReadable,
          }}
          isDeleteOperation={isDeleteOperation}
        />
      ),
      validateFields: isDeleteOperation
        ? [confirmationFieldName, confirmCheckboxInputKey]
        : [confirmationFieldName],
    },
  ]

  const isLoading = resource?.isLoading || isLoadingStatic

  if (isLoading)
    return (
      <Container>
        <FormLoading />
      </Container>
    )

  if (resource?.isError) return <NotFound />

  return (
    <Container shouldRemoveTopMargin>
      {(formTitle || formDescription) && (
        <div
          style={{
            marginBottom: '1.5rem',
          }}
        >
          <FormText
            title={formTitle || ''}
            subTitle={formDescription}
          />
        </div>
      )}
      <FormProvider {...useFormMethods}>
        <MultiStepForm
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppers}
          error={error}
          onSubmit={handleConfirmSubmit}
          onCancel={handleConfirmCancel}
          submitting={resource?.isSubmitting}
          confirmButton={{
            value: resolvedConfirmButtonLabel,
            backgroundColor: getColor('red.500'),
            borderColor: getColor('red.500'),
          }}
        />
      </FormProvider>
    </Container>
  )
}

export { RemoveResourceForm }
export type { RemoveResourceContentPropsForComponent as RemoveResourceFormProps }
