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
    'Variable added. A new deployment is required for your changes to take effect.',
  service:
    'Variable added. You need to restart or reload the service for your changes to take effect.',
} as const

interface CreateVariableFormProps {
  applicationId: string | undefined
  serviceId: string | undefined
  navigate: NavigateFn
}

function CreateVariableForm({
  applicationId,
  serviceId,
  navigate,
}: CreateVariableFormProps) {
  const parsedResource = isDefined(applicationId) ? 'application' : 'service'
  const variableSummaryPath = path.join(location.pathname, '..')

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null | undefined>(null)

  const { notifySuccess } = useNotifications()
  const { isCreating, create: createVariable } = useVariable()

  const submitForm: Parameters<
    typeof MutateVariableForm
  >[0]['submitForm'] = async (newData) => {
    const resourceId = {
      application: applicationId,
      service: serviceId,
    }
    createVariable(
      {
        resourceId: int(resourceId[parsedResource]),
        resourceType: parsedResource,
        target: newData.target.value,
        type: SdkModels.VariableType.Variable,
        key: newData?.key,
        value: newData?.value,
        hidden: false,
      },
      () => {
        notifySuccess(SUCCESS_MESSAGE[parsedResource])
        navigate(variableSummaryPath)
      },
      (error) => {
        setFormError(error)
      }
    )
  }

  return (
    <MutateVariableForm
      permission={`${parsedResource}:create`}
      resourceType={parsedResource}
      resourceId={applicationId ?? serviceId}
      submitForm={submitForm}
      onCancel={() => navigate(variableSummaryPath)}
      isSubmitting={isCreating}
      formError={formError}
    />
  )
}

export { CreateVariableForm }
