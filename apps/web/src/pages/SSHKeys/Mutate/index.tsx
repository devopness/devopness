import React, { useState } from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm, FormProvider } from 'react-hook-form'

import type { SdkExceptions } from '@devopness/sdk-js'
import { useParams } from '@reach/router'

import type { BuildingStepFormData } from './BuildingStep'
import { BuildingStep } from './BuildingStep'
import { Container, Loading } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import type { RouteParams } from 'src/constants/routes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import useSshKey from 'src/services/hooks/sshKey'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type MutateSshKeyFormData = BuildingStepFormData

type MutateSshKeyParams = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'sshKeyId'
>

function MutateSshKey() {
  const urlSearchParams = new URL(location.href).searchParams
  const linkedResourceType = urlSearchParams.get('linked-resource-type')
  const linkedResourceId = int(urlSearchParams.get('linked-resource-id'))

  const params = useParams<MutateSshKeyParams>()
  const isEditRoute = isDefined(params.sshKeyId)
  const sshKeyId = int(params.sshKeyId)
  const { navigate } = useLocation()

  const [
    errors,
    setErrors,
  ] = useState<SdkExceptions.ErrorResponseData | undefined>(undefined)
  const { triggerNotification } = useNotifications()
  const useFormMethods = useForm<MutateSshKeyFormData>({
    mode: 'onBlur',
  })

  const {
    data: sshKey,
    create,
    update,
    isMutating,
    isLoading: isLoadingSshKey,
  } = useSshKey(sshKeyId, {
    onSuccess: ({ data }) => {
      // Keep user input, instead of
      // overriding with daemon data
      if (useFormMethods.formState.isDirty) return

      useFormMethods.reset(data)
    },
  })

  const returnToSshKey = () =>
    navigate(
      joinPaths([
        location.pathname as `/projects/:projectId/environments/:environmentId/ssh-keys/${'add' | ':sshKeyId/edit'}`,
        '../',
      ])
    )

  const onSubmit: SubmitHandler<MutateSshKeyFormData> = (data) => {
    const mutate = isEditRoute ? update : create

    mutate(
      {
        id: sshKeyId,
        environmentId: int(params.environmentId),
        ...data,
        linked_resources:
          isDefined(linkedResourceType) && isDefined(linkedResourceId)
            ? [
                {
                  resource_type: linkedResourceType,
                  resource_id: linkedResourceId,
                },
              ]
            : undefined,
      },
      ({ data }) => {
        triggerNotification({
          resourceType: 'ssh-key',
          operation: isEditRoute ? 'edit' : 'add',
        })

        if (
          !isEditRoute &&
          isDefined(linkedResourceType) &&
          isDefined(linkedResourceId)
        ) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/ssh-keys/add',
              '../..',
              `${linkedResourceType}s` as ':resourceType',
              String(linkedResourceId) as ':resourceId',
              '#ssh-keys',
            ])
          )
          return
        }

        if (isDefined(data?.id)) {
          navigate(
            joinPaths([
              location.pathname as '/projects/:id/environments/:id/ssh-keys/add',
              '../',
              String(data.id) as ':resourceId',
            ])
          )
          return
        }

        navigate(
          joinPaths([
            location.pathname as `/projects/:id/environments/:id/ssh-keys/${':id/edit' | 'add'}`,
            '../',
          ])
        )
      },
      (err) => setErrors(err)
    )
  }

  const onCancel = () => returnToSshKey()

  const steppers: StepperDataProps<MutateSshKeyFormData>[] = [
    {
      label: 'Building',
      component: <BuildingStep sshKey={sshKey} />,
      validateFields: [
        'name',
        'public_key',
      ],
    },
  ]

  const isLoading = isEditRoute && isLoadingSshKey

  if (isLoading)
    return (
      <Container>
        <Loading />
      </Container>
    )

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<MutateSshKeyFormData>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={isMutating}
          error={errors}
        />
      </FormProvider>
    </Container>
  )
}

export { MutateSshKey }
