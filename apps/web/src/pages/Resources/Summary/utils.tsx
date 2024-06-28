import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { capitalize } from 'lodash'

import CopyToClipboard from 'src/components/CopyToClipboard'
import Link from 'src/components/Link'
import { SourceAndHash } from 'src/components/SourceAndHash'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { DetailsContent } from 'src/components/ViewDetails'
import { EMPTY_CONTENT } from 'src/constants/content'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToSingular,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor, getFont, getMiniCardBackground } from 'src/helpers/theme'
import type { UseResourceListData } from 'src/hooks/useResourceList'
import { resourceDataToDetails } from 'src/pages/Resources/Details/helpers'
import { isDefined } from 'src/utils/type-guards'

function DefaultResourceIcon({ char }: { char: string }) {
  return (
    <div
      style={{
        width: '12px',
        height: '12px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '5px',
      }}
    >
      <span
        style={{
          fontSize: '12px',
          fontWeight: '700',
          fontFamily: getFont('robotoDefault'),
          color: getColor('secondary'),
          textTransform: 'uppercase',
        }}
      >
        {char.toLowerCase()}
      </span>
    </div>
  )
}

function ResourceName({
  resourceType,
  name,
  detailsPageUrl,
  hideDefaultResourceIcon = false,
}: {
  resourceType: ResourceTypePlural | DevopnessResourceTypePlural
  name: string | undefined
  detailsPageUrl: string
  hideDefaultResourceIcon?: boolean
}) {
  if (!isDefined(name)) {
    return undefined
  }

  const icon =
    resourceTypeToIcon[formatResourceTypePluralToSingular(resourceType)] ||
    (!hideDefaultResourceIcon ? (
      <DefaultResourceIcon char={name.at(0) ?? EMPTY_CONTENT} />
    ) : undefined)

  return (
    <CellWrapper
      icon={icon}
      iconBackgroundColor={
        resourceType !== 'projects'
          ? getColor(
              resourceTypeToColor[
                formatResourceTypePluralToSingular(resourceType)
              ]
            )
          : getMiniCardBackground(
              name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)
            )
      }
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
    <CopyToClipboard id={`command_${resource.id}`}>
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
    <CopyToClipboard id={`ip_${resource.id}`}>
      {resource.ip_address}
    </CopyToClipboard>
  )
}

function ResourceCidrBlock(resource: UseResourceListData[number]) {
  if ('cidr_block' in resource) {
    return (
      <CopyToClipboard id={`cidr_block_${resource.id}`}>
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
      <CopyToClipboard id={`cidr_block_${resource.id}`}>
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
      maxDisplayCharacters={8}
      {...lastLiveDeployment.action_data}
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

function resourceSummaryToDetails<
  Name extends keyof typeof resourceDataToDetails,
>(fieldName: Name, resource: Record<Name, any>) {
  const props = resourceDataToDetails[fieldName](resource as any)

  if (!isDefined(props)) return undefined

  const { label: _, ...status } = props

  return <DetailsContent {...status} />
}

const ResourceLastActionStatus = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('last_action_status', resource as any)

const EnvironmentTypeHumanReadable = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('type', resource as any)

const ResourceCreatedByUser = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('created_by_user', resource as any)

const ResourceSslCertificate = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('active', {
    active:
      'ssl_certificate' in resource
        ? resource.ssl_certificate?.active
        : undefined,
  })

function ResourceStatus(resource: UseResourceListData[number]) {
  if ('active' in resource || 'ssl_certificate_status' in resource) {
    return resourceSummaryToDetails('active', {
      active:
        'active' in resource
          ? resource.active
          : resource.ssl_certificate_status === 'active',
    })
  }

  if ('status_human_readable' in resource) {
    return resource.status_human_readable
  }

  return undefined
}

function ResourceVirtualHosts(resource: UseResourceListData[number]) {
  if ('virtual_hosts' in resource) {
    if (!isDefined(resource.virtual_hosts)) return undefined
    return 'Enabled'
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
  ResourceLastActionStatus,
  ResourceSslCertificate,
  ResourceVirtualHosts,
  EnvironmentTypeHumanReadable,
  ResourceCreatedByUser,
  getResourceId,
  getResourceProjectId,
  getResourceTeam,
}
