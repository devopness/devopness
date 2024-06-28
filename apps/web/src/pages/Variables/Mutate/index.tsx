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
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useStaticResource } from 'src/services/hooks/static'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

type VariableFormMutateParams = {
  variableId?: string
} & VariablePageBaseParams

function VariableFormMutate() {
  const navigate = useNavigate()
  const {
    resourceType: resourceTypePlural,
    variableId,
    resourceId,
  } = useParams<VariableFormMutateParams>()

  const resourceType = formatResourceTypePluralToSingular(resourceTypePlural)
  const hasVariableId = Boolean(variableId)
  const resourceDetailsPath = path.join(
    location.pathname,
    '..',
    hasVariableId ? '' : '..'
  )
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
  } = useVariable({
    resourceType: resourceTypePlural,
    resourceId: int(resourceId),
    variableId: int(variableId),
  })
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()
  const { data: staticResource, isLoading: isLoadingStaticData } =
    useStaticResource(resourceType)
  const resources = useResource({
    resourceTypePlural: resourceTypePlural,
    resourceId: int(resourceId),
  })
  const { data: resourceData, isLoading: isLoadingResource } =
    resources[resourceTypePlural]

  const targetOptions: OptionProps<SdkModels.VariableTarget | undefined>[] =
    useMemo(() => {
      if (!isDefined(staticResource)) return []
      if (!isDefined(resourceData)) return []

      return (
        getTargetOption({
          staticData: staticResource,
          variableResourceType: 'type' in resourceData ? resourceData.type : '',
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
        target: newData.target.value,
        type: SdkModels.VariableType.Variable,
        key: newData?.key,
        value: newData?.value,
        hidden: false,
      },
      () => {
        notifySuccess(SUCCESS_MESSAGE[resourceType] ?? 'Success')
        navigate(resourceDetailsPath)
      },
      (error) => {
        setFormError(error)
      }
    )
  }
  const onCancel = () => navigate(resourceDetailsPath)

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

  if (!isUserAllowedTo(`${resourceType}:create`)) {
    return (
      <Redirect
        noThrow
        replace
        to={resourceDetailsPath}
      />
    )
  }

  if (!SUPPORTED_RESOURCE_TYPES.includes(resourceType)) {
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
