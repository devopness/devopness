import React, { Fragment, useEffect, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import type { Column } from 'react-table'

import type { SpecificationsStepProps } from './New.types'
import { ProvidersAcronym } from './New.types'
import { Grid } from './styled'
import TableWrapper from 'src/common/TableWrapper'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import MaterialCheckbox from 'src/components/MaterialCheckbox'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import { EMPTY_CONTENT } from 'src/constants/content'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useEnvironments } from 'src/redux/environments'

interface ProviderListActionProps {
  id: number
  icon: IconType
  iconColor: string
  provider: string
  type: string
  actions?: any
}

const defaultSelfHostListActions: ProviderListActionProps[] = [
  {
    id: 2,
    icon: 'server',
    iconColor: getColor('tailwind.blue.500'),
    provider: 'Servers',
    type: 'Setup',
  },
  {
    id: 3,
    icon: 'security',
    iconColor: getColor('tailwind.orange.500'),
    provider: 'Network rules',
    type: 'Add SSH Port 22',
  },
  {
    id: 4,
    icon: 'security',
    iconColor: getColor('tailwind.orange.500'),
    provider: 'Network rules',
    type: 'Add HTTP 80',
  },
  {
    id: 5,
    icon: 'security',
    iconColor: getColor('tailwind.orange.500'),
    provider: 'Network rules',
    type: 'Add HTTPS 443',
  },
]

const defaultProviderListActions: ProviderListActionProps[] = [
  {
    id: 1,
    icon: 'server',
    iconColor: getColor('tailwind.blue.500'),
    provider: 'Servers',
    type: 'Provision',
  },
  {
    id: 2,
    icon: 'server',
    iconColor: getColor('tailwind.blue.500'),
    provider: 'Servers',
    type: 'Provision-check',
  },
  {
    id: 3,
    icon: 'server',
    iconColor: getColor('tailwind.blue.500'),
    provider: 'Servers',
    type: 'Setup',
  },
  {
    id: 4,
    icon: 'security',
    iconColor: getColor('tailwind.orange.500'),
    provider: 'Network rules',
    type: 'Add SSH Port 22',
  },
  {
    id: 5,
    icon: 'security',
    iconColor: getColor('tailwind.orange.500'),
    provider: 'Network rules',
    type: 'Add HTTP 80',
  },
  {
    id: 6,
    icon: 'security',
    iconColor: getColor('tailwind.orange.500'),
    provider: 'Network rules',
    type: 'Add HTTPS 443',
  },
]

function ReviewStep({ provider }: SpecificationsStepProps) {
  const [
    providerListActions,
    setProviderListActions,
  ] = useState<ProviderListActionProps[]>([])

  const { openedEnvironment } = useEnvironments()

  const { watch } = useFormContext()

  const provisionSettings = watch('provision_settings')
  const ipAddress = watch('ip_address')
  const sshPort = watch('ssh_port')
  const watchServerOs = watch('serverOs')
  const watchOsVersion = watch('os_version_code')
  const instance = watch('instance')
  const region = watch('region')
  const hostname = watch('hostname')
  const storageSize = watch('storage_size')
  const network = watch('network')
  const subnet = watch('subnet')
  const headerInformation = useMemo(
    () => ({
      hostname: hostname || EMPTY_CONTENT,
      environment: openedEnvironment.data?.name || EMPTY_CONTENT,
    }),
    [
      hostname,
      openedEnvironment.data,
    ]
  )

  const serverOs = useMemo(
    () => watchServerOs?.value || EMPTY_CONTENT,
    [
      watchServerOs,
    ]
  )

  const providers = useMemo(
    () => ({
      region: region?.label || EMPTY_CONTENT,
      instance: instance?.label || EMPTY_CONTENT,
      details: instance?.labelDescription || EMPTY_CONTENT,
    }),
    [
      instance,
      region,
    ]
  )

  const nameIconProvider = useMemo(() => {
    if (provider === ProvidersAcronym.SELF_HOSTED) return 'server'
    if (provider === ProvidersAcronym.AWS) return 'aws'
    if (provider === ProvidersAcronym.DIGITAL_OCEAN) return 'digitalocean'
  }, [
    provider,
  ])

  const columns: Column<ProviderListActionProps>[] = [
    {
      accessor: 'provider',
      Header: 'Actions',
      Cell: (data) => (
        <CellWrapper
          icon={data.row.original.icon}
          iconBackgroundColor={data.row.original.iconColor}
          value={data.row.original.provider}
        />
      ),
    },
    {
      accessor: 'type',
      Header: 'Type',
      Cell: (data) => <Fragment>{data.row.original.type}</Fragment>,
    },
    {
      accessor: 'actions',
      Header: () => (
        <Grid
          key="gridHeader"
          header
        >
          <MaterialCheckbox
            id="header"
            onClick={() => {}}
            isChecked
            disabled
            error={false}
            size="medium"
          />
        </Grid>
      ),
      Cell: (data) => (
        <Grid key={data.row.index}>
          <MaterialCheckbox
            id={`server${data.row.original.id}`}
            onClick={() => {}}
            isChecked
            disabled
            error={false}
            size="medium"
          />
        </Grid>
      ),
    },
  ]

  useEffect(() => {
    const isSelfHosted = provider === ProvidersAcronym.SELF_HOSTED
    const listActions = isSelfHosted
      ? defaultSelfHostListActions
      : defaultProviderListActions

    setProviderListActions(listActions)
  }, [
    provider,
  ])

  return (
    <>
      <Text
        title="Review server launch actions details"
        subTitle={`
          Check your settings and also know what actions Devopness will perform
          on your server.
        `}
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`Hostname: ${headerInformation.hostname}`}
          icon="server"
          iconBackgroundColor={getColor('tailwind.blue.500')}
          iconColor={getColor('white')}
          fontWeightBold
        />
        <ReviewContentComponent
          content={`Environment: ${headerInformation.environment}`}
          icon="cubes"
          iconBackgroundColor={getColor('tailwind.orange.600')}
          iconColor={getColor('white')}
          fontWeightBold
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ConditionalComponent
          condition={
            provider === ProvidersAcronym.DIGITAL_OCEAN ||
            provider === ProvidersAcronym.AWS ||
            provider === ProvidersAcronym.GCP
          }
        >
          <ReviewContentComponent
            content={`Cloud provider: ${
              provisionSettings?.label || EMPTY_CONTENT
            }`}
            icon={nameIconProvider}
            iconColor={getColor('gray')}
          />
          <ReviewContentComponent
            content={`Region: ${providers.region}`}
            icon="mapPinLine"
            iconColor={getColor('gray')}
          />
          <ReviewContentComponent
            content={`Network: ${network?.value?.name || 'default'}`}
            icon="network"
            iconColor={getColor('gray')}
          />
          <ReviewContentComponent
            content={`Subnet: ${subnet?.value?.name || 'default'}`}
            icon="subnet"
            iconColor={getColor('gray')}
          />
          <ReviewContentComponent
            content={`Instance: ${providers.instance}`}
            icon="server"
            iconColor={getColor('gray')}
          />
          <ReviewContentComponent
            content={`Details: ${providers.details}`}
            icon="storage"
            iconColor={getColor('gray')}
          />
          <ConditionalComponent condition={provider === ProvidersAcronym.AWS}>
            <ReviewContentComponent
              content={`Disk size EBS: ${storageSize}GB`}
              icon="plusCircle"
              iconColor={getColor('gray')}
            />
          </ConditionalComponent>
        </ConditionalComponent>
        <ConditionalComponent
          condition={provider === ProvidersAcronym.SELF_HOSTED}
        >
          <ReviewContentComponent
            content={`Public IP Address: ${ipAddress}`}
            icon="mapPinLine"
            iconColor={getColor('gray')}
          />
          <ReviewContentComponent
            content={`SSH Port: ${sshPort}`}
            icon="outlineSafety"
            iconColor={getColor('gray')}
          />
        </ConditionalComponent>
        <ReviewContentComponent
          content={`Server OS: ${watchServerOs?.label} ${watchOsVersion?.label}`}
          icon={watchServerOs?.icon}
        />
      </ReviewBoxComponent>

      <TableWrapper>
        <Table<ProviderListActionProps>
          columns={columns}
          data={providerListActions}
          hoverColor={getColor('background')}
        />
      </TableWrapper>
    </>
  )
}

export default ReviewStep
