import React from 'react'
import { useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import { NavigateFn } from '@reach/router'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading, Label, Input } from 'src/components/Forms'
import { RowVariation } from 'src/components/Table/Loading'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { useNotifications } from 'src/hooks/notification'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import { ResourceLinksTable } from 'src/pages/Resources/Summary'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import int from 'src/utils/int'

type RemoveFormProps = {
  projectId: string
  collection: 'environments' | 'teams' | 'roles'
  collectionId: number
  resourceType?:
    | 'applications'
    | 'cronjobs'
    | 'daemons'
    | 'network-rules'
    | 'services'
    | 'ssh-keys'
    | 'members'
  resourceId?: number
  subResourceType?: 'variables' | 'ssl-certificates' | 'pipelines' | 'files'
  subResourceId?: number
  childSubResourceType?: 'steps'
  childSubResourceId: number
  navigate: NavigateFn
}

const RemoveForm = ({
  projectId,
  collection,
  collectionId,
  resourceType,
  resourceId,
  subResourceType,
  subResourceId,
  childSubResourceType,
  childSubResourceId,
  navigate,
}: RemoveFormProps) => {
  const currentResourceType = subResourceType || resourceType || collection
  const currentResourceId = subResourceId || resourceId || collectionId

  // NOTE: As the `useResourceLinkByLinkType` hook does not support all resources, it is necessary to validate this
  const resourceLinks =
    resourceType !== 'members' && resourceType !== undefined
      ? resourceType
      : null
  const subResourceLinks =
    subResourceType !== 'variables' &&
    subResourceType !== 'pipelines' &&
    subResourceType !== 'files' &&
    subResourceType !== undefined
      ? subResourceType
      : null
  const currentResourceLinks = subResourceLinks || resourceLinks
  const currentResourceLinkId = int(subResourceId || resourceId) ?? null

  const resources = useResource({
    resourceType: currentResourceType,
    resourceId: currentResourceId,
    teamId: collectionId,
  })
  const { data: resourceLinkData } = useResourceLinksByLinkType({
    resourceType: currentResourceLinks,
    resourceId: currentResourceLinkId,
    linkType: 'child',
    page: 1,
  })
  const {
    data: resourceData,
    remove,
    isError,
    isLoading,
  } = resources[childSubResourceType || currentResourceType]

  const { notifySuccess, notifyError } = useNotifications()
  const { handleSubmit, register, errors, setError, clearErrors, watch } =
    useForm()

  const pipelineStep: SdkModels.Step = resourceData?.steps?.find(
    (step: SdkModels.Step) => step.id === int(childSubResourceId)
  )
  const resourceName =
    pipelineStep?.name ||
    resourceData?.name ||
    resourceData?.key ||
    resourceData?.data.name
  // TODO: refactor this code once `resourceTypeHumanReadable` is returned on
  // API responses. See https://devopness.atlassian.net/browse/DVN-10013
  const resourceTypeHumanReadable = {
    applications: 'Application',
    cronjobs: 'Cron Job',
    daemons: 'Daemon',
    'network-rules': 'Network Rule',
    services: 'Service',
    'ssh-keys': 'SSH Key',
    variables: 'Variable',
    'ssl-certificates': 'SSL Certificate',
    files: 'Configuration File',
    pipelines: 'Pipeline',
    environments: 'Environment',
    teams: 'Team',
    roles: 'Role',
    members: 'Member',
    steps: 'Pipeline Step',
    servers: 'Server',
  } as const
  const resourceHumanReadable =
    resourceTypeHumanReadable[childSubResourceType || currentResourceType]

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
    const onError: OnError = (response) => {
      notifyError(response.message)
    }

    remove(
      {
        resourceId: currentResourceId,
        subResourceId: childSubResourceId || collectionId,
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

  return (
    <Container>
      <Text
        title={`Removing ${resourceHumanReadable}: ${resourceName}`}
        subTitle="It is important to remember that this action is definitive and there is no way to undo it."
      />
      <ConditionalComponent condition={!!resourceLinkData[0]}>
        <ResourceLinksTable
          linkType="child"
          resourceType={currentResourceLinks}
          resourceId={currentResourceLinkId}
          label="THESE LINKED RESOURCES WILL ALSO BE REMOVED"
          loadingTableSkeleton={[
            {
              name: 'THESE LINKED RESOURCES WILL ALSO BE REMOVED',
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
            `/projects/${projectId}/${collection}/${collectionId}/${resourceType}s/${resourceId}`
          }
          pathname={`/projects/${projectId}/${collection}/${collectionId}/${resourceType}/${resourceId}/linked-resources`}
        />
      </ConditionalComponent>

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

export default RemoveForm
