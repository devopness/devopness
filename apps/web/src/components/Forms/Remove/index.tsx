import React from 'react'
import { useForm } from 'react-hook-form'

import { SdkModels } from '@devopness/sdk-js'
import { NavigateFn } from '@reach/router'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading, Label, Input } from 'src/components/Forms'
import { RowVariation } from 'src/components/Table/Loading'
import { ResourceTypes } from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { useNotifications } from 'src/hooks/notification'
import NotFound from 'src/pages/404'
import { ResourceLinksTable } from 'src/pages/Resources/Summary'
import useApplication from 'src/services/hooks/application'
import useConfigFile from 'src/services/hooks/configFile'
import useCronJob from 'src/services/hooks/cronJob'
import useDaemon from 'src/services/hooks/daemon'
import useEnvironment from 'src/services/hooks/environment'
import useNetworkRule from 'src/services/hooks/networkRule'
import usePipeline from 'src/services/hooks/pipeline'
import useResourceLinksByLinkType from 'src/services/hooks/resourceLinksByLinkType'
import useRole from 'src/services/hooks/role'
import useService from 'src/services/hooks/service'
import useSshKey from 'src/services/hooks/sshKey'
import { useSslCertificate } from 'src/services/hooks/sslCertificate/sslCertificate'
import useTeam from 'src/services/hooks/team'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
import useVariable from 'src/services/hooks/variable'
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

  const resources = useResource(
    currentResourceType,
    currentResourceId,
    collectionId
  )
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
          loadingLabel={[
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

type UseResourceType = {
  resourceType: NonNullable<
    | RemoveFormProps['resourceType']
    | RemoveFormProps['subResourceType']
    | RemoveFormProps['collection']
    | RemoveFormProps['childSubResourceType']
  >
  resourceId: RemoveFormProps['resourceId'] &
    RemoveFormProps['subResourceId'] &
    RemoveFormProps['collectionId'] &
    RemoveFormProps['childSubResourceId']
  teamId: number
}
const useResource = (
  resourceType: UseResourceType['resourceType'],
  resourceId: UseResourceType['resourceId'],
  teamId: UseResourceType['teamId']
) => {
  const checkResourceId = (
    resourceName: string,
    expectedResource: string,
    resourceId: number
  ) => {
    return resourceName === expectedResource ? resourceId : undefined
  }

  const applicationHook = useApplication(
    checkResourceId(resourceType, ResourceTypes.applications, resourceId)
  )
  const cronjobHook = useCronJob(
    checkResourceId(resourceType, ResourceTypes.cronjobs, resourceId)
  )
  const daemonsHook = useDaemon(
    checkResourceId(resourceType, ResourceTypes.daemons, resourceId)
  )
  const networkRulesHook = useNetworkRule(
    checkResourceId(resourceType, ResourceTypes['network-rules'], resourceId)
  )
  const servicesHook = useService(
    checkResourceId(resourceType, ResourceTypes.services, resourceId)
  )
  const sshKeysHook = useSshKey(
    checkResourceId(resourceType, ResourceTypes['ssh-keys'], resourceId)
  )
  const variablesHook = useVariable(
    checkResourceId(resourceType, ResourceTypes.variables, resourceId)
  )
  const sslCertificatesHook = useSslCertificate(
    checkResourceId(resourceType, ResourceTypes['ssl-certificates'], resourceId)
  )
  const filesHook = useConfigFile(
    checkResourceId(resourceType, ResourceTypes.files, resourceId)
  )
  const pipelinesHook = usePipeline(
    checkResourceId(resourceType, ResourceTypes.pipelines, resourceId)
  )
  const environmentsHook = useEnvironment(
    checkResourceId(resourceType, ResourceTypes.environments, resourceId)
  )
  const teamsHook = useTeam(
    checkResourceId(resourceType, ResourceTypes.teams, resourceId)
  )
  const rolesHook = useRole(
    checkResourceId(resourceType, ResourceTypes.roles, resourceId)
  )
  const membersHook = useTeamMember(
    teamId,
    checkResourceId(resourceType, ResourceTypes.members, resourceId)
  )

  return {
    [ResourceTypes.applications]: applicationHook,
    [ResourceTypes.cronjobs]: cronjobHook,
    [ResourceTypes.daemons]: daemonsHook,
    [ResourceTypes['network-rules']]: networkRulesHook,
    [ResourceTypes.services]: servicesHook,
    [ResourceTypes['ssh-keys']]: sshKeysHook,
    [ResourceTypes.variables]: variablesHook,
    [ResourceTypes['ssl-certificates']]: sslCertificatesHook,
    [ResourceTypes.files]: filesHook,
    [ResourceTypes.pipelines]: pipelinesHook,
    [ResourceTypes.environments]: environmentsHook,
    [ResourceTypes.teams]: teamsHook,
    [ResourceTypes.roles]: rolesHook,
    [ResourceTypes.members]: membersHook,
    [ResourceTypes.pipelineSteps]: {
      ...pipelinesHook,
      remove: pipelinesHook.deleteStep,
    },
  }
}

export default RemoveForm
