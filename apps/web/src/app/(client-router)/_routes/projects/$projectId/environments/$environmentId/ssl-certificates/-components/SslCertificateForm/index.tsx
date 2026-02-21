import React, { useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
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
  const { location } = useLocation()
  const virtualHostId = int(
    new URL(location.href).searchParams.get('virtual-host-id')
  )
  const pathToRedirect = isDefined(virtualHostId)
    ? `/projects/${projectId}/environments/${environmentId}/virtual-hosts/${virtualHostId}`
    : `/projects/${projectId}/environments/${environmentId}/ssl-certificates`
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions({ environmentId })
  const { triggerNotification } = useNotifications()

  const { create, isSubmitting } = useSslCertificate(undefined)
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ApiError<unknown> | null | undefined>(null)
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
        <Loading />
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

  const steppers: StepperDataProps<SslCertificateFormData>[] = [
    {
      label: 'Details',
      component: (
        <DetailsStep
          projectId={projectId}
          environmentId={environmentId}
        />
      ),
      validateFields: [
        'virtualHost',
        'issuer',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider<SslCertificateFormData> {...useFormMethods}>
        <Steppers<SslCertificateFormData>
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

export type { SslCertificateFormData }
export { SslCertificateForm }
