import React, { useState } from 'react'

import type { SdkExceptions } from '@devopness/sdk-js'
import { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import { useNotifications } from 'src/hooks/notification'
import { MutateVariableForm } from 'src/pages/Variables/Mutate'
import useVariable from 'src/services/hooks/variable'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

const SUCCESS_MESSAGE = {
  application:
    'Variable updated. A new deployment is required for your changes to take effect.',
  service:
    'Variable updated. You need to restart or reload the service for your changes to take effect.',
} as const

interface EditVariableFormProps {
  applicationId: string
  serviceId: string
  variableId: string
  navigate: NavigateFn
}

function EditVariableForm({
  applicationId,
  serviceId,
  variableId,
  navigate,
}: EditVariableFormProps) {
  const parsedResource = isDefined(applicationId) ? 'application' : 'service'
  const variableDetailsPath = path.join(location.pathname, '..')

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const { notifySuccess } = useNotifications()
  const {
    data: variable,
    update,
    isUpdating,
    isLoading,
  } = useVariable(int(variableId), { revalidateOnFocus: false })

  const submitForm: Parameters<
    typeof MutateVariableForm
  >[0]['submitForm'] = async (newData) => {
    update(
      {
        variableId: int(variable?.id ?? variableId),
        variableUpdate: {
          id: variable?.id!,
          target: newData?.target?.value,
          type: variable?.type ?? SdkModels.VariableType.Variable,
          key: newData?.key,
          value: newData?.value,
          hidden: false,
        },
      },
      () => {
        notifySuccess(SUCCESS_MESSAGE[parsedResource])
        navigate(variableDetailsPath)
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  return (
    <MutateVariableForm
      permission={`${parsedResource}:update`}
      resourceType={parsedResource}
      resourceId={applicationId ?? serviceId}
      submitForm={submitForm}
      onCancel={() => navigate(variableDetailsPath)}
      isLoading={isLoading}
      isSubmitting={isUpdating}
      formError={formError}
      variable={variable}
    />
  )
}

export { EditVariableForm }
