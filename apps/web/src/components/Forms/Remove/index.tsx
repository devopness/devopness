import React from 'react'
import { useForm } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading, Label, Input } from 'src/components/Forms'
import { RowVariation } from 'src/components/Table/Loading'
import type { ResourceTypesInApp } from 'src/constants/resourceTypes'
import { resourceTypeHumanReadable } from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import type { LinkedResourceTable } from 'src/pages/Resources/Summary'
import { ResourceLinksTable } from 'src/pages/Resources/Summary'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'
import { isResourceType, getResourceName } from 'src/utils/resourceType'
import { isDefined } from 'src/utils/type-guards'

type RemoveFormProps = {
  projectId: string
  collection: 'teams' | 'roles'
  collectionId: number
  resourceType?:
    | 'applications'
    | 'cronjobs'
    | 'daemons'
    | 'network-rules'
    | 'services'
    | 'ssh-keys'
    | 'members'
    | 'team-memberships'
    | 'networks'
  resourceId?: number
  subResourceType?:
    | 'variables'
    | 'ssl-certificates'
    | 'pipelines'
    | 'files'
    | 'subnets'
  subResourceId?: number
  childSubResourceType?: 'pipelines' | 'steps'
  childSubResourceId?: number
  subChildSubResourceType?: 'steps'
  subChildSubResourceId?: number
  navigate: NavigateFn
}

function getPipelineStep({
  stepId,
  resources,
  resourceType,
}: {
  stepId: number | undefined
  resourceType: ResourceTypesInApp | 'steps'
  resources: ReturnType<typeof useResource>
}) {
  if (!isDefined(stepId)) return undefined
  if (!isResourceType('pipelines')(resourceType)) return undefined
  if (!isDefined(resources)) return undefined

  return resources['pipelines']?.data?.steps.find(
    (step: SdkModels.Step) => step.id === stepId
  )
}

export default function RemoveForm({
  projectId,
  collection,
  collectionId,
  resourceType,
  resourceId,
  subResourceType,
  subResourceId,
  childSubResourceType,
  childSubResourceId,
  subChildSubResourceType,
  subChildSubResourceId,
  navigate,
}: RemoveFormProps) {
  const currentResourceType =
    childSubResourceType === 'pipelines'
      ? 'pipelines'
      : subResourceType || resourceType || collection
  const currentResourceId =
    childSubResourceType === 'pipelines'
      ? childSubResourceId
      : subResourceId || resourceId || collectionId

  const resources = useResource({
    resourceType: currentResourceType,
    resourceId: currentResourceId,
    teamId: collectionId,
  })
  const { data: resourceLinkData, isLoading: isLoadingResourceLinks } =
    useResourceLinksByLinkType({
      resourceType,
      resourceId: int(currentResourceId),
      linkType: 'child',
      page: 1,
    })
  const resourceTypeFromParams =
    subChildSubResourceType || childSubResourceType || currentResourceType
  const {
    data: resourceData,
    remove,
    isError,
    isLoading: isLoadingResourceType,
  } = resources[resourceTypeFromParams]

  const { notifySuccess, notifyError } = useNotifications()
  const { handleSubmit, register, errors, setError, clearErrors, watch } =
    useForm()
  const isLoading = isLoadingResourceType || isLoadingResourceLinks

  const pipelineStepIdFromParams = int(
    subChildSubResourceId || childSubResourceId
  )

  const pipelineStep = getPipelineStep({
    resources,
    resourceType: resourceTypeFromParams,
    stepId: pipelineStepIdFromParams,
  })
  const resourceName = pipelineStep?.name || getResourceName(resourceData)

  const resourceHumanReadable =
    resourceTypeHumanReadable[resourceTypeFromParams]

  const onSubmit = () => {
    type OnSuccess = NonNullable<Parameters<typeof remove>['1']>
    type OnError = NonNullable<Parameters<typeof remove>['2']>

    if (resourceName !== watch('resourceName') && !!resourceLinkData[0]) {
      setError('resourceName', {
        type: 'manual',
        message: `Incorrect resource name. Please check your spelling and capitalization.`,
      })
      return
    }

    const onSuccess: OnSuccess = (response) => {
      const actionId = response?.actionId

      notifySuccess(`${resourceHumanReadable}: ${resourceName} removed`)
      if (actionId) navigate(`/actions/${actionId}`)
      else navigate('../..')
    }
    const onError: OnError = (response: any) => {
      notifyError(response.message)
    }

    remove(
      {
        resourceId: Number(currentResourceId),
        subResourceId:
          subChildSubResourceId || childSubResourceId || collectionId,
        environmentId: collectionId,
      },
      onSuccess,
      onError
    )
  }

  const onSubmitError = () => {
    if (resourceName === watch('resourceName')) clearErrors('resourceName')
    onSubmit()
  }

  if (isError) return <NotFound subject="resource not found" />

  if (isLoading)
    return (
      <Container>
        <Loading />
      </Container>
    )

  const linkedResourceTables: LinkedResourceTable[] = [
    {
      label: 'THESE LINKED RESOURCES WILL ALSO BE REMOVED',
      operation: 'removed',
      shouldRenderWithEmptyData: true,
      baseUrl: `/projects/${projectId}/${collection}/${collectionId}/`,
    },
    {
      label: 'THESE LINKED RESOURCES WILL ALSO BE UNLINKED',
      operation: 'unlinked',
      shouldRenderWithEmptyData: false,
      baseUrl: `/projects/${projectId}/${collection}/${collectionId}/`,
    },
  ]

  return (
    <Container>
      <Text
        title={`Removing ${resourceHumanReadable}: ${resourceName}`}
        subTitle="It is important to remember that this action is definitive and there is no way to undo it."
      />

      {linkedResourceTables.map(
        ({ label, operation, shouldRenderWithEmptyData, baseUrl }) => (
          <ResourceLinksTable
            key={label}
            linkType="child"
            resourceType={resourceType}
            resourceId={int(currentResourceId)}
            label={label}
            loadingTableSkeleton={[
              {
                name: label,
                rowVariation: RowVariation.BAR_EFFECT,
              },
              { name: 'TYPE', rowVariation: RowVariation.BAR_EFFECT },
              {
                name: '',
                rowVariation: RowVariation.ONE_BUTTON_EFFECT,
                alignEnd: true,
              },
            ]}
            formatResourceUrl={({ resourceId, resourceType }) =>
              path.join(baseUrl, resourceType, resourceId)
            }
            pathname={path.join(
              baseUrl,
              String(resourceType),
              String(resourceId),
              'linked-resources'
            )}
            operation={operation}
            shouldRenderWithEmptyData={shouldRenderWithEmptyData}
          />
        )
      )}

      <form onSubmit={handleSubmit(onSubmit, onSubmitError)}>
        <ConditionalComponent condition={!!resourceLinkData[0]}>
          <Label
            value={
              <>
                Type <strong>{resourceName}</strong> in the input below to allow
                this removal
              </>
            }
          />
          <Input
            name="resourceName"
            type="resourceName"
            error={errors?.resourceName}
            inputref={register({ required: true })}
          />
        </ConditionalComponent>
        <ButtonsGrid>
          <Button
            key="cancel"
            type="button"
            onClick={() => navigate('../')}
            buttonType={ButtonType.OutlinedSecondary}
          >
            Cancel
          </Button>
          <Button
            key="submit"
            type="submit"
            buttonType={ButtonType.OutlinedSecondary}
            color="#FFFFFF"
            backgroundColor="#FF6666"
            borderColor="#FFFFFF"
          >
            Remove
          </Button>
        </ButtonsGrid>
      </form>
    </Container>
  )
}
