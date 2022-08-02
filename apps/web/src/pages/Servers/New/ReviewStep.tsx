import React, { useEffect, useMemo, useState } from 'react'
import { Cell, Column } from 'react-table'
import { useFormContext } from 'react-hook-form'

import { getColor } from 'src/helpers/theme'
import iconLoader from 'src/helpers/iconLoader'

import { useEnvironments } from 'src/redux/environments'

import { Text } from 'src/components/Forms'

import CellWrapper from 'src/components/Table/CellWrapper'
import Table from 'src/components/Table'
import MaterialCheckbox from 'src/components/MaterialCheckbox'
import TableWrapper from 'src/common/TableWrapper'

import {
  ContainerInformation,
  HeaderInformation,
  ContentInformation,
  ContentIcon,
  ContentValue,
  ContentDetail,
  DetailContentInformation,
  DetailContentValue,
  Grid,
} from './styled'

import { ProvidersAcronym, SpecificationsStepProps } from './New.types'

interface ProviderListActionProps {
  id: number
  icon: string
  iconColor: string
  provider: string
  type: string
  actions?: any
}

const defaultSelfHostListActions: ProviderListActionProps[] = [
  {
    id: 2,
    icon: 'server',
    iconColor: getColor('server'),
    provider: 'Servers',
    type: 'Setup',
  },
  {
    id: 3,
    icon: 'security',
    iconColor: getColor('networkRule'),
    provider: 'Network rules',
    type: 'Add SSH Port 22',
  },
  {
    id: 4,
    icon: 'security',
    iconColor: getColor('networkRule'),
    provider: 'Network rules',
    type: 'Add HTTP 80',
  },
  {
    id: 5,
    icon: 'security',
    iconColor: getColor('networkRule'),
    provider: 'Network rules',
    type: 'Add HTTPS 443',
  },
]

const defaultProviderListActions: ProviderListActionProps[] = [
  {
    id: 1,
    icon: 'server',
    iconColor: getColor('server'),
    provider: 'Servers',
    type: 'Provision',
  },
  {
    id: 2,
    icon: 'server',
    iconColor: getColor('server'),
    provider: 'Servers',
    type: 'Setup',
  },
  {
    id: 3,
    icon: 'security',
    iconColor: getColor('networkRule'),
    provider: 'Network rules',
    type: 'Add SSH Port 22',
  },
  {
    id: 4,
    icon: 'security',
    iconColor: getColor('networkRule'),
    provider: 'Network rules',
    type: 'Add HTTP 80',
  },
  {
    id: 5,
    icon: 'security',
    iconColor: getColor('networkRule'),
    provider: 'Network rules',
    type: 'Add HTTPS 443',
  },
]

const ReviewStep = ({ provider }: SpecificationsStepProps) => {
  const [providerListActions, setProviderListActions] = useState<
    ProviderListActionProps[]
  >([])

  const { openedEnvironment } = useEnvironments()

  const { watch } = useFormContext()

  const provisionSettings = watch('provision_settings')
  const ipAddress = watch('ip_address')
  const sshPort = watch('ssh_port')
  const watchOS = watch('os')
  const instance = watch('instance')
  const region = watch('region')
  const hostname = watch('hostname')
  const storageSize = watch('storage_size')

  const headerInformation = useMemo(() => {
    return {
      hostname: hostname || '-',
      environment: openedEnvironment.data?.name || '-',
    }
  }, [hostname, openedEnvironment.data])

  const osName = useMemo(() => {
    return watchOS?.value || '-'
  }, [watchOS])

  const providers = useMemo(() => {
    return {
      region: region?.label || '-',
      instance: instance?.label || '-',
      details: instance?.labelDescription || '-',
    }
  }, [instance, region])

  const ProviderInformation = useMemo(() => {
    return (
      <DetailContentInformation>
        <ContentIcon
          backgroundColor={getColor('transparent')}
          color={getColor('gray')}
        >
          {provider === ProvidersAcronym.SELF_HOSTED &&
            iconLoader('server', 13)}
          {provider === ProvidersAcronym.AWS && iconLoader('aws', 16)}
          {provider === ProvidersAcronym.DIGITAL_OCEAN &&
            iconLoader('digitalocean', 16)}
        </ContentIcon>
        <DetailContentValue>
          Cloud provider: {provisionSettings?.label || '-'}
        </DetailContentValue>
      </DetailContentInformation>
    )
  }, [provider, provisionSettings])

  const columns: Column<ProviderListActionProps>[] = [
    {
      accessor: 'provider',
      Header: 'Actions',
      Cell: (data: Cell<ProviderListActionProps>) => (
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
      Cell: (data: Cell<ProviderListActionProps>) => data.row.original.type,
    },
    {
      accessor: 'actions',
      Header: () => (
        <Grid key="gridHeader" header>
          <MaterialCheckbox
            id="header"
            onClick={() => { }}
            isChecked
            disabled
            error={false}
            size="medium"
          />
        </Grid>
      ),
      Cell: (data: Cell<ProviderListActionProps>) => {
        return (
          <Grid key={data.row.index}>
            <MaterialCheckbox
              id={`server${data.row.original.id}`}
              onClick={() => { }}
              isChecked
              disabled
              error={false}
              size="medium"
            />
          </Grid>
        )
      },
    },
  ]

  useEffect(() => {
    const isSelfHosted = provider === ProvidersAcronym.SELF_HOSTED
    const listActions = isSelfHosted
      ? defaultSelfHostListActions
      : defaultProviderListActions

    setProviderListActions(listActions)
  }, [provider])

  return (
    <>
      <Text
        title="Review server launch actions details"
        subTitle={`
          Check your settings and also know what actions Devopness will perform
          on your server.
        `}
      />
      <ContainerInformation>
        <HeaderInformation>
          <ContentInformation>
            <ContentIcon backgroundColor={getColor('server')}>
              {iconLoader('server', 12)}
            </ContentIcon>
            <ContentValue>Hostname: {headerInformation.hostname}</ContentValue>
          </ContentInformation>
          <ContentInformation>
            <ContentIcon backgroundColor={getColor('environment')}>
              {iconLoader('cubes', 12)}
            </ContentIcon>
            <ContentValue>
              Environment: {headerInformation.environment}
            </ContentValue>
          </ContentInformation>
        </HeaderInformation>

        <ContentDetail hasWarning={false}>
          {ProviderInformation}
          <DetailContentInformation>
            <ContentIcon
              backgroundColor={getColor('transparent')}
              color={getColor('gray')}
            >
              {iconLoader('ubuntu', 16)}
            </ContentIcon>
            <DetailContentValue>Server OS: {osName}</DetailContentValue>
          </DetailContentInformation>
          {(provider === ProvidersAcronym.DIGITAL_OCEAN ||
            provider === ProvidersAcronym.AWS ||
            provider === ProvidersAcronym.GCP) && (
              <>
                <DetailContentInformation>
                  <ContentIcon
                    backgroundColor={getColor('transparent')}
                    color={getColor('gray')}
                  >
                    {iconLoader('mapPinLine', 13)}
                  </ContentIcon>
                  <DetailContentValue>
                    Region: {providers.region}
                  </DetailContentValue>
                </DetailContentInformation>
                <DetailContentInformation>
                  <ContentIcon
                    backgroundColor={getColor('transparent')}
                    color={getColor('gray')}
                  >
                    {iconLoader('server', 13)}
                  </ContentIcon>
                  <DetailContentValue>
                    Instance: {providers.instance}
                  </DetailContentValue>
                </DetailContentInformation>
                <DetailContentInformation>
                  <ContentIcon
                    backgroundColor={getColor('transparent')}
                    color={getColor('gray')}
                  >
                    {iconLoader('storage', 13, '', 0.3)}
                  </ContentIcon>
                  <DetailContentValue>
                    Details: {providers.details}
                  </DetailContentValue>
                </DetailContentInformation>
              </>)}
          {provider === ProvidersAcronym.AWS && (
            <DetailContentInformation>
              <ContentIcon backgroundColor={getColor('transparent')}>
                {iconLoader('plusCircle', 13, getColor('gray'))}
              </ContentIcon>
              <DetailContentValue>
                Disk size EBS: {storageSize}GB
              </DetailContentValue>
            </DetailContentInformation>
          )}
          {provider === ProvidersAcronym.SELF_HOSTED && (
            <>
              <DetailContentInformation>
                <ContentIcon
                  backgroundColor={getColor('transparent')}
                  color={getColor('gray')}
                >
                  {iconLoader('mapPinLine', 13)}
                </ContentIcon>
                <DetailContentValue>
                  Public IP Address: {ipAddress}
                </DetailContentValue>
              </DetailContentInformation>
              <DetailContentInformation>
                <ContentIcon
                  backgroundColor={getColor('transparent')}
                  color={getColor('gray')}
                >
                  {iconLoader('outlineSafety', 13)}
                </ContentIcon>
                <DetailContentValue>SSH port: {sshPort}</DetailContentValue>
              </DetailContentInformation>
            </>
          )}
        </ContentDetail>
      </ContainerInformation>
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
