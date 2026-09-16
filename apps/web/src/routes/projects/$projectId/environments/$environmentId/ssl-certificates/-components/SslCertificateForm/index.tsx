import React, { useState } from 'react'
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
import { useNotifications } from 'src/hooks/notification'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useSslCertificate } from 'src/services/hooks/sslCertificate'
import int from 'src/utils/int'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'

type SslCertificateFormData = DetailsStepFormData

type SslCertificateFormProps = {
  projectId: number
  environmentId: number
}

function SslCertificateForm({
  projectId,
  environmentId,
}: SslCertificateFormProps) {
  const navigate = useNavigate()
  const virtualHostId = int(
    new URL(window.location.href).searchParams.get('virtual-host-id')
  )
  const pathToRedirect = isDefined(virtualHostId)
    ? `/projects/${projectId}/environments/${environmentId}/virtual-hosts/${virtualHostId}`
    : `/projects/${projectId}/environments/${environmentId}/ssl-certificates`
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions({ environmentId })
  const { triggerNotification } = useNotifications()

  const { create, isSubmitting } = useSslCertificate(undefined)
  const [formError, setFormError] = useState<
    SdkExceptions.ApiError<unknown> | null | undefined
  >(null)
  const useFormMethods = useForm<SslCertificateFormData>()

  const submitForm: SubmitHandler<SslCertificateFormData> = (formData) => {
    if (formData.virtualHost.value === 'redirect') return

    create(
      {
        environmentId,
        virtual_host_id: formData.virtualHost.value,
        issuer: formData.issuer.value,
        type: SdkModels.SslCertificateType.SingleDomain,
        validation_level: SdkModels.SslCertificateValidationLevel.DV,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'ssl-certificate',
          operation: 'add',
        })

        if (isDefined(virtualHostId)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/virtual-hosts/${virtualHostId}`,
          })
          return
        }

        if (isDefined(data?.id)) {
          navigate({
            to: `/projects/${projectId}/environments/${environmentId}/ssl-certificates/${data.id}`,
          })
          return
        }

        navigate({
          to: `/projects/${projectId}/environments/${environmentId}/ssl-certificates`,
        })
      },
      (error) => setFormError(error)
    )
  }

  const onCancel = () => navigate({ to: pathToRedirect })

  if (isLoadingUserPermissions) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const mutatePermission =
    'ssl-certificate:create' as const satisfies Permission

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

  const steppers: StepperDataProps[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          projectId={projectId}
          environmentId={environmentId}
        />
      ),
      validateFields: ['virtualHost', 'issuer'],
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider<SslCertificateFormData> {...useFormMethods}>
        <MultiStepForm<SslCertificateFormData>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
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

export type { SslCertificateFormData }
export { SslCertificateForm }
