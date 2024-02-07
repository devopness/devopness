import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { capitalize, uniqueId } from 'lodash'
import path from 'path'

import CopyToClipboard from '../CopyToClipboard'
import Link from '../Link'
import { SourceAndHash } from '../SourceAndHash'
import CellWrapper from '../Table/CellWrapper'
import Tooltip from '../Tooltip'
import type { ResourceSummaryTableProps, TableColumns } from './types'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  resourceTypeToIconColorMapper,
  resourceTypeToIconMapper,
} from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

const handleGetProviderIcon = (providerName: IconType) => {
  switch (providerName) {
    case 'self-hosted':
      return iconLoader(providerName, 12, getColor('secondary'))
    default:
      return iconLoader(providerName)
  }
}

/**
 * Static columns that are not dependent to some specific props
 * Also, it's possible to be used in multiple resource types tables
 * e.g: The order in 'STATIC_COLUMNS' and 'alias' is reflected in the table
 */
const STATIC_COLUMNS = [
  {
    accessor: 'stack',
    Cell: (data) => {
      const applicationData = data.row.original as SdkModels.Application
      const icon =
        applicationData.programming_language.toLowerCase() as IconType
      const value = `${applicationData.programming_language}/${applicationData.framework}`
      return (
        <CellWrapper
          icon={icon}
          value={
            <Tooltip
              title={value}
              enableOnlyWithEllipsisPoints
            >
              {value}
            </Tooltip>
          }
        />
      )
    },
  },
  {
    // With Clipboard
    accessor: 'command',
    Cell: ({ value }) => {
      if (!isDefined(value)) return <>{EMPTY_CONTENT}</>

      return (
        <CopyToClipboard index={`command_${value}`}>{value}</CopyToClipboard>
      )
    },
  },
  {
    accessor: 'provider_name_human_readable',
    Header: 'Provider',
    Cell: (data) => {
      const serverData = data.row.original as SdkModels.ServerRelation
      return (
        <CellWrapper value={data.row.original.provider_name_human_readable}>
          {handleGetProviderIcon(serverData.provider_name as IconType)}
        </CellWrapper>
      )
    },
  },
  {
    accessor: 'region',
    Header: 'region',
    alias: [
      {
        value: 'region_zone',
        header: 'region / zone',
      },
    ],
    Cell: ({ row }) => {
      const data = row.original as SdkModels.Network | SdkModels.Subnet
      const region =
        'region' in data?.provision_input?.settings &&
        data?.provision_input?.settings.region
      const zone =
        'zone' in data?.provision_input?.settings &&
        data?.provision_input?.settings.zone

      if (region) {
        return region
      }

      if (zone) {
        return zone
      }

      return <>{EMPTY_CONTENT}</>
    },
  },
  {
    accessor: 'ip_address',
    Header: 'ip address',
    alias: [
      { value: 'cidr_block', header: 'cidr block / ip range' },
    ],
    Cell: ({ value, row }) => {
      const isNetworkOrSubnet = 'provision_input' in row.original
      const data = row.original as SdkModels.Network | SdkModels.Subnet
      const networkOrSubnetCidrBlock =
        isNetworkOrSubnet && 'cidr_block' in data?.provision_input?.settings
          ? data?.provision_input?.settings?.cidr_block
          : undefined

      if (!isDefined(value || networkOrSubnetCidrBlock))
        return <>{EMPTY_CONTENT}</>

      const valueToDisplay = isNetworkOrSubnet
        ? networkOrSubnetCidrBlock
        : value
      return (
        <CopyToClipboard index={`ip_${uniqueId()}`}>
          {valueToDisplay}
        </CopyToClipboard>
      )
    },
  },
  {
    accessor: 'repository',
    Cell: (data) => {
      const applicationData = data.row.original as SdkModels.Application
      let icon: IconType | undefined

      if (applicationData.source_provider) {
        icon =
          applicationData.source_provider.provider.toLowerCase() as IconType
      }

      if (!(applicationData.repository && icon)) {
        return <CellWrapper value={EMPTY_CONTENT} />
      }

      return (
        <CellWrapper
          icon={icon}
          value={
            <Tooltip
              title={applicationData.repository}
              enableOnlyWithEllipsisPoints
            >
              {applicationData.repository}
            </Tooltip>
          }
        />
      )
    },
  },

  {
    accessor: 'last_deployments',
    Header: 'current version',
    Cell: (data) => {
      const lastLiveDeployment = data.row.original.last_deployments?.live

      if (!isDefined(lastLiveDeployment)) {
        return <CellWrapper value={EMPTY_CONTENT} />
      }

      if (!isDefined(lastLiveDeployment.action_data)) {
        return <CellWrapper value={EMPTY_CONTENT} />
      }

      return (
        <SourceAndHash
          {...lastLiveDeployment.action_data}
          tooltipOptions={{
            title: isDefined(lastLiveDeployment.completed_at)
              ? `Deployed at: ${formatDateTime(
                  lastLiveDeployment.completed_at
                )}`
              : undefined,
          }}
          maxDisplayCharacters={8}
        />
      )
    },
  },
  { accessor: 'operation_human_readable', Header: 'operation type' },
  {
    // No transformation
    accessor: 'value',
    alias: [
      { value: 'port', header: 'port' },
      { value: 'target', header: 'target' },
      { value: 'pattern_human_readable', header: 'frequency' },
      { value: 'run_as_user', header: 'run as' },
      { value: 'fingerprint', header: 'fingerprint' },
      { value: 'version', header: 'version' },
      { value: 'type', header: 'type' },
      { value: 'description', header: 'description' },
      { value: 'email', header: 'email' },
    ],
    Cell: ({ value }) => {
      if (!isDefined(value)) return <>{EMPTY_CONTENT}</>

      return (
        <Tooltip
          title={value}
          enableOnlyWithEllipsisPoints
        >
          {value}
        </Tooltip>
      )
    },
  },
  {
    // With Uppercase
    accessor: 'protocol',
    Cell: ({ value }) => {
      const upperValue = value?.toUpperCase()
      if (!isDefined(upperValue)) return <>{EMPTY_CONTENT}</>

      return (
        <Tooltip
          title={upperValue}
          enableOnlyWithEllipsisPoints
        >
          {upperValue}
        </Tooltip>
      )
    },
  },
  {
    // With Capitalize
    accessor: 'direction',
    Cell: ({ value }) => {
      const capitalizeValue = capitalize(value)
      if (!isDefined(capitalize)) return <>{EMPTY_CONTENT}</>

      return (
        <Tooltip
          title={capitalizeValue}
          enableOnlyWithEllipsisPoints
        >
          {capitalizeValue}
        </Tooltip>
      )
    },
  },
  {
    accessor: 'requiredBy',
    Header: 'required by',
    Cell: (data) => {
      const application = (
        data.row.original as { application?: SdkModels.Application }
      )?.application

      if (!isDefined(application)) return <>{EMPTY_CONTENT}</>

      const resourceType = 'application'
      const basePath = path.join(location.pathname, '..', `${resourceType}s`)
      const applicationName = application.name

      return (
        <CellWrapper
          icon={resourceTypeToIconMapper[resourceType]}
          iconBackgroundColor={getColor(
            resourceTypeToIconColorMapper[resourceType]
          )}
          value={
            <Tooltip
              title={applicationName}
              enableOnlyWithEllipsisPoints
            >
              <Link
                isExternalUrl={false}
                to={path.join(basePath, String(application?.id))}
              >
                {applicationName}
              </Link>
            </Tooltip>
          }
        />
      )
    },
  },
  {
    // With DateTime format
    accessor: 'created_at',
    alias: [
      { value: 'updated_at', header: 'updated at' },
    ],
    Cell: ({ value }) => {
      if (!isDefined(value)) return <>{EMPTY_CONTENT}</>

      const formattedDate = formatDateTime(value)
      return (
        <Tooltip
          title={formattedDate}
          enableOnlyWithEllipsisPoints
        >
          {formattedDate}
        </Tooltip>
      )
    },
  },
] satisfies TableColumns

/**
 * Resource schemas used to know which columns should be rendered
 * To render a nem column to a resource type, it's necessary to add a new entry in this object
 */
const RESOURCE_SCHEMAS = {
  application: {
    name: true,
    stack: true,
    repository: true,
    last_deployments: true,
    actions: { details: false, deploy: true },
  },
  pipeline: {
    name: true,
    operation_human_readable: true,
    updated_at: true,
    actions: {
      details: false,
      deploy: true,
    },
  },
  variable: {
    target: true,
    key: true,
    value: true,
    created_at: true,
    actions: {
      details: false,
      deploy: true,
    },
  },
  file: {
    key: true,
    created_at: true,
    actions: {
      details: false,
      deploy: true,
    },
  },
  server: {
    hostname: true,
    provider_name_human_readable: true,
    ip_address: true,
    actions: {
      details: false,
      deploy: true,
    },
  },
  'network-rule': {
    name: true,
    port: true,
    cidr_block: true,
    protocol: true,
    direction: true,
    actions: {
      details: false,
      deploy: true,
    },
  },
  cronjob: {
    name: true,
    command: true,
    pattern_human_readable: true,
    run_as_user: true,
    requiredBy: true,
    actions: {
      details: false,
      deploy: true,
    },
  },
  'ssh-key': {
    name: true,
    fingerprint: true,
    actions: {
      details: false,
      deploy: true,
    },
  },
  daemon: {
    name: true,
    command: true,
    run_as_user: true,
    requiredBy: true,
    actions: {
      details: false,
      deploy: true,
    },
  },
  service: {
    name: true,
    version: true,
    actions: {
      details: false,
      deploy: true,
    },
  },
  network: {
    name: true,
    provider_name_human_readable: true,
    region: true,
    cidr_block: true,
    actions: {
      deploy: false,
    },
  },
  subnet: {
    name: true,
    type: true,
    region_zone: true,
    cidr_block: true,
    actions: {
      deploy: false,
    },
  },
  role: {
    name: true,
    description: true,
    actions: {
      deploy: undefined,
    },
  },
  member: {
    name: true,
    email: true,
    actions: {
      deploy: undefined,
    },
  },
} as {
  [label in ResourceSummaryTableProps['resourceType']]?: NonNullable<
    ResourceSummaryTableProps['schema']
  >
}

const ACTION_ICON_SIZE = 18
enum CrudPathDefault {
  details = '/',
  deploy = '/run-pipeline',
  manage = '/add',
  remove = '/remove',
}

export { ACTION_ICON_SIZE, CrudPathDefault, RESOURCE_SCHEMAS, STATIC_COLUMNS }
