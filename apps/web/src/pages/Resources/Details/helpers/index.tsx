import React from 'react'

import { SdkModels } from '@devopness/sdk-js'
import type { Icon } from '@devopness/ui-react'
import { getColor } from '@devopness/ui-react'
import { capitalize } from 'lodash'

import { AddResourceButton } from '../AddResourceButton'
import type { IconProps, ViewDetails } from 'src/components/ViewDetails'
import { actionStatusToColor, actionStatusToIcon } from 'src/constants/action'
import {
  invitationStatusToColor,
  invitationStatusToIcon,
} from 'src/constants/invitation'
import { resourceTypeHumanReadable as labels } from 'src/constants/resourceTypes'
import { comparePaths } from 'src/helpers/comparePaths'
import type { UseResourceData } from 'src/hooks/useResource'
import { VISIBILITY_OPTIONS } from 'src/pages/Variables/Mutate/DetailsStep'
import { joinPaths } from 'src/utils/joinPaths'
import {
  getOsInfoFromVersionCode,
  getResourceName,
  getResourceNameUrl,
} from 'src/utils/resourceType'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

const SSL_CERTIFICATE_ICONS = {
  active: {
    name: 'lock',
    color: getColor('green.600'),
    tooltip: `
      This ${labels.virtualHost} has an active ${labels.sslCertificate}.
      All communication with its website is encrypted using HTTPS/TLS.
    `,
  },
  inactive: {
    name: 'lockOpen',
    color: getColor('gray.400'),
    tooltip: `
      This ${labels.virtualHost} DOES NOT have an active ${labels.sslCertificate}.
    `,
  },
} as const

const OS_SUPPORT_CYCLE_ICONS = {
  supported: {
    name: 'checkCircle',
    color: getColor('green.600'),
  },
  unsupported: {
    name: 'warning',
    color: getColor('amber.400'),
  },
  endOfLife: {
    name: 'error',
    color: getColor('red.500'),
  },
} as const satisfies Record<string, IconProps>

function getSupportStatus(
  versionInfo: SdkModels.OperatingSystemVersion
): keyof typeof OS_SUPPORT_CYCLE_ICONS {
  const now = new Date()
  const standardSupportEnd = new Date(versionInfo.end_standard_support_at)
  const endOfLifeDate = new Date(versionInfo.end_of_life_at)

  if (now < standardSupportEnd) {
    return 'supported'
  } else if (now < endOfLifeDate) {
    return 'unsupported'
  } else {
    return 'endOfLife'
  }
}

type ViewDetailsProps = React.ComponentPropsWithoutRef<typeof ViewDetails>
type ResourceDataToViewDetails = (
  data: NonNullable<UseResourceData>
) => ViewDetailsProps['data'][number]['items'][number] | undefined

const resourceDataToDetails = {
  target_human_readable: (data) => {
    // TODO: update this condition when variables and files are separate data strutctures
    if (
      'target_human_readable' in data &&
      data.target !== 'resource-config-file'
    ) {
      return {
        label: 'target',
        value: data.target_human_readable,
      }
    }
    return {
      label: 'target',
      value: undefined,
    }
  },
  name: (data) => ({
    label: 'name',
    value: getResourceName(data),
    url: getResourceNameUrl(data),
  }),
  value: (data) => {
    if ('value' in data) {
      return {
        label: 'value',
        value: data.value,
        copyToClipboard: data.target !== 'resource-config-file',
        hidden: data.target === 'resource-config-file',
      }
    }
    return {
      label: 'value',
      value: undefined,
    }
  },
  variable_hidden: (data) => {
    const defaultFieldSettings = {
      label: 'visibility',
      value: undefined,
    }

    if ('hidden' in data) {
      return {
        ...defaultFieldSettings,
        value: VISIBILITY_OPTIONS.find(({ value }) => data.hidden === value)
          ?.label,
      }
    }

    return defaultFieldSettings
  },
  issuer_human_readable: (data) => {
    if ('issuer_human_readable' in data) {
      return {
        label: 'issuer',
        value: data.issuer_human_readable,
      }
    }
    return {
      label: 'issuer',
      value: undefined,
    }
  },
  validation_level: (data) => {
    if ('validation_level' in data) {
      return {
        label: 'validation level',
        value: data.validation_level,
      }
    }
    return {
      label: 'validation level',
      value: undefined,
    }
  },
  active: (data) => {
    if ('active' in data && !('hostname' in data)) {
      return {
        label: 'status',
        value: isDefined(data.active)
          ? data.active
            ? 'Active'
            : 'Inactive'
          : undefined,
        icon: isDefined(data.active)
          ? {
              ...SSL_CERTIFICATE_ICONS[data.active ? 'active' : 'inactive'],
              tooltip: data.active
                ? `This ${labels.sslCertificate} is active. All communication using this certificate is encrypted using HTTPS/TLS.`
                : `This ${labels.sslCertificate} is not active. Communication is not encrypted using HTTPS/TLS.`,
            }
          : undefined,
      }
    }
    return {
      label: 'status',
      value: undefined,
    }
  },
  expires_at: (data) => {
    if ('expires_at' in data) {
      return {
        label: 'expires at',
        value: formatDateTime(data.expires_at),
      }
    }
    return {
      label: 'expires at',
      value: undefined,
    }
  },
  last_renewed_at: (data) => {
    if ('last_renewed_at' in data) {
      return {
        label: 'last renewed at',
        value: formatDateTime(data.last_renewed_at),
      }
    }
    return {
      label: 'last renewed at',
      value: undefined,
    }
  },
  provider_name_human_readable: (data) => {
    const label = 'cloud provider'

    if (
      'provider_name_human_readable' in data &&
      isDefined(data.provider_name_human_readable)
    ) {
      return {
        label,
        icon:
          'provider_name' in data && isDefined(data.provider_name)
            ? data.provider_name
            : undefined,
        value: data.provider_name_human_readable,
      }
    }

    if ('provider' in data && typeof data.provider === 'object') {
      const { code_human_readable: providerName, code: iconName } =
        data.provider

      return {
        label: 'provider',
        value: providerName,
        icon: iconName,
      }
    }

    if ('credential' in data) {
      const provider = data.credential?.provider

      return {
        label,
        value: provider?.code_human_readable,
        icon: provider?.code,
      }
    }

    return {
      label,
      value: undefined,
    }
  },
  server_region: (data) => {
    const defaultFieldSettings = {
      label: 'region',
      value: undefined,
    }

    // Server Details page
    if (
      'provision_input' in data &&
      isDefined(data.provision_input.settings) &&
      'region_human_readable' in data.provision_input.settings
    ) {
      return {
        ...defaultFieldSettings,
        value: data.provision_input.settings.region_human_readable,
      }
    }

    // Server Summary page
    if ('region_human_readable' in data) {
      return {
        ...defaultFieldSettings,
        value: data.region_human_readable as string,
      }
    }

    return defaultFieldSettings
  },
  server_instance_type: (data) => {
    const defaultFieldSettings = {
      label: 'instance type',
      value: undefined,
    }

    if (
      'provision_input' in data &&
      isDefined(data.provision_input.settings) &&
      'instance_type' in data.provision_input.settings
    ) {
      return {
        ...defaultFieldSettings,
        value: data.provision_input.settings.instance_type,
      }
    }

    return defaultFieldSettings
  },
  server_storage_size: (data) => {
    const defaultFieldSettings = {
      label: 'disk size',
      value: undefined,
    }

    if (
      'provision_input' in data &&
      isDefined(data.provision_input.settings) &&
      'storage_size' in data.provision_input.settings
    ) {
      return {
        ...defaultFieldSettings,
        value: `${data.provision_input.settings.storage_size} GB`,
      }
    }

    return defaultFieldSettings
  },
  network_region: (data) => {
    const defaultFieldSettings = {
      label: 'region',
      value: undefined,
    }

    if (
      !('provision_input' in data) ||
      !isDefined(data.provision_input.settings)
    ) {
      return defaultFieldSettings
    }

    const provisionInputSettings = data.provision_input.settings

    if ('region_human_readable' in provisionInputSettings) {
      return {
        ...defaultFieldSettings,
        value: provisionInputSettings.region_human_readable,
      }
    }

    return defaultFieldSettings
  },
  subnet_zone: (data) => {
    const defaultFieldSettings = {
      label: 'zone',
      value: undefined,
    }

    if (
      !('provision_input' in data) ||
      !isDefined(data.provision_input.settings)
    ) {
      return defaultFieldSettings
    }

    const provisionInputSettings = data.provision_input.settings

    if ('zone' in provisionInputSettings) {
      return {
        ...defaultFieldSettings,
        value: provisionInputSettings.zone,
      }
    }

    return defaultFieldSettings
  },
  os_version_code: (data) => {
    if ('os_version_code' in data && isDefined(data.os_version_code)) {
      const OS_WITHOUT_MINOR = [
        'centos_7',
      ] satisfies Array<`${SdkModels.CloudOsVersionCode}`>

      const { name } = getOsInfoFromVersionCode(
        (
          OS_WITHOUT_MINOR as unknown as TypeGuardReadonlyArray<
            (typeof OS_WITHOUT_MINOR)[number]
          >
        ).includes(data.os_version_code)
          ? `${data.os_version_code}_noMinor`
          : data.os_version_code
      )

      const status = getSupportStatus(data.os)
      const statusConfig = OS_SUPPORT_CYCLE_ICONS[status]
      const statusDate =
        status === 'supported'
          ? data.os.end_standard_support_at
          : data.os.end_of_life_at

      return {
        label: 'operating system',
        icon: name,
        value: data.os.os_version_code_human_readable,
        statusIcon: statusConfig,
        tooltip: {
          value:
            status === 'supported'
              ? `This version is supported until ${formatDateTime(data.os.end_standard_support_at)}`
              : status === 'unsupported'
                ? `This version is not currently supported and it will reach end of life in ${formatDateTime(data.os.end_of_life_at)}`
                : `This version has reached end of life in ${formatDateTime(data.os.end_of_life_at)}`,
        },
      }
    }
    return {
      label: 'operating system',
      value: undefined,
    }
  },
  ip_address: (data) => {
    if ('ip_address' in data) {
      return {
        label: 'IP',
        value: data.ip_address,
        copyToClipboard: true,
      }
    }
    return {
      label: 'IP',
      value: undefined,
    }
  },
  ssh_port: (data) => {
    const defaultFieldSettings = {
      label: 'SSH port',
      value: undefined,
    }

    if ('ssh_port' in data) {
      return {
        ...defaultFieldSettings,
        value: data.ssh_port,
      }
    }

    return defaultFieldSettings
  },
  network_rule_port: (data) => {
    const defaultFieldSettings = {
      label: 'port',
      value: undefined,
    }

    if ('port' in data) {
      return {
        ...defaultFieldSettings,
        value: data.port,
      }
    }

    return defaultFieldSettings
  },
  operation_human_readable: (data) => {
    if ('operation_human_readable' in data) {
      return {
        label: 'operation',
        value: data.operation_human_readable,
      }
    }
    return {
      label: 'operation',
      value: undefined,
    }
  },
  max_parallel_actions: (data) => {
    if ('max_parallel_actions' in data) {
      return {
        label: 'max parallel actions',
        value: data.max_parallel_actions || 'Unlimited',
      }
    }
    return {
      label: 'max parallel actions',
      value: undefined,
    }
  },
  status: (data) => {
    if ('status' in data) {
      return {
        label: 'status',
        value: data.status,
      }
    }
    return {
      label: 'status',
      value: undefined,
    }
  },
  type: (data) => {
    if ('type' in data) {
      return {
        label: 'type',
        value: capitalize(data.type),
      }
    }
    return {
      label: 'type',
      value: undefined,
    }
  },
  provider_type_human_readable: (data) => {
    const defaultFieldSettings = {
      label: 'provider type',
      value: undefined,
    }

    if ('provider_type_human_readable' in data) {
      return {
        ...defaultFieldSettings,
        value: data.provider_type_human_readable,
      }
    }

    return defaultFieldSettings
  },
  team_invitation_target: (data) => {
    const defaultFieldSettings = {
      label: 'target',
      value: undefined,
      copyToClipboard: true,
      disableTextWrap: true,
    }

    const invitation = data as SdkModels.InvitationRelation

    if (!isDefined(invitation.type ?? undefined)) return defaultFieldSettings

    if (invitation.type == SdkModels.TeamInvitationType.Private) {
      return {
        ...defaultFieldSettings,
        value: invitation.email,
      }
    }

    if (invitation.type == SdkModels.TeamInvitationType.Public) {
      const baseUrl = process.env.DEVOPNESS_URL_WEB_APP as string

      const inviteUrl = new URL(
        `/teams-invitations/${invitation.id}/accept`,
        baseUrl
      )

      inviteUrl.search = new URLSearchParams({
        token: invitation.token as string,
        team: invitation.team?.name ?? '',
        project: invitation.project?.name ?? '',
      }).toString()

      return {
        ...defaultFieldSettings,
        value: 'Link to Invitation',
        url: inviteUrl.toString(),
        isResourceUrl: false,
      }
    }

    return defaultFieldSettings
  },
  team_invitation_status: (data) => {
    const defaultFieldSettings = {
      label: 'status',
      value: undefined,
    }

    if ('team' in data) {
      return {
        ...defaultFieldSettings,
        value: data.status_human_readable,
        icon: data.status
          ? {
              name: invitationStatusToIcon[data.status],
              color: getColor(invitationStatusToColor[data.status]),
            }
          : undefined,
      }
    }

    return defaultFieldSettings
  },
  type_human_readable: (data) => {
    if ('type_human_readable' in data) {
      return {
        label: 'type',
        value: data.type_human_readable,
      }
    }
    return {
      label: 'type',
      value: undefined,
    }
  },

  cidr_block: (data) => {
    if ('cidr_block' in data) {
      return {
        copyToClipboard: true,
        label: 'CIDR block',
        value: data.cidr_block,
      }
    }

    if ('provision_input' in data && isDefined(data.provision_input.settings)) {
      const provisionInputSettings = data.provision_input.settings
      return {
        copyToClipboard: true,
        label: 'CIDR block',
        value:
          'cidr_block' in provisionInputSettings
            ? provisionInputSettings.cidr_block
            : undefined,
      }
    }

    return {
      label: 'CIDR block',
      value: undefined,
    }
  },
  protocol: (data) => {
    if ('protocol' in data) {
      // This validation is because the API returns 'any' and 'any' should be transformed to 'Any', meanwhile 'tcp' and 'udp' should be transformed to 'TCP' and 'UDP'
      // TODO: Once API implement human_readable_protocol, this validation should be removed
      if (data.protocol === 'any')
        return {
          label: 'protocol',
          value: capitalize(data.protocol),
        }
      return {
        label: 'protocol',
        value: data.protocol.toLocaleUpperCase(),
      }
    }
    return {
      label: 'protocol',
      value: undefined,
    }
  },
  version: (data) => {
    if ('version' in data) {
      return {
        label: 'version',
        value: data.version ?? undefined,
      }
    }
    return {
      label: 'version',
      value: undefined,
    }
  },
  description: (data) => {
    if ('description' in data) {
      return {
        label: 'description',
        value: data.description ?? undefined,
      }
    }
    return {
      label: 'description',
      value: undefined,
    }
  },
  command: (data) => {
    const defaultFieldSettings = {
      label: 'command',
      /**
       * This is a temporary prop to keep the layout consistent
       *
       * This will become the default behavior in the future
       * When successfully implemented, this should be removed
       *
       * @see {@link https://devopness.atlassian.net/browse/DVN-17677 | DVN-17677}
       */
      disableTextWrap: true,
      value: undefined,
    }

    if (!('command' in data)) {
      return defaultFieldSettings
    }

    return {
      ...defaultFieldSettings,
      copyToClipboard: true,
      value: data.command,
    }
  },
  run_as_user: (data) => {
    if ('run_as_user' in data) {
      return {
        label: 'run as user',
        value: data.run_as_user,
      }
    }
    return {
      label: 'run as user',
      value: undefined,
    }
  },
  working_directory: (data) => {
    if ('working_directory' in data) {
      return {
        label: 'working directory',
        value: data.working_directory,
      }
    }
    return {
      label: 'working directory',
      value: undefined,
    }
  },
  process_count: (data) => {
    if ('process_count' in data) {
      return {
        label: 'processes to keep',
        value: data.process_count,
      }
    }
    return {
      label: 'processes to keep',
      value: undefined,
    }
  },
  direction: (data) => {
    if ('direction' in data) {
      return {
        label: 'direction',
        value: data.direction,
      }
    }
    return {
      label: 'direction',
      value: undefined,
    }
  },
  pattern: (data) => {
    if ('pattern' in data) {
      return {
        label: 'frequency',
        value: `${data.pattern_human_readable} (${data.pattern})`,
      }
    }
    return {
      label: 'frequency',
      value: undefined,
    }
  },
  is_auto_generated: (data) => {
    if ('is_auto_generated' in data) {
      return {
        label: 'auto generated',
        value: data.is_auto_generated,
      }
    }
    return {
      label: 'auto generated',
      value: undefined,
    }
  },
  credential: (data) => {
    const label = labels.credential

    if (!('credential' in data) || !isDefined(data.credential)) {
      return {
        label,
        value: undefined,
      }
    }

    const resourceDetailsPathname =
      '/projects/:projectId/environments/:environmentId/:resourceType/:resourceId'

    const currentPathname = location.pathname as
      | `/projects/:projectId/environments/:environmentId/:resourceType`
      | typeof resourceDetailsPathname

    const isResourceDetailsPage = comparePaths(
      resourceDetailsPathname,
      currentPathname
    )

    return {
      label,
      value: data.credential?.name,
      icon: data.credential?.provider.code,
      isResourceUrl: true,
      url: joinPaths(
        isResourceDetailsPage
          ? [
              currentPathname as Extract<typeof currentPathname,
                `${string}/:resourceId`>,
              '../../',
              'credentials',
              String(data.credential?.id) as ':credentialId',
            ]
          : [
              currentPathname as Extract<typeof currentPathname,
                `${string}/:resourceType`>,
              '../',
              'credentials',
              String(data.credential?.id) as ':credentialId',
            ]
      ),
    }
  },
  repository: (data) => {
    const label = 'repository'

    if (!('repository' in data)) {
      return {
        label,
        value: undefined,
      }
    }

    return {
      label,
      icon: data.credential?.provider.code,
      value: isDefined(data.credential)
        ? `${data.credential.provider.code_human_readable}: ${data.repository}`
        : data.repository,
      url: isDefined(data.credential)
        ? `https://${data.credential.provider.code}.com/${data.repository}`
        : undefined,
    }
  },
  stack: (data) => {
    const defaultFieldSettings = {
      label: 'stack',
      /**
       * This is a temporary prop to keep the layout consistent
       *
       * This will become the default behavior in the future
       * When successfully implemented, this should be removed
       *
       * @see {@link https://devopness.atlassian.net/browse/DVN-17677 | DVN-17677}
       */
      disableTextWrap: true,
      value: undefined,
    }

    if (!('programming_language' in data)) {
      return defaultFieldSettings
    }

    if (data.framework === 'none') {
      if (data.engine_version === 'none') {
        return {
          ...defaultFieldSettings,
          icon: data.programming_language as Icon,
          value: data.programming_language_human_readable,
        }
      }

      return {
        ...defaultFieldSettings,
        icon: data.programming_language as Icon,
        value: `${data.programming_language_human_readable} ${data.engine_version}`,
      }
    }

    const frameworkHumanReadable = data.framework_human_readable
    const programmingLanguageHumanReadable =
      data.programming_language_human_readable

    return {
      ...defaultFieldSettings,
      icon: `${data.programming_language}-${data.framework}` as Icon,
      value: `${frameworkHumanReadable} (${programmingLanguageHumanReadable} ${data.engine_version})`,
    }
  },
  fingerprint: (data) => {
    if ('fingerprint' in data) {
      return {
        label: 'fingerprint',
        value: data.fingerprint,
      }
    }
    return {
      label: 'fingerprint',
      value: undefined,
    }
  },
  email: (data) => {
    if ('email' in data) {
      return {
        label: 'email',
        value: data.email,
        copyToClipboard: true,
        disableTextWrap: true,
      }
    }

    return {
      label: 'email',
      value: undefined,
    }
  },
  install_dependencies_command: (data) => {
    if ('install_dependencies_command' in data) {
      return {
        label: 'install dependencies command',
        value: data.install_dependencies_command,
      }
    }
    return {
      label: 'install dependencies command',
      value: undefined,
    }
  },
  build_command: (data) => {
    if ('build_command' in data) {
      return {
        label: 'build command',
        value: data.build_command,
      }
    }
    return {
      label: 'build command',
      value: undefined,
    }
  },
  root_directory: (data) => {
    if ('root_directory' in data) {
      return {
        label: 'root directory',
        value: data.root_directory,
      }
    }
    return {
      label: 'root directory',
      value: undefined,
    }
  },
  default_branch: (data) => {
    if ('default_branch' in data) {
      return {
        label: 'default branch',
        value: data.default_branch,
      }
    }
    return {
      label: 'default branch',
      value: undefined,
    }
  },
  deployments_keep: (data) => {
    if ('deployments_keep' in data) {
      return {
        label: 'deployments to keep',
        value: data.deployments_keep,
      }
    }
    return {
      label: 'deployments to keep',
      value: undefined,
    }
  },
  created_at: (data) => {
    if ('created_at' in data) {
      return {
        label: 'created at',
        value: formatDateTime(data.created_at),
      }
    }
    return {
      label: 'created at',
      value: undefined,
    }
  },
  updated_at: (data) => {
    if ('updated_at' in data) {
      return {
        label: 'updated at',
        value: formatDateTime(data.updated_at),
      }
    }
    return {
      label: 'updated at',
      value: undefined,
    }
  },
  created_by_user: (data) => {
    const defaultFieldSettings = {
      label: 'created by',
      /**
       * This is a temporary prop to keep the layout consistent
       *
       * This will become the default behavior in the future
       * When successfully implemented, this should be removed
       *
       * @see {@link https://devopness.atlassian.net/browse/DVN-17677 | DVN-17677}
       */
      disableTextWrap: true,
      value: undefined,
    }

    if ('created_by_user' in data) {
      return {
        ...defaultFieldSettings,
        value: data.created_by_user?.name,
      }
    }

    return defaultFieldSettings
  },
  current_version: (data) => {
    const defaultFieldSettings = {
      label: 'current version',
      value: undefined,
    }

    if (!('last_deployments' in data)) {
      return defaultFieldSettings
    }

    const lastLiveDeployment = data.last_deployments?.live

    if (!isDefined(lastLiveDeployment?.action_data)) {
      return defaultFieldSettings
    }

    const { commit, deployment } = lastLiveDeployment.action_data

    const MAX_HASH_DISPLAY_LENGTH = 8
    const hash = commit.hash.slice(0, MAX_HASH_DISPLAY_LENGTH)

    const MAX_SOURCE_REF_DISPLAY_LENGTH = 25
    const source_ref = isDefined(deployment.source_ref)
      ? `${deployment.source_ref.slice(0, MAX_SOURCE_REF_DISPLAY_LENGTH)}${
          // Add ellipsis if source_ref.length exceeds MAX_SOURCE_REF_DISPLAY_LENGTH
          deployment.source_ref.length >= MAX_SOURCE_REF_DISPLAY_LENGTH
            ? '...'
            : ''
        }`
      : undefined

    const value = `${hash}${
      deployment.source_type !== 'commit' && isDefined(source_ref)
        ? ` (${source_ref})`
        : ''
    }`

    return {
      ...defaultFieldSettings,
      value,
      url: commit.url,
      tooltip: {
        value: commit.message,
      },
    }
  },
  operation_type: (data) => {
    if ('operation_human_readable' in data) {
      return {
        label: 'operation type',
        value: data.operation_human_readable,
      }
    }
    return {
      label: 'operation type',
      value: undefined,
    }
  },
  application_listen_address: (data) => {
    if ('application_listen_address' in data) {
      return {
        label: 'application listen address',
        value: data.application_listen_address as string,
      }
    }
    return {
      label: 'application listen address',
      value: undefined,
    }
  },
  last_action_status: (data) => {
    const label = 'last action status'

    if ('last_action' in data) {
      return {
        label,
        value: data.last_action
          ? `${data.last_action.status_human_readable} (${data.last_action.type_human_readable})`
          : undefined,
        icon: data.last_action
          ? {
              name: actionStatusToIcon[data.last_action.status],
              color: getColor(actionStatusToColor[data.last_action.status]),
            }
          : undefined,
        tooltip: isDefined(data.last_action?.completed_at)
          ? `Deployed at: ${formatDateTime(data.last_action.completed_at)}`
          : undefined,
        url: isDefined(data.last_action)
          ? {
              to: joinPaths([
                '/',
                'actions',
                String(data.last_action.id) as ':actionId',
              ]),
              hideUnderline: true,
            }
          : undefined,
      }
    }

    if ('last_deployments' in data) {
      const latestDeployment = data.last_deployments.latest

      return {
        label,
        value: latestDeployment
          ? `${latestDeployment.status_human_readable} (${latestDeployment.type_human_readable})`
          : undefined,
        tooltip: isDefined(latestDeployment?.completed_at)
          ? `Deployed at: ${formatDateTime(latestDeployment?.completed_at)}`
          : undefined,
        icon: latestDeployment
          ? {
              name: actionStatusToIcon[latestDeployment.status],
              color: getColor(actionStatusToColor[latestDeployment.status]),
            }
          : undefined,
        url: isDefined(latestDeployment)
          ? {
              to: joinPaths([
                '/',
                'actions',
                String(latestDeployment.id) as ':actionId',
              ]),
              hideUnderline: true,
            }
          : undefined,
      }
    }

    return {
      label,
      value: undefined,
    }
  },
  role: (_) => undefined,
  project_name: (_) => undefined,
  team_name: (_) => undefined,
  virtual_hosts: (data) => {
    if (!('virtual_hosts' in data))
      return {
        label: 'Virtual Hosts',
        value: undefined,
      }

    if (data.virtual_hosts.length === 0) {
      return {
        label: 'Virtual Hosts',
        value: (
          <>
            <AddResourceButton
              resourceTypePlural="virtual-hosts"
              url={joinPaths([
                location.pathname as `/projects/:projectId/environments/:environmentId/:resourceType/:resourceId`,
                '../../',
                'virtual-hosts',
                'add',
                `?application-id=${data.id}`,
              ])}
            />
          </>
        ),
        tooltip: {
          value: `This ${labels.application} does not have ${labels.virtualHosts}.
             Without a ${labels.virtualHost}, your ${labels.application}
             may not be publicly accessible. Click \`ADD ${labels.virtualHost.toUpperCase()}\` to
             add a ${labels.virtualHost} to this ${labels.application}.`,
        },
      }
    }

    if (data.virtual_hosts.length === 1) {
      const virtualHost = data.virtual_hosts[0]

      return {
        label: 'Virtual Hosts',
        value: virtualHost.name,
        url: joinPaths([
          location.pathname as '/projects/:projectId/environments/:environmentId/virtual-hosts/:virtualHostId',
          '../../',
          'virtual-hosts',
          String(virtualHost.id) as ':resourceId',
        ]),
        isResourceUrl: true,
        icon: SSL_CERTIFICATE_ICONS[
          virtualHost.ssl_certificate?.active ? 'active' : 'inactive'
        ],
      }
    }

    return {
      label: 'Virtual Hosts',
      tooltip: {
        value: `
          Number of ${labels.virtualHosts} associated to this ${labels.application}.
          Click to view the ${labels.virtualHosts} list.
        `,
      },
      value: data.virtual_hosts.length,
      isResourceUrl: true,
      url: joinPaths([
        location.pathname as '/projects/:projectId/environments/:environmentId/virtual-hosts/:virtualHostId',
        '#virtual-hosts',
      ]),
    }
  },
  daemons: (data) => {
    const label = 'Daemons'

    if (!('daemons' in data))
      return {
        label,
        value: undefined,
      }

    if (data.daemons.length === 0) {
      return {
        label,
        value: (
          <AddResourceButton
            resourceTypePlural="daemons"
            url={joinPaths([
              location.pathname as `/projects/:projectId/environments/:environmentId/:resourceType/:resourceId`,
              '../../',
              'daemons',
              'add',
              `?application-id=${data.id}`,
            ])}
          />
        ),
        tooltip: {
          value: `This ${labels.application} does not have ${labels.daemons}.
             You may need a ${labels.daemon} to keep the ${labels.application} running and restart automatically.
             Click \`ADD ${labels.daemon.toUpperCase()}\` to
             add a ${labels.daemon} to this ${labels.application}.`,
        },
      }
    }

    if (data.daemons.length === 1) {
      const daemon = data.daemons[0]

      return {
        label,
        value: daemon.name,
        url: joinPaths([
          location.pathname as `/projects/:projectId/environments/:environmentId/:resourceType/:resourceId`,
          '../../',
          'daemons',
          String(daemon.id) as ':resourceId',
        ]),
        isResourceUrl: true,
      }
    }

    return {
      label,
      tooltip: {
        value: `
          Number of ${labels.daemons} associated to this ${labels.application}.
          Click to view the ${labels.daemons} list.
        `,
      },
      value: data.daemons.length,
      isResourceUrl: true,
      url: joinPaths([
        location.pathname as `/projects/:projectId/environments/:environmentId/:resourceType/:resourceId`,
        '#daemons',
      ]),
    }
  },
  ssl_certificate: (data) => {
    if ('ssl_certificate' in data) {
      if (isDefined(data.ssl_certificate)) {
        return {
          label: 'SSL Certificate',
          value: data.ssl_certificate.name,
          url: joinPaths([
            location.pathname as '/projects/:projectId/environments/:environmentId/virtual-hosts/:virtualHostId',
            '../../',
            'ssl-certificates',
            String(data.ssl_certificate.id) as ':resourceId',
          ]),
          isResourceUrl: true,
          icon: SSL_CERTIFICATE_ICONS[
            data.ssl_certificate?.active ? 'active' : 'inactive'
          ],
        }
      }
      return {
        label: 'SSL Certificate',
        value: (
          <AddResourceButton
            resourceTypePlural="ssl-certificates"
            url={joinPaths([
              location.pathname as '/projects/:projectId/environments/:environmentId/virtual-hosts/:virtualHostId',
              '../../',
              'ssl-certificates',
              'add',
              `?virtual-host-id=${data.id}`,
            ])}
            disabled={data.type === 'ip-based'}
          />
        ),
        tooltip: {
          value:
            data.type === 'ip-based'
              ? `Cannot issue an ${labels.sslCertificate} for this ${labels.virtualHost}.
                 Only name-based ${labels.virtualHosts} are supported, as Let's Encrypt
                 does not issue ${labels.sslCertificates} for IP addresses.`
              : `This ${labels.virtualHost} DOES NOT have an active ${labels.sslCertificate}.
                 Click \`ADD ${labels.sslCertificate.toUpperCase()}\` to issue an ${labels.sslCertificate}.`,
        },
      }
    }
    return {
      label: 'SSL Certificate',
      value: undefined,
    }
  },
  application: (data) => {
    const label = 'Application'

    if (!('application' in data) || !isDefined(data.application))
      return {
        label,
        value: undefined,
      }

    return {
      label,
      value: data.application.name,
      url: joinPaths([
        location.pathname as `/projects/:projectId/environments/:environmentId/:resourceType/:resourceId`,
        '../../',
        'applications',
        String(data.application.id) as ':resourceId',
      ]),
      isResourceUrl: true,
    }
  },
  'team-memberships': (_) => undefined,
} as const satisfies Record<string, ResourceDataToViewDetails>

const applicationDeploymentSection = [
  'install_dependencies_command',
  'build_command',
  'root_directory',
  'default_branch',
  'deployments_keep',
] as const satisfies (keyof typeof resourceDataToDetails)[]

const detailsSection = [
  'created_at',
  'updated_at',
  'created_by_user',
] as const satisfies (keyof typeof resourceDataToDetails)[]

export {
  resourceDataToDetails,
  applicationDeploymentSection,
  detailsSection,
  OS_SUPPORT_CYCLE_ICONS,
}
