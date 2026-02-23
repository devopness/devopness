/**
 * LEGACY Configuration Files Form Component (Reach Router)
 *
 * TODO: Remove this file after migrating Servers and Applications to TanStack Router
 *
 * Current Usage:
 * - ✅ Virtual-hosts files: MIGRATED to TanStack Router (Phase 1B)
 * - ✅ Services files: MIGRATED to TanStack Router (Phase 1B)
 * - ⏳ Servers files: Still uses this legacy component (Phase 3A pending)
 * - ⏳ Applications files: Still uses this legacy component (Phase 3B pending)
 *
 * New TanStack Router location:
 * - src/app/(client-router)/_routes/.../files/-components/Form/index.tsx
 */
import React, { useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useParams } from '@reach/router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isResourceTypePlural } from 'src/utils/resourceType'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

import { MutateStep, WARNING_SHOW_FILE_CONTENT } from './MutateStep'
import type { MutateStepFormData } from './MutateStep'

type FormData = MutateStepFormData

type ConfigurationFileMutatePageParams = Pick<
  RouteParams,
  'resourceType' | 'resourceId' | 'configFileId'
>

function ConfigurationFileMutateForm() {
  const {
    resourceType: resourceTypePlural,
    resourceId,
    configFileId,
  } = useParams<ConfigurationFileMutatePageParams>()
  const { navigate } = useLocation()
  const { notifySuccess } = useNotifications()
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const resourceType =
    isDefined(resourceTypePlural) && isResourceTypePlural(resourceTypePlural)
      ? formatResourceTypePluralToSingular(resourceTypePlural)
      : undefined
  const basePath =
    location.pathname as `/projects/:projectId/environments/:environmentId/:resourceType/:resourceId/files/${':configFileId/edit' | 'add'}`
  const pathToRedirect = joinPaths([
    basePath,
    isDefined(configFileId) ? '../' : '../../#files',
  ])

  const successMessage = getSuccessMessage(configFileId)

  const {
    data: file,
    update,
    add,
    isSubmitting,
    isLoading: isLoadingConfigFile,
  } = useConfigFile({
    resourceType: resourceTypePlural,
    resourceId: int(resourceId),
    variableId: int(configFileId),
  })

  const useFormMethods = useForm<FormData>({
    mode: 'onBlur',
  })

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()

  if (!isDefined(resourceType)) {
    return (
      <Redirect
        alert={{
          type: 'error',
          message: `Unsupported resourceType "${resourceType}"`,
        }}
        replace
        to={pathToRedirect}
      />
    )
  }

  const isLoading = isLoadingConfigFile || isLoadingUserPermissions

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  const mutatePermission = `${resourceType}:update` as const

  if (!isUserAllowedTo(mutatePermission)) {
    return (
      <Redirect
        alert={{
          message: `Access denied: missing permission "${mutatePermission}"`,
          type: 'error',
        }}
        replace
        to={pathToRedirect}
      />
    )
  }

  const onSubmit: SubmitHandler<MutateStepFormData> = (newData) => {
    const handleMutate = isDefined(configFileId) ? update : add

    handleMutate(
      {
        id: Number(configFileId),
        target: SdkModels.VariableTarget.ResourceConfigFile,
        type: SdkModels.VariableType.File,
        key: newData.key,
        value:
          isDefined(file) && newData.value === WARNING_SHOW_FILE_CONTENT
            ? (file.value ?? undefined)
            : newData.value,
        // File Value is always visible
        hidden: false,
        description: newData.description,
      },
      () => {
        const message = isObjectKeyValidator(successMessage)(resourceType)
          ? successMessage[resourceType]
          : successMessage._fallback

        notifySuccess(message)

        navigate(pathToRedirect)
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const onCancel = () => navigate(pathToRedirect)

  const steppers: StepperDataProps<FormData>[] = [
    {
      label: '',
      component: (
        <MutateStep
          file={file}
          resourceType={resourceType}
        />
      ),
      validateFields: [
        'key',
        'value',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<FormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isSubmitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export function getSuccessMessage(configFileId: number | string | undefined): {
  [resourceType: string]: string
  /**
   * The default message to use if the resourceType doesn't have a specific message defined.
   */
  _fallback: string
} {
  const mutateSuccessMessage = isDefined(configFileId) ? 'updated' : 'added'

  const successMessage = {
    application: `Configuration file ${mutateSuccessMessage}. A new deployment is required for your changes to take effect.`,
    service: `Configuration file ${mutateSuccessMessage}. You need to restart or reload the service for your changes to take effect.`,
    _fallback: `Configuration file ${mutateSuccessMessage}`,
  } as const

  return successMessage
}

export default ConfigurationFileMutateForm
