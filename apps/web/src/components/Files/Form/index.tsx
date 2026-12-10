import { useState } from 'react'
import { Container } from '@devopness/ui-react'
import { SdkModels } from '@devopness/sdk-js'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import {
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { getSuccessMessage } from 'src/components/Forms/ConfigurationFiles'
import { isConfigFileSymlink } from 'src/components/Forms/ConfigurationFiles/helpers'
import {
  MutateStep,
  WARNING_SHOW_FILE_CONTENT,
} from 'src/components/Forms/ConfigurationFiles/MutateStep'
import type { MutateStepFormData } from 'src/components/Forms/ConfigurationFiles/MutateStep'
import { formatResourceTypePluralToSingular } from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useConfigFile } from 'src/services/hooks/configFiles/configFile'
import { Redirect } from 'src/utils/routerRedirect'
import { isDefined, isObjectKeyValidator } from 'src/utils/typeGuards'

type FormData = MutateStepFormData

interface FileFormProps {
  mode: 'add' | 'edit'
  fileId?: number
  resourceId: number
  resourceType: ResourceTypePlural
  projectId: number
  environmentId: number
}

function FileForm({
  mode,
  fileId,
  resourceId,
  resourceType: resourceTypePlural,
  projectId,
  environmentId,
}: FileFormProps) {
  const navigate = useNavigate()
  const returnTo = new URLSearchParams(window.location.search).get('returnTo')

  const { notifySuccess } = useNotifications()

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const {
    data: file,
    update,
    add,
    isSubmitting,
    isLoading: isLoadingConfigFile,
  } = useConfigFile({
    resourceType: resourceTypePlural,
    resourceId: resourceId,
    variableId: fileId,
  })

  const useFormMethods = useForm<FormData>({
    mode: 'onBlur',
  })

  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions({ environmentId })

  const isLoading = isLoadingConfigFile || isLoadingUserPermissions

  if (isLoading) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const resourceType = formatResourceTypePluralToSingular(resourceTypePlural)
  const resourceDetails = `/projects/${projectId}/environments/${environmentId}/${resourceTypePlural}/${resourceId}`

  const mutatePermission = `${resourceType}:update` as const

  if (!isUserAllowedTo(mutatePermission)) {
    return (
      <Redirect
        alert={{
          message: `Access denied: missing permission "${mutatePermission}"`,
          type: 'error',
        }}
        replace
        to={resourceDetails as any}
      />
    )
  }

  const onSubmit: SubmitHandler<MutateStepFormData> = (newData) => {
    const handleMutate = mode === 'add' ? add : update
    const isSymlink = isConfigFileSymlink(newData)

    handleMutate(
      {
        id: fileId,
        target: isSymlink
          ? SdkModels.VariableTarget.ResourceSymlink
          : SdkModels.VariableTarget.ResourceConfigFile,
        type: isSymlink
          ? SdkModels.VariableType.Symlink
          : SdkModels.VariableType.File,
        key: newData.key,
        value: isSymlink
          ? newData.value
          : isDefined(file) && newData.value === WARNING_SHOW_FILE_CONTENT
            ? (file.value ?? undefined)
            : newData.value,
        // File Value is always visible
        hidden: false,
        description: newData.description,
      },
      (response) => {
        const successMessages = getSuccessMessage(fileId)

        const message = isObjectKeyValidator(successMessages)(resourceType)
          ? successMessages[resourceType]
          : successMessages._fallback

        notifySuccess(message)

        const fileIdToNavigate =
          mode === 'add' ? (response.data?.id as number) : fileId

        if (returnTo) {
          navigate({ to: returnTo })
          return
        }

        navigate({
          to: `${resourceDetails}/files/${fileIdToNavigate}`,
        })
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  const onCancel = () => {
    if (returnTo) {
      navigate({ to: returnTo })
      return
    }

    const navigateProps: Parameters<typeof navigate>[0] =
      mode === 'add'
        ? {
            to: `${resourceDetails}`,
            hash: 'files',
          }
        : {
            to: `${resourceDetails}/files/${fileId}`,
          }

    navigate(navigateProps)
  }

  const steppers: StepperDataProps[] = [
    {
      label: '',
      component: (
        <MutateStep
          file={file}
          resourceType={resourceType}
        />
      ),
      validateFields: ['entry_kind', 'key', 'value'],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm<FormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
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

export { FileForm }
