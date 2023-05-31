import React, { useEffect, useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'

import { NavigateFn } from '@reach/router'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading, Label, Select } from 'src/components/Forms'
import { OptionProps } from 'src/components/Forms/Select'
import {
  ResourceTypeInAppToResourceTypeInApiMapper,
  ResourceTypesInApp,
} from 'src/constants/resourceTypes'
import { useNotifications } from 'src/hooks/notification'
import useLocation from 'src/hooks/useLocation'
import { useResource } from 'src/hooks/useResource'
import NotFound from 'src/pages/404'
import { useEnvironments } from 'src/redux/environments'
import useLinkResource from 'src/services/hooks/linkResources'

type RemoveFormProps = {
  resourceType: ResourceTypesInApp
  resourceId: number
  navigate: NavigateFn
}

type FormValues = {
  server: {
    value: number
    label: string
  }
}

const LinkResourceForm = ({
  resourceType,
  resourceId,
  navigate,
}: RemoveFormProps) => {
  const resources = useResource({
    resourceType: resourceType,
    resourceId: resourceId,
  })
  const { data: resourceData, isError, isLoading } = resources[resourceType]

  const { notifySuccess, notifyError } = useNotifications()
  const { handleSubmit, control, formState } = useForm<FormValues>({
    mode: 'onBlur',
  })
  const [serverOptions, setServerSelectData] = useState<
    OptionProps[] | undefined
  >(undefined)
  const { openedEnvironment } = useEnvironments()
  const { create: createLinkBetweenResources, isCreating } = useLinkResource()
  const { location } = useLocation()
  const previous_pathname = location.state?.previous_pathname ?? '../'

  useEffect(() => {
    if (openedEnvironment.data && openedEnvironment.data?.servers) {
      setServerSelectData(
        openedEnvironment.data.servers.map((relation) => ({
          label: relation.name,
          value: relation.id,
        }))
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openedEnvironment.data])

  const resourceName = resourceData?.name
  // TODO: refactor this code once `resourceTypeHumanReadable` is returned on
  // API responses. See https://devopness.atlassian.net/browse/DVN-10013
  const resourceTypeHumanReadable = {
    servers: 'Server',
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
  const resourceHumanReadable = resourceTypeHumanReadable[resourceType]

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const { value: serverId } = data.server
    createLinkBetweenResources(
      {
        resourceType: 'server',
        resourceId: serverId,
        childType: ResourceTypeInAppToResourceTypeInApiMapper[resourceType],
        childId: resourceId,
      },
      () => {
        notifySuccess(`Resource successfully linked`)
        navigate(previous_pathname)
      },
      (response) => {
        notifyError(response.message)
      }
    )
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
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title={`Link a new resource to ${resourceName}`}
          subTitle={`Choose a resource to link with ${resourceHumanReadable} - ${resourceName} using the provided form below`}
        />
        <Label value="Servers" />
        <Controller
          control={control}
          render={({ ref, ...controllerProps }) => (
            <Select
              inputref={ref}
              options={serverOptions ?? []}
              isLoading={serverOptions === undefined}
              error={formState.errors?.server}
              placeholder="Select a server"
              aria-label="Servers"
              {...controllerProps}
            />
          )}
          key="server"
          name="server"
          rules={{ required: true }}
          defaultValue={null}
        />
        <ButtonsGrid>
          <Button
            key="cancel"
            type="button"
            onClick={() => navigate(previous_pathname)}
            buttonType={ButtonType.OutlinedSecondary}
          >
            Cancel
          </Button>
          <Button
            key="submit"
            type="submit"
            disabled={
              isCreating || formState.isSubmitting || !!formState.errors?.server
            }
          >
            Link
          </Button>
        </ButtonsGrid>
      </form>
    </Container>
  )
}

export default LinkResourceForm
