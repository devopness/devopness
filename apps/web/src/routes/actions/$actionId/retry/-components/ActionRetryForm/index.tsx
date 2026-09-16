import { useState } from 'react'
import { SdkModels, type SdkExceptions } from '@devopness/sdk-js'
import {
  Alert,
  Container,
  FormText as Text,
  FormLoading,
  MultiStepForm,
  type StepperDataProps,
} from '@devopness/ui-react'
import { useNavigate } from '@tanstack/react-router'
import { camelCase, startCase } from 'lodash'
import { FormProvider, useForm } from 'react-hook-form'
import NavigationLink from 'src/components/NavigationLink'
import { resourceTypeHumanReadable } from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import { useAction } from 'src/services/hooks/action'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

export interface ActionRetryFormProps {
  actionId: number
}

export function ActionRetryForm({ actionId }: ActionRetryFormProps) {
  const navigate = useNavigate()
  const { data: action, isLoading, retryAction } = useAction(actionId)
  const { triggerNotification, notifyResponseErrors } = useNotifications()
  const formMethods = useForm()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [retryError, setRetryError] =
    useState<SdkExceptions.ErrorResponseData | null>(null)

  const handleConfirmRetry = async () => {
    setIsSubmitting(true)
    setRetryError(null)

    await retryAction(
      { id: actionId },
      ({ data }) => {
        setIsSubmitting(false)
        triggerNotification({
          resourceType: 'action',
          operation: 'retry',
        })
        if (data?.id) {
          navigate({ to: `/actions/${data.id}` })
        }
      },
      (error) => {
        setIsSubmitting(false)
        setRetryError(error)
        notifyResponseErrors(error)
      }
    )
  }

  if (isLoading || !action) {
    return (
      <Container>
        <FormLoading />
      </Container>
    )
  }

  const targetResourcesList = (action.targets || [])
    .map((target) => {
      const type = target.resource_type
      const resourceData = target.resource_data
      const typePlural =
        type === 'cron_job' ? 'cronjobs' : `${type}s`.replaceAll('_', '-')
      const projectId = action.project?.id
      const environmentId = action.environment?.id

      if (!projectId) return null

      const urlParts: any[] = ['/projects', String(projectId)]
      if (environmentId) {
        urlParts.push('environments', String(environmentId))
      }
      urlParts.push(typePlural, String(resourceData?.id))

      const serializedData = resourceData as any
      const name =
        serializedData.name || serializedData.hostname || serializedData.id

      const labelText =
        (resourceTypeHumanReadable as any)[camelCase(type)] || startCase(type)

      return (
        <li key={serializedData.id}>
          <span style={{ fontFamily: 'Roboto' }}>{labelText}: </span>
          <NavigationLink
            style={{ display: 'inline-flex' }}
            to={joinPaths(urlParts as any)}
          >
            {name}
          </NavigationLink>
        </li>
      )
    })
    .filter(isDefined)

  const steppersData: StepperDataProps[] = [
    {
      label: 'Confirm Retry',
      validateFields: [],
      component: (
        <>
          <Text
            title={`Retry "${action.type_human_readable} ${action.resource.type_human_readable}"`}
            subTitle={
              <>
                Retry the action{' '}
                <NavigationLink
                  style={{ display: 'inline-flex' }}
                  to={`/actions/${action.id}`}
                >
                  #{action.id}
                </NavigationLink>
                {''}
                &quot;
                {action.type_human_readable}{' '}
                {action.resource.type_human_readable}
                &quot; ({action.status_human_readable}) in:
              </>
            }
          />

          <div style={{ fontSize: '13px', lineHeight: 1.5 }}>
            {targetResourcesList.length > 0 ? (
              <ul style={{ paddingLeft: '20px', marginTop: '8px' }}>
                {targetResourcesList}
              </ul>
            ) : (
              ' —'
            )}
          </div>

          <Alert
            noPadding
            type="warning"
            alertDescription={
              <>
                The new action will use the same settings and target the same
                resources as the original.
                <br />
                Are you sure you want to proceed?
              </>
            }
          />
        </>
      ),
    },
  ]

  return (
    <Container shouldRemoveTopMargin>
      <FormProvider {...formMethods}>
        <MultiStepForm
          getValues={formMethods.getValues}
          trigger={formMethods.trigger}
          setError={formMethods.setError}
          errors={formMethods.formState.errors}
          clearErrors={formMethods.clearErrors}
          handleSubmit={formMethods.handleSubmit}
          steppersData={steppersData}
          onSubmit={handleConfirmRetry}
          onCancel={() => navigate({ to: `/actions/${actionId}` })}
          submitting={isSubmitting}
          disabledConfirm={action.status === SdkModels.ActionStatus.Pending}
          error={retryError}
          confirmButton={{
            value: 'Retry Action',
          }}
        />
      </FormProvider>
    </Container>
  )
}
