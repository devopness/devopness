import React, { useEffect, useMemo } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import { Redirect } from '@reach/router'
import path from 'path'

import type { VariableDetailsStepFormData } from './VariableDetailsStep'
import { VariableDetailsStep } from './VariableDetailsStep'
import type { OptionProps } from 'src/components/Forms'
import { Alert, Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { ResourceType } from 'src/constants/resourceTypes'
import { useResource } from 'src/hooks/useResource'
import { useStaticResource } from 'src/hooks/useStaticResource'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import {
  getTargetOption,
  SUPPORTED_RESOURCE_TYPES,
} from 'src/pages/Variables/utils'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

type MutateVariableFormData = VariableDetailsStepFormData

interface MutateVariableFormProps {
  resourceType: Extract<ResourceType, 'application' | 'service'>
  resourceId?: string
  variable?: SdkModels.Variable
  submitForm: SubmitHandler<MutateVariableFormData>
  isLoading?: boolean
  isSubmitting: boolean
  formError: SdkExceptions.ErrorResponseData | null | undefined
  /** This method is used to cancel the form */
  onCancel: () => void
  permission: Permission
}

/**
 * Form to handle variable resource mutation (create/edit)
 */
function MutateVariableForm({
  variable,
  onCancel,
  submitForm,
  isSubmitting,
  isLoading: isLoadingProps,
  formError,
  resourceType,
  resourceId,
  permission,
}: MutateVariableFormProps) {
  const variableDetailsPath = path.join(location.pathname, '..')

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()
  const { data: staticResource, isLoading: isLoadingStaticData } =
    useStaticResource(resourceType)
  const resources = useResource({
    resourceType: `${resourceType}s`,
    resourceId: int(resourceId),
  })
  const { data: resourceData, isLoading: isLoadingResource } =
    resources[`${resourceType}s`]

  const useFormMethods = useForm<MutateVariableFormData>({
    defaultValues: {
      target: undefined,
      configurationFile: undefined,
      key: undefined,
      value: undefined,
    },
    mode: 'onBlur',
  })

  const watchTarget = useFormMethods.watch('target') as
    | MutateVariableFormData['target']
    | undefined

  const targetOptions: OptionProps[] = useMemo(() => {
    if (!isDefined(staticResource)) return []
    if (!isDefined(resourceData)) return []

    return (
      getTargetOption({
        staticData: staticResource,
        variableResourceType: resourceData.type ?? '',
        variableResourceVersion:
          'version' in resourceData
            ? resourceData.version ?? undefined
            : undefined,
      })?.map(({ name, name_human_readable }) => ({
        value: name,
        label: name_human_readable,
      })) ?? []
    )
  }, [
    staticResource,
    resourceData,
  ])

  /**
   * TODO: update configFileOptions on issue DVN-12200
   * @see {@link https://devopness.atlassian.net/browse/DVN-12200 DVN-12200}
   */
  const configFileOptions: OptionProps[] = []
  const configFileDefault = {} as OptionProps

  const steppers: StepperDataProps<MutateVariableFormData>[] = [
    {
      label: 'Variable',
      component: (
        <VariableDetailsStep
          targetOptions={targetOptions}
          loadingOptions={isLoadingStaticData}
          configFileOptions={configFileOptions}
          configFileDefault={configFileDefault}
          readOnlyInformation={isDefined(variable)}
        />
      ),
      validateFields:
        watchTarget?.value !== SdkModels.VariableTarget.OsEnvVar
          ? [
              'target',
              'configuration_file',
              'key',
              'value',
            ]
          : [
              'target',
              'key',
              'value',
            ],
    },
  ]

  useEffect(() => {
    if (!isDefined(variable)) return

    const formValues = useFormMethods.getValues()

    if (!Boolean(formValues.key)) {
      useFormMethods.setValue('key', variable.key)
    }
    if (!Boolean(formValues.value)) {
      useFormMethods.setValue('value', variable.value)
    }

    if (Boolean(formValues.target)) return
    if (targetOptions.length === 0) return

    const targetOption =
      targetOptions.find((option) => option.value === variable.target) ??
      undefined
    if (!isDefined(targetOption)) return

    useFormMethods.setValue('target', targetOption)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    variable,
    targetOptions,
  ])

  const isLoading =
    isLoadingProps ||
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

  if (!isUserAllowedTo(permission)) {
    return (
      <Redirect
        noThrow
        replace
        to={variableDetailsPath}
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
        <Steppers<MutateVariableFormData>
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

export { MutateVariableForm }
