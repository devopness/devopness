import React from 'react'
import { useForm } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'

import { useStaticResourceType } from '@hooks/static'
import path from 'path'
import type { NavigateFn } from '@reach/router'

import { ButtonsGrid } from './styled'
import { joinPaths } from 'src/utils/joinPaths'
import { parseApiError } from 'src/hooks/useFormError'
import { ResourceName } from 'src/pages/Resources/Summary/utils'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { Text, Container, Loading, Label, Input } from 'src/components/Forms'
import { useEnvironments } from 'src/redux/environments'
import { useNotifications } from 'src/hooks/notification'
import Button, { ButtonType } from 'src/components/Button'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import int from 'src/utils/int'
import { BannerNotFoundContent as NotFound } from 'src/router/templates/BannerNotFound'
import type { IconType } from 'src/helpers/iconLoader'
import useEnvironment from 'src/services/hooks/environment'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'

type ArchiveFormProps = {
  navigate: NavigateFn
}

type ArchiveFormFields = {
  environmentName: string
}

interface RowData {
  id: number
  icon: IconType
  name: string
  type: 'server'
  typeHumanReadable: string
  actions?: React.ReactNode
}

function ArchiveForm({ navigate }: ArchiveFormProps) {
  const { pagination } = usePagination({
    ignoreUrlParams: true,
  })
  const { data: staticServerResourceType } = useStaticResourceType('servers')
  const serverTypeHumanReadable =
    staticServerResourceType?.resource_type_human_readable ?? label.server
  const { triggerNotification, notifyError } = useNotifications()
  const { handleSubmit, register, errors, setError } =
    useForm<ArchiveFormFields>()
  const { openedEnvironment } = useEnvironments()
  const isLoading = openedEnvironment.loading
  const isError = !isLoading && !!openedEnvironment.error
  const { archive, isArchiving, mutate } = useEnvironment()
  const { location } = useLocation()
  const environmentPathname = joinPaths([
    location.pathname as '/projects/:projectId/environments/:environmentId/archive',
    '../',
  ])
  const environmentName = openedEnvironment.data?.name ?? label.environment
  const shouldShowEnvironmentServersTable =
    openedEnvironment.data === undefined ||
    (openedEnvironment.data?.servers.length ?? 0) > 0
  const servers = (openedEnvironment.data?.servers ?? []).map((server) => ({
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
  }))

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
      int(openedEnvironment.data?.id),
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

  if (isError) return <NotFound />

  if (isLoading)
    return (
      <Container>
        <Loading />
      </Container>
    )

  return (
    <Container>
      <Text
        title={`Archive ${label.environment} ${environmentName}`}
        subTitle={`No linked resources will be deleted during the archiving process of an ${label.environment}; however, they will remain unavailable until the ${label.environment} is unarchived. It is strongly recommended to thoroughly review the listed cloud resources to avoid incurring unnecessary costs.`}
      />
      <ConditionalComponent condition={shouldShowEnvironmentServersTable}>
        <ResourceSummaryTable
          data={servers}
          schema={[
            { name: 'name' },
            { name: 'type' },
          ]}
          isLoading={false}
          navigateCallback={() => {}}
          pageCount={1}
          pagination={pagination}
          tableWrapperProps={{
            height: 'min-content',
          }}
        />
      </ConditionalComponent>

      <ConditionalComponent condition={!!openedEnvironment.data?.name}>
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
            inputref={register({ required: true })}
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
