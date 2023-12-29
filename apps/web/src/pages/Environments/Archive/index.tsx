import React from 'react'
import type { SubmitHandler } from 'react-hook-form'
import { useForm } from 'react-hook-form'
import type { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'
import { useStaticResourceType } from '@hooks/static'
import type { NavigateFn } from '@reach/router'
import path from 'path'

import { ButtonsGrid } from './styled'
import loadingTableCells from 'src/assets/static/loadingTableCells'
import TableWrapper from 'src/common/TableWrapper'
import Button, { ButtonType } from 'src/components/Button'
import { Text, Container, Loading, Label, Input } from 'src/components/Forms'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import {
  resourceTypeToIconColorMapper,
  resourceTypeToIconMapper,
} from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useLocation from 'src/hooks/useLocation'
import NotFound from 'src/pages/404'
import { useEnvironments } from 'src/redux/environments'
import useEnvironment from 'src/services/hooks/environment'
import { ActionsContainer } from 'src/utils/ActionsContainerUtils'
import int from 'src/utils/int'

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

interface EnvironmentServersTableProps {
  data?: SdkModels.ServerRelation[]
  pathname?: string
}

function EnvironmentServersTable({
  data: serverListData,
  pathname,
}: EnvironmentServersTableProps) {
  const isLoading = serverListData === undefined
  const { data: staticResourceType } = useStaticResourceType(
    SdkModels.ResourceType.Server
  )
  const serverTypeHumanReadable =
    staticResourceType?.resource_type_human_readable ?? 'Server'
  const serverIcon = resourceTypeToIconMapper['server']
  const { navigate, location } = useLocation()
  const environmentPathname = path.join(location.pathname, '..')

  const tableData =
    serverListData?.map((server) => ({
      id: server.id,
      icon: serverIcon,
      name: server.name,
      typeHumanReadable: serverTypeHumanReadable,
      type: 'server' as const,
    })) ?? []

  const tableColumns: Column<RowData>[] = [
    {
      accessor: 'name',
      Header: 'NAME',
      Cell: ({ row }) => (
        <CellWrapper
          icon={row.original.icon}
          value={row.original.name}
          iconBackgroundColor={getColor(
            resourceTypeToIconColorMapper[row.original.type]
          )}
        />
      ),
    },
    {
      accessor: 'typeHumanReadable',
      Header: 'TYPE',
      Cell: (data) => <CellWrapper value={data.value} />,
    },
    {
      accessor: 'actions',
      Header: '',
      Cell: ({ row }) => (
        <ActionsContainer key={`${row.original.id}/details`}>
          <Button
            buttonType={ButtonType.OutlinedSecondary}
            onClick={() =>
              navigate(
                path.join(
                  pathname ?? environmentPathname,
                  'servers',
                  String(row.original.id)
                )
              )
            }
            typeSize="medium"
          >
            Details
          </Button>
          <Button
            onClick={() =>
              navigate(
                path.join(
                  pathname ?? environmentPathname,
                  'servers',
                  String(row.original.id),
                  'remove'
                )
              )
            }
            buttonType={ButtonType.OutlinedSecondary}
            color="#FFFFFF"
            backgroundColor="#FF6666"
            borderColor="#FFFFFF"
            typeSize="medium"
            // NOTE: enable this button after DVN-10743 is completed
            disabled
          >
            Remove
          </Button>
        </ActionsContainer>
      ),
    },
  ]

  return (
    <TableWrapper
      isLoading={isLoading}
      isEmpty={!isLoading && !tableData.length}
      loadingTableCells={loadingTableCells.environment_cloud_resources}
    >
      <Table<RowData>
        columns={tableColumns}
        data={tableData}
        hoverColor={getColor('background')}
      />
    </TableWrapper>
  )
}

function ArchiveForm({ navigate }: ArchiveFormProps) {
  const { notifySuccess, notifyError } = useNotifications()
  const { handleSubmit, register, errors, setError } =
    useForm<ArchiveFormFields>()
  const { openedEnvironment } = useEnvironments()
  const isLoading = openedEnvironment.loading
  const isError = !isLoading && !!openedEnvironment.error
  const { archive, isArchiving, mutate } = useEnvironment()
  const { location } = useLocation()
  const environmentName = openedEnvironment.data?.name ?? 'Environment'
  const shouldShowEnvironmentServersTable =
    openedEnvironment.data === undefined ||
    (openedEnvironment.data?.servers.length ?? 0) > 0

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
        notifySuccess('Archived environment')
        mutate()
        navigate(path.join('..', '..'))
      },
      (error) => {
        const parsedError = parseApiError(error as Error)
        notifyError(parsedError.formError.apiMessage)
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
      <Text
        title={`Archive environment ${environmentName}`}
        subTitle="No linked resources will be deleted during the archiving process of an environment; however, they will remain unavailable until the environment is unarchived. It is strongly recommended to thoroughly review the listed resources to avoid incurring unnecessary costs."
      />
      <ConditionalComponent condition={shouldShowEnvironmentServersTable}>
        <EnvironmentServersTable data={openedEnvironment.data?.servers} />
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
export { EnvironmentServersTable }
