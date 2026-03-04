import { useState } from 'react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form'
import { Container } from 'src/components/Forms'
import type { StepperDataProps } from 'src/components/Forms/Steppers'
import Steppers from 'src/components/Forms/Steppers'
import { useNotifications } from 'src/hooks/notification'
import { useOrganization } from 'src/services/hooks/organizations'

import { FormStep } from './FormStep'

interface FormProps {
  name: string
}

function Form({ userName }: { userName: string }) {
  const navigate = useNavigate()
  const urlSearchParams = new URL(location.href).searchParams
  const returnTo = urlSearchParams.get('returnTo')

  const { triggerNotification } = useNotifications()

  const [
    formError,
    setFormError,
  ] = useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<FormProps>({
    mode: 'onChange',
  })

  const { create, isMutating: submitting } = useOrganization()

  const onSubmit = (organization: FormProps) => {
    const organizationCreate = {
      name: organization.name,
    }

    const onSuccess: Parameters<typeof create>[1] = (response) => {
      triggerNotification({
        resourceType: 'organization',
        operation: 'add',
      })

      if (returnTo) {
        navigate({
          to: returnTo,
          search: { 'organization-id': response.data.id },
        })
        return
      }

      navigate({
        to: `/@{$urlSlug}/projects`,
        params: { urlSlug: response.data.url_slug },
      })
    }

    const onError: Parameters<typeof create>[2] = (err) => {
      setFormError(err)
    }

    create(organizationCreate, onSuccess, onError)
  }

  const navigateToOrganizations = () => {
    if (returnTo) {
      navigate({ to: returnTo })
      return
    }

    navigate({
      to: `/organizations`,
    })
  }

  const steppers: StepperDataProps<FormProps>[] = [
    {
      label: 'Organization',
      component: <FormStep userName={userName} />,
      validateFields: [
        'name',
      ],
    },
  ]

  return (
    <Container noTopMargin>
      <FormProvider {...useFormMethods}>
        <Steppers<FormProps>
          useFormMethods={useFormMethods}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={navigateToOrganizations}
          submitting={submitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { Form }
export type { FormProps }
