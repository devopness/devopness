import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import { Tooltip } from '@devopness/ui-react'
import { capitalize } from 'lodash'

import NavigationLink from 'src/components/NavigationLink'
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

function resourceSummaryToDetails<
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

/**
 * Returns either the email or the invitation link for a given resource.
 * For public team invitations, the link is constructed using the token, project, and team.
 *
 * @param resource - The resource object containing email or invitation data.
 * @param webAppBaseUrl - Optional base URL of the web app. Defaults to `process.env.DEVOPNESS_URL_WEB_APP`.
 * @returns The email or the invitation link, or undefined if it cannot be generated.
 */
function getResourceEmailOrInvitationLink(
  resource: UseResourceListData[number],
  webAppBaseUrl?: string
) {
  if ('email' in resource && isDefined(resource.email)) {
    return resource.email
  }

  if (
    'type' in resource &&
    resource.type === SdkModels.TeamInvitationType.Public
  ) {
    resource = resource as SdkModels.InvitationRelation

    if (!isDefined(resource.id) || !isDefined(resource.token)) {
      return undefined
    }

    const baseUrl = webAppBaseUrl ?? process.env.DEVOPNESS_URL_WEB_APP
    if (!isDefined(baseUrl)) return undefined

    const inviteUrl = new URL(
      `/teams-invitations/${resource.id}/accept`,
      baseUrl
    )
    inviteUrl.search = new URLSearchParams({
      token: resource.token,
      team: resource.team?.name ?? '',
      project: resource.project?.name ?? '',
    }).toString()

    return resourceSummaryToDetails('email', {
      email: inviteUrl.toString(),
    } as any)
  }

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
    return `${resource.pattern_human_readable} (${resource.pattern})`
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
}: {
  resourceType: ResourceTypePlural | DevopnessResourceTypePlural
  name: string | undefined | null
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
    return (
      <CellWrapper value={providerName}>{iconLoader(iconName)}</CellWrapper>
    )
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

export {
  EnvironmentTypeHumanReadable,
  getResourceId,
  getResourceProjectId,
  getResourceTeam,
  ResourceCidrBlock,
  getResourceEmailOrInvitationLink,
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
