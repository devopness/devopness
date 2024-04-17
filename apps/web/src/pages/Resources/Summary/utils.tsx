import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { capitalize } from 'lodash'

import CopyToClipboard from 'src/components/CopyToClipboard'
import Link from 'src/components/Link'
import { SourceAndHash } from 'src/components/SourceAndHash'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  resourceTypePluralToSingular,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'
import type { UseResourceListData } from 'src/hooks/useResourceList'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined } from 'src/utils/type-guards'

function ResourceName({
  resourceType,
  name,
  detailsPageUrl,
}: {
  resourceType: ResourceTypePlural | DevopnessResourceTypePlural
  name: string | undefined
  detailsPageUrl: string
}) {
  if (!isDefined(name)) {
    return undefined
  }

  return (
    <CellWrapper
      icon={resourceTypeToIcon[resourceTypePluralToSingular[resourceType]]}
      iconBackgroundColor={getColor(
        resourceTypeToColor[resourceTypePluralToSingular[resourceType]]
      )}
      value={
        <Tooltip
          title={name}
          enableOnlyWithEllipsisPoints
        >
          <Link
            isExternalUrl={false}
            to={detailsPageUrl}
          >
            {name}
          </Link>
        </Tooltip>
      }
    />
  )
}

function ResourceCommand(resource: UseResourceListData[number]) {
  if (!('command' in resource)) {
    return undefined
  }

  return (
    <CopyToClipboard index={`command_${resource.command}`}>
      {resource.command}
    </CopyToClipboard>
  )
}

function ResourceRegion(resource: UseResourceListData[number]) {
  if (!('provision_input' in resource)) {
    return undefined
  }

  const settings = resource.provision_input.settings

  if ('region' in settings) {
    return settings.region
  }

  if ('zone' in settings) {
    return settings.zone
  }

  return undefined
}

function ResourceIpAddress(resource: UseResourceListData[number]) {
  if (!('ip_address' in resource)) {
    return undefined
  }

  if (!isDefined(resource.ip_address)) {
    return undefined
  }

  return (
    <CopyToClipboard index={`ip_${resource.ip_address}`}>
      {resource.ip_address}
    </CopyToClipboard>
  )
}

function ResourceCidrBlock(resource: UseResourceListData[number]) {
  if ('cidr_block' in resource) {
    return (
      <CopyToClipboard index={`cidr_block_${resource.cidr_block}`}>
        {resource.cidr_block}
      </CopyToClipboard>
    )
  }

  if ('provision_input' in resource) {
    const settings = resource.provision_input.settings

    if (!('cidr_block' in settings)) {
      return undefined
    }

    return (
      <CopyToClipboard index={`cidr_block_${settings.cidr_block}`}>
        {settings.cidr_block}
      </CopyToClipboard>
    )
  }

  return undefined
}

function ResourceStack(resource: UseResourceListData[number]) {
  if (!('programming_language' in resource)) {
    return undefined
  }

  const resourceStack = `${resource.programming_language}/${resource.framework}`
  return (
    <CellWrapper
      icon={resource.programming_language.toLowerCase() as IconType}
      value={
        <Tooltip
          title={resourceStack}
          enableOnlyWithEllipsisPoints
        >
          {resourceStack}
        </Tooltip>
      }
    />
  )
}

function ResourceCurrentVersion(resource: UseResourceListData[number]) {
  if (!('last_deployments' in resource)) {
    return undefined
  }

  const lastLiveDeployment = resource.last_deployments?.live

  if (!isDefined(lastLiveDeployment)) {
    return undefined
  }

  if (!isDefined(lastLiveDeployment.action_data)) {
    return undefined
  }

  return (
    <SourceAndHash
      {...lastLiveDeployment.action_data}
      tooltipOptions={{
        title: isDefined(lastLiveDeployment.completed_at)
          ? `Deployed at: ${formatDateTime(lastLiveDeployment.completed_at)}`
          : undefined,
      }}
      maxDisplayCharacters={8}
    />
  )
}

function ResourceRepository(resource: UseResourceListData[number]) {
  if (!('repository' in resource)) {
    return undefined
  }

  if (
    !(isDefined(resource.repository) && isDefined(resource.source_provider))
  ) {
    return undefined
  }

  return (
    <CellWrapper
      icon={resource.source_provider.provider}
      value={
        <Tooltip
          title={resource.repository}
          enableOnlyWithEllipsisPoints
        >
          <Link
            target="_blank"
            style={{
              wordBreak: 'break-all',
            }}
            isExternalUrl
            to={`https://${resource.source_provider.provider}.com/${resource.repository}`}
          >
            {resource.repository}
          </Link>
        </Tooltip>
      }
    />
  )
}

function ResourceProvider(resource: UseResourceListData[number]) {
  if ('provider_name' in resource) {
    return (
      <CellWrapper value={resource.provider_name_human_readable}>
        {resource.provider_name === 'self-hosted'
          ? iconLoader(
              resource.provider_name,
              12,
              getColor('tailwind.blue.950')
            )
          : iconLoader(
              resource.provider_name as `${SdkModels.CloudProviderCode}`
            )}
      </CellWrapper>
    )
  }

  if ('provider' in resource) {
    return (
      <CellWrapper value={resource.provider_human_readable}>
        {iconLoader(resource.provider)}
      </CellWrapper>
    )
  }

  if ('cloud_provider' in resource) {
    return (
      <CellWrapper value={resource.cloud_provider.name}>
        {iconLoader(
          resource.cloud_provider.code as `${SdkModels.CloudProviderCode}`
        )}
      </CellWrapper>
    )
  }

  return undefined
}

function ResourceFrequency(resource: UseResourceListData[number]) {
  if ('pattern' in resource) {
    return `${resource.pattern_human_readable} (${resource.pattern})`
  }

  return undefined
}

function ResourceProtocol(resource: UseResourceListData[number]) {
  if ('protocol' in resource) {
    return resource.protocol.toUpperCase()
  }

  return undefined
}

function ResourceDirection(resource: UseResourceListData[number]) {
  if ('direction' in resource) {
    return capitalize(resource.direction)
  }

  return undefined
}

function ResourceStatus(resource: UseResourceListData[number]) {
  if ('active' in resource) {
    return resource.active ? 'Active' : 'Inactive'
  }

  if ('status_human_readable' in resource) {
    return resource.status_human_readable
  }

  return undefined
}

function getResourceId(resource: UseResourceListData[number]) {
  if ('id' in resource) return resource.id
  if ('user' in resource) return resource.user.id
  return undefined
}

function getResourceProjectId(resource: UseResourceListData[number]) {
  if ('project_id' in resource) return resource.project_id ?? undefined
  if ('project' in resource) return resource.project?.id ?? undefined
  return undefined
}

function getResourceTeam(resource: UseResourceListData[number]) {
  if ('team' in resource) return resource.team?.name
  if ('name' in resource) return resource.name
  return undefined
}

export {
  ResourceName,
  ResourceCommand,
  ResourceRegion,
  ResourceIpAddress,
  ResourceCidrBlock,
  ResourceStack,
  ResourceCurrentVersion,
  ResourceRepository,
  ResourceProvider,
  ResourceFrequency,
  ResourceProtocol,
  ResourceDirection,
  ResourceStatus,
  getResourceId,
  getResourceProjectId,
  getResourceTeam,
}
