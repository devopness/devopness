import React, { Fragment, useEffect, useMemo, useState } from 'react'
import type { Column } from 'react-table'

import { SdkModels } from '@devopness/sdk-js'

import type { FormData } from '.'
import { Grid } from './styled'
import TableWrapper from 'src/common/TableWrapper'
import { Text } from 'src/components/Forms'
import ReviewBoxComponent from 'src/components/Forms/ReviewBox'
import ReviewContentComponent from 'src/components/Forms/ReviewBox/ReviewContent'
import MaterialCheckbox from 'src/components/MaterialCheckbox'
import Table from 'src/components/Table'
import CellWrapper from 'src/components/Table/CellWrapper'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  resourceTypeHumanReadable as label,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import type { IconType } from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { useFormValues } from 'src/hooks/useFormValues'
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
    icon: resourceTypeToIcon.server,
    iconColor: getColor(resourceTypeToColor.server),
    provider: label.servers,
    type: 'Setup',
  },
  {
    id: 3,
    icon: resourceTypeToIcon['network-rule'],
    iconColor: getColor(resourceTypeToColor['network-rule']),
    provider: label.networkRules,
    type: 'Add SSH Port 22',
  },
  {
    id: 4,
    icon: resourceTypeToIcon['network-rule'],
    iconColor: getColor(resourceTypeToColor['network-rule']),
    provider: label.networkRules,
    type: 'Add HTTP 80',
  },
  {
    id: 5,
    icon: resourceTypeToIcon['network-rule'],
    iconColor: getColor(resourceTypeToColor['network-rule']),
    provider: label.networkRules,
    type: 'Add HTTPS 443',
  },
]

const defaultProviderListActions: ProviderListActionProps[] = [
  {
    id: 1,
    icon: resourceTypeToIcon.server,
    iconColor: getColor(resourceTypeToColor.server),
    provider: label.servers,
    type: 'Provision',
  },
  {
    id: 2,
    icon: resourceTypeToIcon.server,
    iconColor: getColor(resourceTypeToColor.server),
    provider: label.servers,
    type: 'Provision-check',
  },
  {
    id: 3,
    icon: resourceTypeToIcon.server,
    iconColor: getColor(resourceTypeToColor.server),
    provider: label.servers,
    type: 'Setup',
  },
  {
    id: 4,
    icon: resourceTypeToIcon['network-rule'],
    iconColor: getColor(resourceTypeToColor['network-rule']),
    provider: label.networkRules,
    type: 'Add SSH Port 22',
  },
  {
    id: 5,
    icon: resourceTypeToIcon['network-rule'],
    iconColor: getColor(resourceTypeToColor['network-rule']),
    provider: label.networkRules,
    type: 'Add HTTP 80',
  },
  {
    id: 6,
    icon: resourceTypeToIcon['network-rule'],
    iconColor: getColor(resourceTypeToColor['network-rule']),
    provider: label.networkRules,
    type: 'Add HTTPS 443',
  },
]

function ReviewStep() {
  const [
    providerListActions,
    setProviderListActions,
  ] = useState<ProviderListActionProps[]>([])

  const { openedEnvironment } = useEnvironments()

  const {
    credential_provider: credentialProvider,
    ip_address: ipAddress,
    ssh_port: sshPort,
    instance,
    region,
    hostname,
    storage_size: storageSize,
    network,
    subnet,
    server_os: serverOs,
    os_version_code: osVersionCode,
  } = useFormValues<FormData>()
  const provider = credentialProvider?.value as
    | `${SdkModels.StaticCloudProviderCode}`
    | undefined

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
    if (provider === SdkModels.StaticCloudProviderCode.SelfHosted)
      return 'server'
    return provider ?? ''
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
    const isSelfHosted =
      provider === SdkModels.StaticCloudProviderCode.SelfHosted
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
        title={`Review ${label.server} launch actions details`}
        subTitle={`
          Check your settings and also know what actions Devopness will perform
          on your ${label.server}.
        `}
      />
      <ReviewBoxComponent>
        <ReviewContentComponent
          content={`Hostname: ${headerInformation.hostname}`}
          icon={resourceTypeToIcon.server}
          iconBackgroundColor={getColor(resourceTypeToColor.server)}
          iconColor={getColor(resourceTypeToBackgroundColor.server)}
          fontWeightBold
        />
        <ReviewContentComponent
          content={`${label.environment}: ${headerInformation.environment}`}
          icon={resourceTypeToIcon.environment}
          iconBackgroundColor={getColor(resourceTypeToColor.environment)}
          iconColor={getColor(resourceTypeToBackgroundColor.environment)}
          fontWeightBold
        />
      </ReviewBoxComponent>
      <ReviewBoxComponent type="default">
        <ConditionalComponent
          condition={provider !== SdkModels.StaticCloudProviderCode.SelfHosted}
        >
          <ReviewContentComponent
            content={`${label.cloudProvider}: ${
              credentialProvider?.label || EMPTY_CONTENT
            }`}
            icon={nameIconProvider}
            iconColor={getColor('tailwind.slate.400')}
          />
          <ReviewContentComponent
            content={`Region: ${providers.region}`}
            icon="mapPinLine"
            iconColor={getColor('tailwind.slate.400')}
          />
          <ReviewContentComponent
            content={`${label.network}: ${(network?.value !== 'add-network' && network?.value?.name) || 'default'}`}
            icon={resourceTypeToIcon.network}
            iconColor={getColor('tailwind.slate.400')}
          />
          <ReviewContentComponent
            content={`${label.subnet}: ${(subnet?.value !== 'add-subnet' && subnet?.value?.name) || 'default'}`}
            icon={resourceTypeToIcon.subnet}
            iconColor={getColor('tailwind.slate.400')}
          />
          <ReviewContentComponent
            content={`Instance: ${providers.instance}`}
            icon={resourceTypeToIcon.server}
            iconColor={getColor('tailwind.slate.400')}
          />
          <ReviewContentComponent
            content={`Details: ${providers.details}`}
            icon="storage"
            iconColor={getColor('tailwind.slate.400')}
          />
          <ConditionalComponent
            condition={provider === SdkModels.StaticCloudProviderCode.Aws}
          >
            <ReviewContentComponent
              content={`Disk size EBS: ${storageSize}GB`}
              icon="plusCircle"
              iconColor={getColor('tailwind.slate.400')}
            />
          </ConditionalComponent>
        </ConditionalComponent>
        <ConditionalComponent
          condition={provider === SdkModels.StaticCloudProviderCode.SelfHosted}
        >
          <ReviewContentComponent
            content={`Public IP Address: ${ipAddress}`}
            icon="mapPinLine"
            iconColor={getColor('tailwind.slate.400')}
          />
          <ReviewContentComponent
            content={`SSH Port: ${sshPort}`}
            icon="outlineSafety"
            iconColor={getColor('tailwind.slate.400')}
          />
        </ConditionalComponent>
        <ReviewContentComponent
          content={`${label.server} OS: ${serverOs?.label} ${osVersionCode?.label}`}
          icon={serverOs?.icon}
        />
      </ReviewBoxComponent>

      <TableWrapper>
        <Table<ProviderListActionProps>
          columns={columns}
          data={providerListActions}
          hoverColor={getColor('tailwind.indigo.10')}
        />
      </TableWrapper>
    </>
  )
}

export default ReviewStep
