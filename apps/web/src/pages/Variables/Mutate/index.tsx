import React, { useEffect, useMemo, useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { Redirect, useNavigate, useParams } from '@reach/router'
import path from 'path'

import type { VariablePageBaseParams } from '../types'
import { SUPPORTED_RESOURCE_TYPES, getTargetOption } from '../utils'
import type { VariableDetailsStepFormData } from './Steps/VariableDetailsStep'
import { VariableDetailsStep } from './Steps/VariableDetailsStep'
import type { OptionProps } from 'src/components/Forms'
import { Alert, Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { ResourceTypeInAppToResourceTypeInApiMapper } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import { useStaticResource } from 'src/hooks/useStaticResource'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

type VariableFormMutateParams = {
  variableId?: string
} & VariablePageBaseParams

function VariableFormMutate() {
  const navigate = useNavigate()
  const { resourceType, variableId, resourceId } =
    useParams<VariableFormMutateParams>()

  const resourceTypeAPI =
    ResourceTypeInAppToResourceTypeInApiMapper[resourceType]
  const backToPrevious = path.join(location.pathname, '..')
  const hasVariableId = Boolean(variableId)
  const addEditSuccessMessage = hasVariableId ? 'updated' : 'added'
  const SUCCESS_MESSAGE = {
    application: `Variable ${addEditSuccessMessage}. A new deployment is required for your changes to take effect.`,
    service: `Variable ${addEditSuccessMessage}. You need to restart or reload the service for your changes to take effect.`,
    server: `Variable ${addEditSuccessMessage}. You need to restart or reload the server for your changes to take effect.`,
  } as const

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const useFormMethods = useForm<VariableDetailsStepFormData>({
    defaultValues: {
      target: undefined,
      configurationFile: undefined,
      key: undefined,
      value: undefined,
    },
    mode: 'onBlur',
  })
  const { notifySuccess } = useNotifications()
  const {
    data: variable,
    update,
    add,
    isSubmitting,
    isLoading: isLoadingVariable,
  } = useVariable(int(variableId))
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()
  const { data: staticResource, isLoading: isLoadingStaticData } =
    useStaticResource(resourceTypeAPI)
  const resources = useResource({
    resourceType: resourceType,
    resourceId: int(resourceId),
  })
  const { data: resourceData, isLoading: isLoadingResource } =
    resources[resourceType]

  // @ts-expect-error TODO: once https://devopness.atlassian.net/browse/DVN-13115 is done, remove this ts-expect-error
  const targetOptions: OptionProps<SdkModels.VariableTarget | undefined>[] =
    useMemo(() => {
      // TODO: 'Server' does not have a static endpoint to get the variables target options, like 'Application' and 'Service',
      // once https://devopness.atlassian.net/browse/DVN-13054 is done, remove this if statement and create code to get this information from the static endpoint
      if (resourceTypeAPI === 'server')
        return [
          {
            value: SdkModels.VariableTarget.SysctlConf,
            label: 'Sysctl Config',
          },
        ]

      if (!isDefined(staticResource)) return []
      if (!isDefined(resourceData)) return []

      return (
        getTargetOption({
          staticData: staticResource,
          // @ts-ignore TODO: once https://devopness.atlassian.net/browse/DVN-13054 is done, remove this ts-ignore
          variableResourceType: resourceData.type ?? '',
          variableResourceVersion:
            'version' in resourceData
              ? resourceData.version ?? undefined
              : undefined,
        })?.map(({ name, name_human_readable }) => ({
          value: name,
          label: name_human_readable || '',
        })) ?? []
      )
    }, [
      staticResource,
      resourceData,
      resourceTypeAPI,
    ])

  const submitForm: SubmitHandler<VariableDetailsStepFormData> = async (
    newData
  ) => {
    const handleAddEdit = hasVariableId ? update : add

    handleAddEdit(
      // 'Add' operation don't need 'id' and 'Edit' operation don't need 'resourceType/resourceId',
      // so this is a workaround, because API just ignore values that not belongs to Request Body schema (ignore additional properties)
      {
        id: Number(variableId),
        resourceType: resourceTypeAPI,
        resourceId: int(resourceId),
        target: newData.target.value,
        type: SdkModels.VariableType.Variable,
        key: newData?.key,
        value: newData?.value,
        hidden: false,
      },
      () => {
        notifySuccess(SUCCESS_MESSAGE[resourceTypeAPI])
        navigate(backToPrevious)
      },
      (error) => {
        setFormError(error)
      }
    )
  }
  const onCancel = () => navigate(backToPrevious)

  const steppers: StepperDataProps<VariableDetailsStepFormData>[] = [
    {
      label: 'Variable',
      component: (
        <VariableDetailsStep
          targetOptions={targetOptions}
          loadingOptions={isLoadingStaticData}
          readOnlyInformation={isDefined(variable)}
        />
      ),
      validateFields: [
        'target',
        'key',
        'value',
      ],
    },
  ]

  useEffect(() => {
    if (hasVariableId && variable) {
      const { target, key, value } = variable

      const targetSelected = targetOptions.find(
        (option) => option.value === target
      )
      useFormMethods.reset({
        target: {
          value: targetSelected?.value,
          label: targetSelected?.label,
        },
        key,
        value,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    variable,
    targetOptions,
    hasVariableId,
  ])

  const isLoading =
    isLoadingVariable ||
    isLoadingResource ||
    isLoadingUserPermissions ||
    isLoadingStaticData

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  if (!isUserAllowedTo(`${resourceTypeAPI}:create`)) {
    return (
      <Redirect
        noThrow
        replace
        to={backToPrevious}
      />
    )
  }

  if (!SUPPORTED_RESOURCE_TYPES.includes(resourceTypeAPI)) {
    return (
      <Alert
        alertDescription="Resource does not support variables"
        type="error"
      />
    )
  }
  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<VariableDetailsStepFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={submitForm}
          submitting={isSubmitting}
          onCancel={onCancel}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { VariableFormMutate }
