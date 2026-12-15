import React from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import type {
  DetailsContentProps,
  DetailsIconProps,
  Icon,
  ViewDetails,
} from '@devopness/ui-react'
import { getColor } from '@devopness/ui-react'
import { capitalize } from 'lodash'
import { VISIBILITY_OPTIONS } from 'src/components/Forms/Variables/DetailsStep'
import { actionStatusToColor, actionStatusToIcon } from 'src/constants/action'
import { EMPTY_CONTENT } from 'src/constants/content'
import {
  invitationStatusToColor,
  invitationStatusToIcon,
} from 'src/constants/invitation'
import { resourceTypeHumanReadable as labels } from 'src/constants/resourceTypes'
import { comparePaths } from 'src/helpers/comparePaths'
import type { UseResourceData } from 'src/hooks/useResource'
import { convertMegabytesToGB } from 'src/helpers/format'
import getHumanReadableCronFrequency from 'src/utils/getHumanReadableCronFrequency'
import { joinPaths } from 'src/utils/joinPaths'
import {
  getOsInfoFromVersionCode,
  getResourceName,
  getResourceNameUrl,
} from 'src/utils/resourceType'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { TypeGuardReadonlyArray } from 'src/utils/typeGuards'
import { isDefined } from 'src/utils/typeGuards'

import { AddResourceButton } from '../AddResourceButton'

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
    name: 'success',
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
} as const satisfies Record<string, DetailsIconProps>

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

const resourceDataToDetailsRaw = {
  target_human_readable: (data: NonNullable<UseResourceData>) => {
    // TODO: update this condition when variables and files are separate data strutctures
    if (
      'target_human_readable' in data &&
      (data as any).target !== 'resource-config-file'
    ) {
      return {
        label: 'target',
        value: (data as any).target_human_readable,
      }
    }
    return {
      label: 'target',
      value: undefined,
    }
  },
  name: (data: NonNullable<UseResourceData>) => ({
    label: 'name',
    value: getResourceName(data),
    url: getResourceNameUrl(data),
  }),
  value: (data: NonNullable<UseResourceData>) => {
    if ('value' in data) {
      return {
        label: 'value',
        value: (data as any).value,
        isCopyToClipboard: (data as any).target !== 'resource-config-file',
        isHidden: (data as any).target === 'resource-config-file',
      }
    }
    return {
      label: 'value',
      value: undefined,
    }
  },
  variable_hidden: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'visibility',
      value: undefined,
    }

    if ('hidden' in data) {
      return {
        ...defaultFieldSettings,
        value: VISIBILITY_OPTIONS.find(
          ({ value }) => (data as any).hidden === value
        )?.label,
      }
    }

    return defaultFieldSettings
  },
  issuer_human_readable: (data: NonNullable<UseResourceData>) => {
    if ('issuer_human_readable' in data) {
      return {
        label: 'issuer',
        value: (data as any).issuer_human_readable,
      }
    }
    return {
      label: 'issuer',
      value: undefined,
    }
  },
  validation_level: (data: NonNullable<UseResourceData>) => {
    if ('validation_level' in data) {
      return {
        label: 'validation level',
        value: (data as any).validation_level,
      }
    }
    return {
      label: 'validation level',
      value: undefined,
    }
  },
  active: (data: NonNullable<UseResourceData>) => {
    if ('active' in data && !('hostname' in data)) {
      return {
        label: 'status',
        value: isDefined((data as any).active)
          ? (data as any).active
            ? 'Active'
            : 'Inactive'
          : undefined,
        icon: isDefined((data as any).active)
          ? {
              ...SSL_CERTIFICATE_ICONS[
                (data as any).active ? 'active' : 'inactive'
              ],
              tooltip: (data as any).active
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
  expires_at: (data: NonNullable<UseResourceData>) => {
    if ('expires_at' in data) {
      return {
        label: 'expires at',
        value: formatDateTime((data as any).expires_at),
      }
    }
    return {
      label: 'expires at',
      value: undefined,
    }
  },
  connected_at: (data: NonNullable<UseResourceData>) => ({
    label: 'connected at',
    value:
      'connected_at' in data
        ? formatDateTime((data as any).connected_at)
        : undefined,
  }),
  last_connection_at: (data: NonNullable<UseResourceData>) => ({
    label: 'last connection at',
    value:
      'last_connection_at' in data && data.last_connection_at
        ? formatDateTime((data as any).last_connection_at)
        : undefined,
  }),
  connection_active: (data: NonNullable<UseResourceData>) => ({
    label: 'connection active',
    value:
      'connection_active' in data
        ? (data as any).connection_active
          ? 'Active'
          : 'Inactive'
        : undefined,
  }),
  last_renewed_at: (data: NonNullable<UseResourceData>) => {
    if ('last_renewed_at' in data) {
      return {
        label: 'last renewed at',
        value: formatDateTime((data as any).last_renewed_at),
      }
    }
    return {
      label: 'last renewed at',
      value: undefined,
    }
  },
  provider_name_human_readable: (data: NonNullable<UseResourceData>) => {
    const label = 'cloud provider'

    if (
      'provider_name_human_readable' in data &&
      isDefined((data as any).provider_name_human_readable)
    ) {
      return {
        label,
        icon:
          'provider_name' in data && isDefined((data as any).provider_name)
            ? (data as any).provider_name
            : undefined,
        value: (data as any).provider_name_human_readable,
      }
    }

    if ('provider' in data && typeof (data as any).provider === 'object') {
      const { code_human_readable: providerName, code: iconName } = (
        data as any
      ).provider

      return {
        label: 'provider',
        value: providerName,
        icon: iconName,
      }
    }

    if ('credential' in data) {
      const provider = (data as any).credential?.provider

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
  connection_type: (data: NonNullable<UseResourceData>) => {
    const label = 'connection type'

    if (
      'provider_auth_type_human_readable' in data &&
      isDefined((data as any).provider_auth_type_human_readable)
    ) {
      return {
        label,
        value: (data as any).provider_auth_type_human_readable,
      }
    }

    return {
      label,
      value: undefined,
    }
  },
  server_region: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'region',
      value: undefined,
    }

    // Server Details page
    if (
      'provision_input' in data &&
      isDefined((data as any).provision_input.settings) &&
      'region_human_readable' in (data as any).provision_input.settings
    ) {
      return {
        ...defaultFieldSettings,
        value: (data as any).provision_input.settings.region_human_readable,
      }
    }

    // Server Summary page
    if ('region_human_readable' in data) {
      return {
        ...defaultFieldSettings,
        value: (data as any).region_human_readable as string,
      }
    }

    return defaultFieldSettings
  },
  server_instance_type: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'instance type',
      value: undefined,
    }

    if (
      'provision_input' in data &&
      isDefined((data as any).provision_input.settings) &&
      'instance_type' in (data as any).provision_input.settings
    ) {
      return {
        ...defaultFieldSettings,
        value: (data as any).provision_input.settings.instance_type,
      }
    }

    return defaultFieldSettings
  },
  server_spec: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'spec',
      value: undefined,
    }

    // Server details only call this helper for server records, so the SDK's
    // `Server` model is the right source of truth for the provision payload.
    const instanceSpec = (data as SdkModels.Server).provision_input?.settings
      ?.instance_spec

    if (!isDefined(instanceSpec)) {
      return defaultFieldSettings
    }

    const { vcpus, memory } = instanceSpec

    if (!isDefined(vcpus) || !isDefined(memory)) {
      return defaultFieldSettings
    }

    return {
      ...defaultFieldSettings,
      value: `${vcpus} vCPUs, ${convertMegabytesToGB(memory)} GB RAM`,
    }
  },
  server_storage_size: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'disk size',
      value: undefined,
    }

    if (
      'provision_input' in data &&
      isDefined((data as any).provision_input.settings) &&
      'storage_size' in (data as any).provision_input.settings
    ) {
      return {
        ...defaultFieldSettings,
        value: `${(data as any).provision_input.settings.storage_size} GB`,
      }
    }

    return defaultFieldSettings
  },
  network_region: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'region',
      value: undefined,
    }

    if (
      !('provision_input' in data) ||
      !isDefined((data as any).provision_input.settings)
    ) {
      return defaultFieldSettings
    }

    const provisionInputSettings = (data as any).provision_input.settings

    if ('region_human_readable' in provisionInputSettings) {
      return {
        ...defaultFieldSettings,
        value: provisionInputSettings.region_human_readable,
      }
    }

    return defaultFieldSettings
  },
  subnet_zone: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'zone',
      value: undefined,
    }

    if (
      !('provision_input' in data) ||
      !isDefined((data as any).provision_input.settings)
    ) {
      return defaultFieldSettings
    }

    const provisionInputSettings = (data as any).provision_input.settings

    if ('zone' in provisionInputSettings) {
      return {
        ...defaultFieldSettings,
        value: provisionInputSettings.zone,
      }
    }

    return defaultFieldSettings
  },
  os_version_code: (data: NonNullable<UseResourceData>) => {
    if ('os_version_code' in data && isDefined((data as any).os_version_code)) {
      const OS_WITHOUT_MINOR = [
        'centos_7',
      ] satisfies Array<`${SdkModels.CloudOsVersionCode}`>

      const { name } = getOsInfoFromVersionCode(
        (
          OS_WITHOUT_MINOR as unknown as TypeGuardReadonlyArray<
            (typeof OS_WITHOUT_MINOR)[number]
          >
        ).includes((data as any).os_version_code)
          ? `${(data as any).os_version_code}_noMinor`
          : (data as any).os_version_code
      )

      const status = getSupportStatus((data as any).os)
      const statusConfig = OS_SUPPORT_CYCLE_ICONS[status]
      const statusDate =
        status === 'supported'
          ? (data as any).os.end_standard_support_at
          : (data as any).os.end_of_life_at

      return {
        label: 'operating system',
        icon: name,
        value: (data as any).os.os_version_code_human_readable,
        statusIcon: statusConfig,
        tooltip: {
          value:
            status === 'supported'
              ? `This version is supported until ${formatDateTime((data as any).os.end_standard_support_at)}`
              : status === 'unsupported'
                ? `This version is not currently supported and it will reach end of life in ${formatDateTime((data as any).os.end_of_life_at)}`
                : `This version has reached end of life in ${formatDateTime((data as any).os.end_of_life_at)}`,
        },
      }
    }
    return {
      label: 'operating system',
      value: undefined,
    }
  },
  ip_address: (data: NonNullable<UseResourceData>) => {
    if ('ip_address' in data) {
      return {
        label: 'IP',
        value: (data as any).ip_address,
        isCopyToClipboard: true,
      }
    }
    return {
      label: 'IP',
      value: undefined,
    }
  },
  ssh_port: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'SSH port',
      value: undefined,
    }

    if ('ssh_port' in data) {
      return {
        ...defaultFieldSettings,
        value: (data as any).ssh_port,
      }
    }

    return defaultFieldSettings
  },
  network_rule_port: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'port',
      value: undefined,
    }

    if ('port' in data) {
      return {
        ...defaultFieldSettings,
        value: (data as any).port,
      }
    }

    return defaultFieldSettings
  },
  operation_human_readable: (data: NonNullable<UseResourceData>) => {
    if ('operation_human_readable' in data) {
      return {
        label: 'operation',
        value: (data as any).operation_human_readable,
      }
    }
    return {
      label: 'operation',
      value: undefined,
    }
  },
  max_parallel_actions: (data: NonNullable<UseResourceData>) => {
    if ('max_parallel_actions' in data) {
      return {
        label: 'max parallel actions',
        value: (data as any).max_parallel_actions || 'Unlimited',
      }
    }
    return {
      label: 'max parallel actions',
      value: undefined,
    }
  },
  status: (data: NonNullable<UseResourceData>) => {
    if ('status' in data) {
      return {
        label: 'status',
        value: (data as any).status,
      }
    }
    return {
      label: 'status',
      value: undefined,
    }
  },
  type: (data: NonNullable<UseResourceData>) => {
    if ('type' in data) {
      return {
        label: 'type',
        value: capitalize((data as any).type),
      }
    }
    return {
      label: 'type',
      value: undefined,
    }
  },
  provider_type_human_readable: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'provider type',
      value: undefined,
    }

    if ('provider_type_human_readable' in data) {
      return {
        ...defaultFieldSettings,
        value: (data as any).provider_type_human_readable,
      }
    }

    return defaultFieldSettings
  },
  team_invitation_status: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'status',
      value: undefined,
    }

    if ('team' in data) {
      return {
        ...defaultFieldSettings,
        value: (data as any).status_human_readable,
        icon: (data as any).status
          ? {
              name: invitationStatusToIcon[
                (data as any).status as keyof typeof invitationStatusToIcon
              ],
              color: getColor(
                invitationStatusToColor[
                  (data as any).status as keyof typeof invitationStatusToColor
                ]
              ),
            }
          : undefined,
      }
    }

    return defaultFieldSettings
  },
  type_human_readable: (data: NonNullable<UseResourceData>) => {
    if ('type_human_readable' in data) {
      return {
        label: 'type',
        value: (data as any).type_human_readable,
      }
    }
    return {
      label: 'type',
      value: undefined,
    }
  },

  cidr_block: (data: NonNullable<UseResourceData>) => {
    if ('cidr_block' in data) {
      return {
        isCopyToClipboard: true,
        label: 'CIDR block',
        value: (data as any).cidr_block,
      }
    }

    if (
      'provision_input' in data &&
      isDefined((data as any).provision_input.settings)
    ) {
      const provisionInputSettings = (data as any).provision_input.settings
      return {
        isCopyToClipboard: true,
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
  protocol: (data: NonNullable<UseResourceData>) => {
    if ('protocol' in data) {
      // This validation is because the API returns 'any' and 'any' should be transformed to 'Any', meanwhile 'tcp' and 'udp' should be transformed to 'TCP' and 'UDP'
      // TODO: Once API implement human_readable_protocol, this validation should be removed
      if ((data as any).protocol === 'any')
        return {
          label: 'protocol',
          value: capitalize((data as any).protocol),
        }
      return {
        label: 'protocol',
        value: (data as any).protocol.toLocaleUpperCase(),
      }
    }
    return {
      label: 'protocol',
      value: undefined,
    }
  },
  version: (data: NonNullable<UseResourceData>) => {
    if ('version' in data) {
      return {
        label: 'version',
        value: (data as any).version ?? undefined,
      }
    }
    return {
      label: 'version',
      value: undefined,
    }
  },
  description: (data: NonNullable<UseResourceData>) => {
    if ('description' in data) {
      return {
        label: 'description',
        value: (data as any).description ?? undefined,
      }
    }
    return {
      label: 'description',
      value: undefined,
    }
  },
  command: (data: NonNullable<UseResourceData>) => {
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
      shouldDisableTextWrap: true,
      value: undefined,
    }

    if (!('command' in data)) {
      return defaultFieldSettings
    }

    return {
      ...defaultFieldSettings,
      isCopyToClipboard: true,
      value: (data as any).command,
    }
  },
  run_as_user: (data: NonNullable<UseResourceData>) => {
    if ('run_as_user' in data) {
      return {
        label: 'run as user',
        value: (data as any).run_as_user,
      }
    }
    return {
      label: 'run as user',
      value: undefined,
    }
  },
  working_directory: (data: NonNullable<UseResourceData>) => {
    if ('working_directory' in data) {
      return {
        label: 'working directory',
        value: (data as any).working_directory,
      }
    }
    return {
      label: 'working directory',
      value: undefined,
    }
  },
  process_count: (data: NonNullable<UseResourceData>) => {
    if ('process_count' in data) {
      return {
        label: 'processes to keep',
        value: (data as any).process_count,
      }
    }
    return {
      label: 'processes to keep',
      value: undefined,
    }
  },
  direction: (data: NonNullable<UseResourceData>) => {
    if ('direction' in data) {
      return {
        label: 'direction',
        value: (data as any).direction,
      }
    }
    return {
      label: 'direction',
      value: undefined,
    }
  },
  pattern: (data: NonNullable<UseResourceData>) => {
    if ('pattern' in data) {
      const { ok, value: patternHumanReadable } = getHumanReadableCronFrequency(
        (data as any).pattern
      )

      const frequencyValue = ok
        ? `${patternHumanReadable} (${(data as any).pattern})`
        : `${(data as any).pattern_human_readable} (${(data as any).pattern})`

      return {
        label: 'frequency',
        value: frequencyValue,
      }
    }
    return {
      label: 'frequency',
      value: undefined,
    }
  },
  is_auto_generated: (data: NonNullable<UseResourceData>) => {
    if ('is_auto_generated' in data) {
      return {
        label: 'auto generated',
        value: (data as any).is_auto_generated,
      }
    }
    return {
      label: 'auto generated',
      value: undefined,
    }
  },
  credential: (data: NonNullable<UseResourceData>) => {
    const label = labels.credential

    if (!('credential' in data) || !isDefined((data as any).credential)) {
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
      value: (data as any).credential?.name,
      icon: (data as any).credential?.provider.code,
      isResourceUrl: true,
      url: joinPaths(
        isResourceDetailsPage
          ? [
              currentPathname as Extract<
                typeof currentPathname,
                `${string}/:resourceId`
              >,
              '../../',
              'credentials',
              String((data as any).credential?.id) as ':credentialId',
            ]
          : [
              currentPathname as Extract<
                typeof currentPathname,
                `${string}/:resourceType`
              >,
              '../',
              'credentials',
              String((data as any).credential?.id) as ':credentialId',
            ]
      ),
    }
  },
  subnet: (data: NonNullable<UseResourceData>) => {
    const label = labels.subnet

    if (!('subnet' in data) || !isDefined((data as any).subnet)) {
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
      value: (data as any).subnet?.name,
      icon: 'treeView',
      isResourceUrl: true,
      url: joinPaths(
        isResourceDetailsPage
          ? [
              currentPathname as Extract<
                typeof currentPathname,
                `${string}/:resourceId`
              >,
              '../../',
              'subnets',
              String((data as any).subnet?.id) as ':subnetId',
            ]
          : [
              currentPathname as Extract<
                typeof currentPathname,
                `${string}/:resourceType`
              >,
              '../',
              'subnets',
              String((data as any).subnet?.id) as ':subnetId',
            ]
      ),
    }
  },
  network: (data: NonNullable<UseResourceData>) => {
    const label = labels.network

    if (!('network' in data) || !isDefined((data as any).network)) {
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
      value: (data as any).network?.name,
      icon: 'network',
      isResourceUrl: true,
      url: joinPaths(
        isResourceDetailsPage
          ? [
              currentPathname as Extract<
                typeof currentPathname,
                `${string}/:resourceId`
              >,
              '../../',
              'networks',
              String((data as any).network?.id) as ':networkId',
            ]
          : [
              currentPathname as Extract<
                typeof currentPathname,
                `${string}/:resourceType`
              >,
              '../',
              'networks',
              String((data as any).network?.id) as ':networkId',
            ]
      ),
    }
  },
  repository: (data: NonNullable<UseResourceData>) => {
    const label = 'repository'

    if (!('repository' in data)) {
      return {
        label,
        value: undefined,
      }
    }

    return {
      label,
      icon: (data as any).credential?.provider.code,
      value: isDefined((data as any).credential)
        ? `${(data as any).credential.provider.code_human_readable}: ${(data as any).repository}`
        : (data as any).repository,
      url: isDefined((data as any).credential)
        ? `https://${(data as any).credential.provider.code}.com/${(data as any).repository}`
        : undefined,
    }
  },
  stack: (data: NonNullable<UseResourceData>) => {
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
      shouldDisableTextWrap: true,
      value: undefined,
    }

    if (!('programming_language' in data)) {
      return defaultFieldSettings
    }

    if ((data as any).framework === 'none') {
      if ((data as any).engine_version === 'none') {
        return {
          ...defaultFieldSettings,
          icon: (data as any).programming_language as Icon,
          value: (data as any).programming_language_human_readable,
        }
      }

      return {
        ...defaultFieldSettings,
        icon: (data as any).programming_language as Icon,
        value: `${(data as any).programming_language_human_readable} ${(data as any).engine_version}`,
      }
    }

    const frameworkHumanReadable = (data as any).framework_human_readable
    const programmingLanguageHumanReadable = (data as any)
      .programming_language_human_readable

    return {
      ...defaultFieldSettings,
      icon: `${(data as any).programming_language}-${(data as any).framework}` as Icon,
      value: `${frameworkHumanReadable} (${programmingLanguageHumanReadable} ${(data as any).engine_version})`,
    }
  },
  fingerprint: (data: NonNullable<UseResourceData>) => {
    if ('fingerprint' in data) {
      return {
        label: 'fingerprint',
        value: (data as any).fingerprint,
      }
    }
    return {
      label: 'fingerprint',
      value: undefined,
    }
  },
  email: (data: NonNullable<UseResourceData>) => {
    if ('email' in data) {
      return {
        label: 'email',
        value: (data as any).email,
        isCopyToClipboard: true,
        shouldDisableTextWrap: true,
      }
    }

    return {
      label: 'email',
      value: undefined,
    }
  },
  install_dependencies_command: (data: NonNullable<UseResourceData>) => {
    if ('install_dependencies_command' in data) {
      return {
        label: 'install dependencies command',
        value: (data as any).install_dependencies_command,
      }
    }
    return {
      label: 'install dependencies command',
      value: undefined,
    }
  },
  build_command: (data: NonNullable<UseResourceData>) => {
    if ('build_command' in data) {
      return {
        label: 'build command',
        value: (data as any).build_command,
      }
    }
    return {
      label: 'build command',
      value: undefined,
    }
  },
  root_directory: (data: NonNullable<UseResourceData>) => {
    if ('root_directory' in data) {
      return {
        label: 'root directory',
        value: (data as any).root_directory,
      }
    }
    return {
      label: 'root directory',
      value: undefined,
    }
  },
  default_branch: (data: NonNullable<UseResourceData>) => {
    if ('default_branch' in data) {
      return {
        label: 'default branch',
        value: (data as any).default_branch,
      }
    }
    return {
      label: 'default branch',
      value: undefined,
    }
  },
  deployments_keep: (data: NonNullable<UseResourceData>) => {
    if ('deployments_keep' in data) {
      return {
        label: 'deployments to keep',
        value: (data as any).deployments_keep,
      }
    }
    return {
      label: 'deployments to keep',
      value: undefined,
    }
  },
  created_at: (data: NonNullable<UseResourceData>) => {
    if ('created_at' in data) {
      return {
        label: 'created at',
        value: formatDateTime((data as any).created_at),
      }
    }
    return {
      label: 'created at',
      value: undefined,
    }
  },
  updated_at: (data: NonNullable<UseResourceData>) => {
    if ('updated_at' in data) {
      return {
        label: 'updated at',
        value: formatDateTime((data as any).updated_at),
      }
    }
    return {
      label: 'updated at',
      value: undefined,
    }
  },
  created_by_user: (data: NonNullable<UseResourceData>) => {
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
      shouldDisableTextWrap: true,
      value: undefined,
    }

    if ('created_by_user' in data) {
      return {
        ...defaultFieldSettings,
        value: (data as any).created_by_user?.name,
        isResourceUrl: true,
        url: `/@${(data as any).created_by_user?.url_slug}/projects`,
      }
    }

    return defaultFieldSettings
  },
  current_version: (data: NonNullable<UseResourceData>) => {
    const defaultFieldSettings = {
      label: 'current version',
      value: undefined,
    }

    if (!('last_deployments' in data)) {
      return defaultFieldSettings
    }

    const lastLiveDeployment = (data as any).last_deployments?.live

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
  operation_type: (data: NonNullable<UseResourceData>) => {
    if ('operation_human_readable' in data) {
      return {
        label: 'operation type',
        value: (data as any).operation_human_readable,
      }
    }
    return {
      label: 'operation type',
      value: undefined,
    }
  },
  application_listen_address: (data: NonNullable<UseResourceData>) => {
    if ('application_listen_address' in data) {
      return {
        label: 'application listen address',
        value: (data as any).application_listen_address as string,
      }
    }
    return {
      label: 'application listen address',
      value: undefined,
    }
  },
  last_action_status: (data: NonNullable<UseResourceData>) => {
    const label = 'last action status'

    if ('last_action' in data) {
      return {
        label,
        value: (data as any).last_action
          ? `${(data as any).last_action.status_human_readable} (${(data as any).last_action.type_human_readable})`
          : undefined,
        icon: (data as any).last_action
          ? {
              name: actionStatusToIcon[
                (data as any).last_action
                  .status as keyof typeof actionStatusToIcon
              ],
              color: getColor(
                actionStatusToColor[
                  (data as any).last_action
                    .status as keyof typeof actionStatusToColor
                ]
              ),
            }
          : undefined,
        tooltip: isDefined((data as any).last_action?.completed_at)
          ? `Deployed at: ${formatDateTime((data as any).last_action.completed_at)}`
          : undefined,
        url: isDefined((data as any).last_action)
          ? {
              to: joinPaths([
                '/',
                'actions',
                String((data as any).last_action.id) as ':actionId',
              ]),
              hideUnderline: true,
            }
          : undefined,
      }
    }

    if ('last_deployments' in data) {
      const latestDeployment = (data as any).last_deployments.latest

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
              name: actionStatusToIcon[
                latestDeployment.status as keyof typeof actionStatusToIcon
              ],
              color: getColor(
                actionStatusToColor[
                  latestDeployment.status as keyof typeof actionStatusToColor
                ]
              ),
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
  role: (_: NonNullable<UseResourceData>) => undefined,
  organization_name: (_: NonNullable<UseResourceData>) => undefined,
  project_name: (_: NonNullable<UseResourceData>) => undefined,
  team_name: (_: NonNullable<UseResourceData>) => undefined,
  virtual_hosts: (data: NonNullable<UseResourceData>) => {
    if (!('virtual_hosts' in data))
      return {
        label: 'Virtual Hosts',
        value: undefined,
      }

    if ((data as any).virtual_hosts.length === 0) {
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
                `?application-id=${(data as any).id}`,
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

    if ((data as any).virtual_hosts.length === 1) {
      const virtualHost = (data as any).virtual_hosts[0]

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
      value: (data as any).virtual_hosts.length,
      isResourceUrl: true,
      url: joinPaths([
        location.pathname as '/projects/:projectId/environments/:environmentId/virtual-hosts/:virtualHostId',
        '#virtual-hosts',
      ]),
    }
  },
  daemons: (data: NonNullable<UseResourceData>) => {
    const label = 'Daemons'

    if (!('daemons' in data))
      return {
        label,
        value: undefined,
      }

    if ((data as any).daemons.length === 0) {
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
              `?application-id=${(data as any).id}`,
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

    if ((data as any).daemons.length === 1) {
      const daemon = (data as any).daemons[0]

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
      value: (data as any).daemons.length,
      isResourceUrl: true,
      url: joinPaths([
        location.pathname as `/projects/:projectId/environments/:environmentId/:resourceType/:resourceId`,
        '#daemons',
      ]),
    }
  },
  ssl_certificate: (data: NonNullable<UseResourceData>) => {
    if ('ssl_certificate' in data) {
      if (isDefined((data as any).ssl_certificate)) {
        return {
          label: 'SSL Certificate',
          value: (data as any).ssl_certificate.name,
          url: joinPaths([
            location.pathname as '/projects/:projectId/environments/:environmentId/virtual-hosts/:virtualHostId',
            '../../',
            'ssl-certificates',
            String((data as any).ssl_certificate.id) as ':resourceId',
          ]),
          isResourceUrl: true,
          icon: SSL_CERTIFICATE_ICONS[
            (data as any).ssl_certificate?.active ? 'active' : 'inactive'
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
              `?virtual-host-id=${(data as any).id}`,
            ])}
            disabled={(data as any).type === 'ip-based'}
          />
        ),
        tooltip: {
          value:
            (data as any).type === 'ip-based'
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
  application: (data: NonNullable<UseResourceData>) => {
    const label = 'Application'

    if (!('application' in data) || !isDefined((data as any).application))
      return {
        label,
        value: undefined,
      }

    return {
      label,
      value: (data as any).application.name,
      url: joinPaths([
        location.pathname as `/projects/:projectId/environments/:environmentId/:resourceType/:resourceId`,
        '../../',
        'applications',
        String((data as any).application.id) as ':resourceId',
      ]),
      isResourceUrl: true,
    }
  },
  'team-memberships': (_: NonNullable<UseResourceData>) => undefined,
  organization: (_: NonNullable<UseResourceData>) => undefined,
} as const satisfies Record<string, ResourceDataToViewDetails>

/**
 * This app shows `EMPTY_CONTENT` ('-') for "no data", while
 * `ViewDetailsContent`'s (from @devopness/ui-react) own default is an
 * em dash. The wrapper below sets `emptyContent` on every item's return
 * value (see the `return` line), instead of patching each of the ~55
 * branches above individually.
 *
 * The double cast is required: spreading in a new `emptyContent` key widens
 * `Object.fromEntries`'s result past what a single cast to the precise
 * per-key `resourceDataToDetailsRaw` shape is allowed to assert (TS2352).
 */
const resourceDataToDetails = Object.fromEntries(
  Object.entries(resourceDataToDetailsRaw).map(([key, getItem]) => [
    key,
    (data: NonNullable<UseResourceData>) => {
      const item = getItem(data)
      // Spreading `item` after the default lets a branch override
      // `emptyContent` by defining its own key.
      return item && { emptyContent: EMPTY_CONTENT, ...item }
    },
  ])
) as unknown as typeof resourceDataToDetailsRaw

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
  applicationDeploymentSection,
  detailsSection,
  OS_SUPPORT_CYCLE_ICONS,
  resourceDataToDetails,
}
