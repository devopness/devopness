import React, { useMemo } from 'react'
import { useForm } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'

import { useStaticResourceType } from '@hooks/static'
import { useParams } from '@reach/router'
import path from 'path'

import { ButtonsGrid } from './styled'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading, Label, Input } from 'src/components/Forms'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import {
  resourceTypeHumanReadable as label,
  MAX_RESOURCES_PER_PAGE,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { ResourceName } from 'src/pages/Resources/Summary/utils'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import {
  useEnvironment,
  useEnvironments,
} from 'src/services/hooks/environments'
import { useServers } from 'src/services/hooks/servers'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

type ArchiveFormFields = {
  environmentName: string
}

type ArchiveFormParams = Pick<RouteParams, 'projectId' | 'environmentId'>

function ArchiveForm() {
  const { navigate } = useLocation()
  const params = useParams<ArchiveFormParams>()
  const { pagination } = usePagination({
    ignoreUrlParams: true,
  })
  const { data: staticServerResourceType } = useStaticResourceType('servers')
  const serverTypeHumanReadable =
    staticServerResourceType?.resource_type_human_readable ?? label.server
  const { triggerNotification, notifyError } = useNotifications()
  const { handleSubmit, register, errors, setError } =
    useForm<ArchiveFormFields>()
  const {
    data: environmentList,
    isError,
    isLoading,
  } = useEnvironments({
    projectId: int(params.projectId),
  })
  const {
    data: environment,
    archive,
    isArchiving,
    mutate,
  } = useEnvironment(int(params.environmentId))
  const { data: servers, isLoading: isLoadingServers } = useServers({
    environmentId: int(params.environmentId),
    perPage: MAX_RESOURCES_PER_PAGE,
  })
  const { location } = useLocation()
  const environmentPathname = joinPaths([
    location.pathname as '/projects/:projectId/environments/:environmentId/archive',
    '../',
  ])
  const environmentName = environment?.name ?? label.environment
  const shouldShowEnvironmentServersTable =
    !isLoadingServers && servers.length > 0
  const tableData = useMemo(
    () =>
      servers.map((server) => ({
        id: server.id,
        name: ResourceName({
          name: server.name,
          resourceType: `servers`,
          detailsPageUrl: joinPaths([
            environmentPathname,
            `servers` as const,
            String(server.id) as ':resourceId',
          ]),
        }),
        type: serverTypeHumanReadable,
      })) ?? [],
    [
      environmentPathname,
      servers,
      serverTypeHumanReadable,
    ]
  )

  const onSubmit: SubmitHandler<ArchiveFormFields> = async ({
    environmentName: inputName,
  }) => {
    if (inputName !== environmentName) {
      setError('environmentName', {
        type: 'validate',
        message: "input does not match the environment's name",
      })
      return
    }

    await archive(
      int(environment?.id),
      () => {
        triggerNotification({
          resourceType: 'environment',
          operation: 'archive',
        })
        mutate()
        navigate(path.join('..', '..'))
      },
      (error) => {
        const parsedError = parseApiError(error as Error)
        notifyError(parsedError.formError.apiMessage)
      }
    )
  }

  if (isError) {
    return <NotFound />
  }

  if (isLoading) {
    return (
      <Container>
        <Loading />
      </Container>
    )
  }

  return (
    <Container>
      <Text
        title={`Archive ${label.environment} ${environmentName}`}
        subTitle={`No linked resources will be deleted during the archiving process of an ${label.environment}; however, they will remain unavailable until the ${label.environment} is unarchived. It is strongly recommended to thoroughly review the listed cloud resources to avoid incurring unnecessary costs.`}
      />
      <ConditionalComponent condition={shouldShowEnvironmentServersTable}>
        <ResourceSummaryTable
          data={tableData}
          schema={[
            {
              name: 'name',
            },
            {
              name: 'type',
            },
          ]}
          isLoading={isLoadingServers}
          navigateCallback={() => {}}
          pageCount={1}
          pagination={pagination}
          tableWrapperProps={{
            height: 'min-content',
          }}
        />
      </ConditionalComponent>

      <ConditionalComponent condition={isDefined(environmentName)}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Label
            value={
              <>
                Type <strong>{environmentName}</strong> in the input below to
                allow this archive operation
              </>
            }
          />
          <Input
            name="environmentName"
            type="text"
            error={errors?.environmentName}
            inputref={register({
              required: true,
            })}
          />
          <ButtonsGrid>
            <Button
              key="cancel"
              type="button"
              onClick={() =>
                navigate(location.state?.previous_pathname ?? '..')
              }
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
              disabled={isArchiving}
            >
              Archive
            </Button>
          </ButtonsGrid>
        </form>
      </ConditionalComponent>
    </Container>
  )
}

export default ArchiveForm
