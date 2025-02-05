import React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { capitalize } from 'lodash'

import CopyToClipboard from 'src/components/CopyToClipboard'
import Link from 'src/components/Link'
import CellWrapper from 'src/components/Table/CellWrapper'
import Tooltip from 'src/components/Tooltip'
import { DetailsContent } from 'src/components/ViewDetails'
import { EMPTY_CONTENT } from 'src/constants/content'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToHumanReadable,
  formatResourceTypePluralToSingular,
  resourceTypeToColor,
  resourceTypeToIcon,
  SELF_HOSTED_SERVER_ICON_COLOR,
} from 'src/constants/resourceTypes'
import ConditionalWrapper from 'src/helpers/ConditionalWrapper'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor, getFont, getMiniCardBackground } from 'src/helpers/theme'
import type { UseResourceListData } from 'src/hooks/useResourceList'
import { resourceDataToDetails } from 'src/pages/Resources/Details/helpers'
import { QuestionIcon } from 'src/utils/QuestionIcon'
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
          fontFamily: getFont('roboto'),
          color: getColor('blue.950'),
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
  tooltip,
}: {
  resourceType: ResourceTypePlural | DevopnessResourceTypePlural
  name: string | undefined
  detailsPageUrl: string | undefined
  hideDefaultResourceIcon?: boolean
  tooltip?: string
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
      iconTooltip={formatResourceTypePluralToHumanReadable(resourceType)}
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
        <div style={{ display: 'flex', gap: '5px' }}>
          <ConditionalWrapper
            condition={detailsPageUrl}
            wrapper={(children) => (
              <Link
                isExternalUrl={false}
                to={detailsPageUrl}
                style={{
                  marginRight: 0,
                }}
              >
                {children}
              </Link>
            )}
          >
            {name}
          </ConditionalWrapper>
          {tooltip && (
            <Tooltip title={tooltip}>
              <QuestionIcon />
            </Tooltip>
          )}
        </div>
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

function ResourceProvider(resource: UseResourceListData[number]) {
  if ('provider_name' in resource) {
    return (
      <CellWrapper value={resource.provider_name_human_readable}>
        {resource.provider_name === 'self-hosted'
          ? iconLoader(
              resource.provider_name,
              12,
              getColor(SELF_HOSTED_SERVER_ICON_COLOR)
            )
          : iconLoader(
              resource.provider_name as `${SdkModels.CloudProviderCode}`
            )}
      </CellWrapper>
    )
  }

  if ('provider' in resource) {
    const { code_human_readable: providerName, code: iconName } =
      resource.provider
    return (
      <CellWrapper value={providerName}>{iconLoader(iconName)}</CellWrapper>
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

const ResourceServerRegion = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('server_region', resource as any)

const ResourceNetworkRegion = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('network_region', resource as any)

const ResourceSubnetZone = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('subnet_zone', resource as any)

const ResourceCurrentVersion = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('current_version', resource as any)

const ResourceCredential = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('credential', resource as any)

const ResourceRepository = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('repository', resource as any)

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

const ResourceValue = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('value', resource as any)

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
  ResourceServerRegion,
  ResourceNetworkRegion,
  ResourceSubnetZone,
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
  ResourceValue,
  ResourceVirtualHosts,
  ResourceCredential,
  EnvironmentTypeHumanReadable,
  ResourceCreatedByUser,
  getResourceId,
  getResourceProjectId,
  getResourceTeam,
}
