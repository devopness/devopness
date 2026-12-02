import { useEffect, useState } from 'react'
import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import {
  Container,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { useNotifications } from 'src/hooks/notification'
import { useOrganization } from 'src/services/hooks/organizations'

import { FormStep } from './FormStep'
import { ReviewStep } from './ReviewStep'

interface FormProps {
  name: string
  urlSlug?: string
}

interface OrganizationFormProps {
  userName?: string
  urlSlug?: string
  mode: 'add' | 'edit'
}

function OrganizationForm({ userName, urlSlug, mode }: OrganizationFormProps) {
  const isEditMode = mode === 'edit'
  const navigate = useNavigate()
  const urlSearchParams = new URL(location.href).searchParams
  const returnTo = urlSearchParams.get('returnTo')

  const { triggerNotification } = useNotifications()

  const [formError, setFormError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const useFormMethods = useForm<FormProps>({
    mode: 'onChange',
  })

  const {
    create,
    update,
    data: organization,
    isLoading,
    isMutating: submitting,
  } = useOrganization(
    isEditMode
      ? {
          organizationId: urlSlug,
        }
      : undefined
  )

  const { setValue } = useFormMethods

  // Pre-populate form in edit mode
  useEffect(() => {
    if (isEditMode && organization) {
      setValue('name', organization.name)
      setValue('urlSlug', organization.url_slug)
    }
  }, [isEditMode, organization, setValue])

  const onSubmit = (formData: FormProps) => {
    if (isEditMode && urlSlug) {
      const onSuccess: Parameters<typeof update>[1] = () => {
        triggerNotification({
          resourceType: 'organization',
          operation: 'edit',
        })

        // If URL slug changed, navigate to new slug
        const newSlug = formData.urlSlug || urlSlug
        navigate({
          to: '/@{$urlSlug}',
          params: { urlSlug: newSlug },
        })
      }

      const onError: Parameters<typeof update>[2] = (err) => {
        setFormError(err)
      }

      update(
        {
          organizationId: urlSlug,
          name: formData.name,
          urlSlug: formData.urlSlug || urlSlug,
        },
        onSuccess,
        onError
      )
    } else {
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

      create(
        {
          name: formData.name,
        },
        onSuccess,
        onError
      )
    }
  }

  const onCancel = () => {
    if (isEditMode && urlSlug) {
      navigate({ to: '/@{$urlSlug}', params: { urlSlug } })
      return
    }

    if (returnTo) {
      navigate({ to: returnTo })
      return
    }

    navigate({
      to: `/organizations`,
    })
  }

  const steppers: StepperDataProps[] = isEditMode
    ? [
        {
          label: 'Details',
          component: (
            <FormStep
              userName={userName}
              mode={mode}
            />
          ),
          validateFields: mode === 'edit' ? ['name', 'urlSlug'] : ['name'],
        },
        {
          label: 'Review',
          component: <ReviewStep originalUrlSlug={organization?.url_slug} />,
          validateFields: [],
        },
      ]
    : // In add mode, we only have one step, so we can skip the review step and directly
      // show the form step with the submit button
      [
        {
          label: 'Organization',
          component: (
            <FormStep
              userName={userName}
              mode={mode}
            />
          ),
          validateFields: ['name'],
        },
      ]

  if (isEditMode && isLoading) {
    return (
      <Container shouldRemoveTopMargin>
        <div>Loading...</div>
      </Container>
    )
  }

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...useFormMethods}>
        <MultiStepForm<FormProps>
          getValues={useFormMethods.getValues}
          trigger={useFormMethods.trigger}
          setError={useFormMethods.setError}
          errors={useFormMethods.formState.errors}
          clearErrors={useFormMethods.clearErrors}
          handleSubmit={useFormMethods.handleSubmit}
          steppersData={steppers}
          onSubmit={onSubmit}
          onCancel={onCancel}
          submitting={submitting}
          error={formError}
        />
      </FormProvider>
    </Container>
  )
}

export { OrganizationForm }
export type { FormProps, OrganizationFormProps }
