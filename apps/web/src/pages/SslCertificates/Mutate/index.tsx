import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import type { SdkExceptions } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { DetailsStepFormData } from './DetailsStep'
import { DetailsStep } from './DetailsStep'
import { Container, Loading, Steppers } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import type { Permission } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useSslCertificate } from 'src/services/hooks/sslCertificate'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { isDefined } from 'src/utils/type-guards'

type MutateSslCertificateFormData = DetailsStepFormData
type MutateSslCertificatePageProps = Pick<RouteParams, 'environmentId'>

function MutateSslCertificate() {
  const { environmentId } = useParams<MutateSslCertificatePageProps>()
  const { location, navigate } = useLocation()
  const virtualHostId = int(
    new URL(location.href).searchParams.get('virtual-host-id')
  )
  const pathToRedirect = isDefined(virtualHostId)
    ? joinPaths([
        location.pathname as '/projects/:id/environments/:id/ssl-certificates/add',
        '../..',
        'virtual-hosts',
        String(virtualHostId) as ':resourceId',
      ])
    : joinPaths([
        location.pathname as '/projects/:id/environments/:id/ssl-certificates/add',
        '../',
      ])
  const { isUserAllowedTo, isLoading: isLoadingUserPermissions } =
    useUserPermissions()
  const { triggerNotification } = useNotifications()

  const { create, isSubmitting } = useSslCertificate(undefined)
  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ApiError<unknown> | null | undefined>(null)
  const useFormMethods = useForm<MutateSslCertificateFormData>()

  const submitForm: SubmitHandler<MutateSslCertificateFormData> = (
    formData
  ) => {
    if (formData.virtualHost.value === 'redirect') return

    create(
      {
        environmentId: int(environmentId),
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
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/ssl-certificates/add',
              '../..',
              'virtual-hosts',
              String(virtualHostId) as ':resourceId',
            ])
          )
          return
        }

        if (isDefined(data?.id)) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/ssl-certificates/add',
              '../',
              String(data.id) as ':resourceId',
            ])
          )
          return
        }

        navigate(
          joinPaths([
            location.pathname as '/projects/:id/environments/:id/ssl-certificates/add',
            '../',
          ])
        )
      },
      (error) => setFormError(error)
    )
  }

  const onCancel = () => navigate(pathToRedirect)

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

  const steppers: StepperDataProps<MutateSslCertificateFormData>[] = [
    {
      label: 'Details',
      component: <DetailsStep environmentId={environmentId} />,
      validateFields: [
        'virtualHost',
        'issuer',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider<MutateSslCertificateFormData> {...useFormMethods}>
        <Steppers<MutateSslCertificateFormData>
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

export { MutateSslCertificate }
