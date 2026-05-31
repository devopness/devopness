import type { SdkModels } from '@devopness/sdk-js'
import { Tooltip } from '@devopness/ui-react'
import { capitalize } from 'lodash'
import NavigationLink from 'src/components/NavigationLink'
import { resourceDataToDetails } from 'src/components/Resources/Details/helpers'
import CellWrapper from 'src/components/Table/CellWrapper'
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
import iconLoader from 'src/helpers/iconLoader'
import { getColor, getFont, getMiniCardBackground } from 'src/helpers/theme'
import type { UseResourceListData } from 'src/hooks/useResourceList'
import getHumanReadableCronFrequency from 'src/utils/getHumanReadableCronFrequency'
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

/**
 * TODO: update this comment after ResourcesSummary is fully refactored
 * Shared utility functions for formatting resource data in summary views.
 * Used by both LegacyResourcesSummary and new specialized hooks.
 */
export function resourceSummaryToDetails<
  Name extends keyof typeof resourceDataToDetails,
>(fieldName: Name, resource: Record<Name, any>) {
  const props = resourceDataToDetails[fieldName](resource as any)

  if (!isDefined(props)) return undefined

  const { label: _, ...status } = props

  return <DetailsContent {...status} />
}

const EnvironmentTypeHumanReadable = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('type', resource as any)

function getResourceId(resource: UseResourceListData[number]) {
  if ('id' in resource) return resource.id
  if ('user' in resource) return resource.user?.id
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

const ResourceCidrBlock = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('cidr_block', resource as any)

const ResourceCommand = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('command', resource as any)

const ResourceCreatedByUser = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('created_by_user', resource as any)

const ResourceCredential = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('credential', resource as any)

const ResourceCurrentVersion = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('current_version', resource as any)

function ResourceDirection(resource: UseResourceListData[number]) {
  if ('direction' in resource) {
    return capitalize(resource.direction)
  }

  return undefined
}

function ResourceFrequency(resource: UseResourceListData[number]) {
  if ('pattern' in resource) {
    const { ok, value: patternHumanReadable } = getHumanReadableCronFrequency(
      resource.pattern
    )

    if (!ok) return `${resource.pattern_human_readable} (${resource.pattern})`

    return `${patternHumanReadable} (${resource.pattern})`
  }

  return undefined
}

const ResourceIpAddress = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('ip_address', resource as any)

const ResourceLastActionStatus = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('last_action_status', resource as any)

function ResourceName({
  resourceType,
  name,
  detailsPageUrl,
  hideDefaultResourceIcon = false,
  tooltip,
  useDynamicColor = false,
}: {
  resourceType: ResourceTypePlural | DevopnessResourceTypePlural
  name: string | undefined | null
  detailsPageUrl: string | undefined
  hideDefaultResourceIcon?: boolean
  tooltip?: string
  useDynamicColor?: boolean
}) {
  if (!isDefined(name)) {
    return undefined
  }

  const nameHash = name
    .split('')
    .reduce((sum, char) => sum + char.charCodeAt(0), 0)

  const icon = useDynamicColor ? (
    <span
      style={{
        fontSize: '11px',
        fontWeight: '700',
        fontFamily: getFont('roboto'),
        textTransform: 'uppercase',
      }}
    >
      {name.charAt(0)}
    </span>
  ) : (
    resourceTypeToIcon[formatResourceTypePluralToSingular(resourceType)] ||
    (!hideDefaultResourceIcon ? (
      <DefaultResourceIcon char={name.at(0) ?? EMPTY_CONTENT} />
    ) : undefined)
  )

  const iconBackgroundColor = useDynamicColor
    ? getMiniCardBackground(nameHash)
    : getColor(
        resourceTypeToColor[formatResourceTypePluralToSingular(resourceType)]
      )

  return (
    <CellWrapper
      icon={icon}
      iconTooltip={formatResourceTypePluralToHumanReadable(resourceType)}
      iconBackgroundColor={iconBackgroundColor}
      value={
        <div
          style={{
            display: 'flex',
            gap: '5px',
          }}
        >
          <ConditionalWrapper
            condition={detailsPageUrl}
            wrapper={(children) => (
              <NavigationLink
                isExternalUrl={false}
                to={detailsPageUrl}
                style={{
                  marginRight: 0,
                }}
              >
                {children}
              </NavigationLink>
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

const ResourceNetworkRegion = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('network_region', resource as any)

const ResourceNetworkRulePort = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('network_rule_port', resource as any)

function ResourceProtocol(resource: UseResourceListData[number]) {
  if ('protocol' in resource) {
    return resource.protocol.toUpperCase()
  }

  return undefined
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

    // For source provider credentials, append authentication method
    const isSourceProvider =
      'provider_type' in resource &&
      resource.provider_type === 'source_provider'
    const hasAuthType =
      'provider_auth_type_human_readable' in resource &&
      resource.provider_auth_type_human_readable

    const displayValue =
      isSourceProvider && hasAuthType
        ? `${providerName} ${resource.provider_auth_type_human_readable}`
        : providerName

    return (
      <CellWrapper value={displayValue}>{iconLoader(iconName)}</CellWrapper>
    )
  }

  // For resources that inherit provider from parent (e.g., subnets from network)
  if ('network' in resource && isDefined((resource as any).network)) {
    const network = (resource as any).network
    if ('provider_name' in network) {
      return (
        <CellWrapper value={network.provider_name_human_readable}>
          {network.provider_name === 'self-hosted'
            ? iconLoader(
                network.provider_name,
                12,
                getColor(SELF_HOSTED_SERVER_ICON_COLOR)
              )
            : iconLoader(
                network.provider_name as `${SdkModels.CloudProviderCode}`
              )}
        </CellWrapper>
      )
    }
  }

  return undefined
}

const ResourceRepository = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('repository', resource as any)

const ResourceServerRegion = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('server_region', resource as any)

const ResourceSslCertificate = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('active', {
    active:
      'ssl_certificate' in resource
        ? resource.ssl_certificate?.active
        : undefined,
  })

const ResourceStack = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('stack', resource as any)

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

const ResourceSubnetZone = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('subnet_zone', resource as any)

const ResourceTeamInvitationStatus = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('team_invitation_status', resource as any)

const ResourceValue = (resource: UseResourceListData[number]) =>
  resourceSummaryToDetails('value', resource as any)

function ResourceVirtualHosts(resource: UseResourceListData[number]) {
  if ('virtual_hosts' in resource) {
    if (!isDefined(resource.virtual_hosts)) return undefined
    return 'Enabled'
  }
  return undefined
}

function ResourceOrganization(resource: UseResourceListData[number]) {
  if ('organization' in resource && resource.organization) {
    const orgName = resource.organization.name
    const orgUrlSlug = resource.organization.url_slug

    if (!orgUrlSlug) return orgName

    return (
      <DetailsContent
        isResourceUrl
        url={`/@${orgUrlSlug}`}
        value={orgName}
      />
    )
  }

  return undefined
}

export {
  EnvironmentTypeHumanReadable,
  getResourceId,
  getResourceProjectId,
  getResourceTeam,
  ResourceCidrBlock,
  ResourceCommand,
  ResourceCreatedByUser,
  ResourceCredential,
  ResourceCurrentVersion,
  ResourceDirection,
  ResourceFrequency,
  ResourceIpAddress,
  ResourceLastActionStatus,
  ResourceName,
  ResourceNetworkRegion,
  ResourceNetworkRulePort,
  ResourceOrganization,
  ResourceProtocol,
  ResourceProvider,
  ResourceRepository,
  ResourceServerRegion,
  ResourceSslCertificate,
  ResourceStack,
  ResourceStatus,
  ResourceSubnetZone,
  ResourceTeamInvitationStatus,
  ResourceValue,
  ResourceVirtualHosts,
}
