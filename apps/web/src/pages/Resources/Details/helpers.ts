import type React from 'react'

import type { SdkModels } from '@devopness/sdk-js'
import { capitalize } from 'lodash'

import type { ViewDetails } from 'src/components/ViewDetails'
import type {
  DevopnessResourceType,
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import type { IconType } from 'src/helpers/iconLoader'
import type { UseResourceData } from 'src/hooks/useResource'
import {
  getOsInfoFromVersionCode,
  getResourceName,
} from 'src/utils/resourceType'
import { formatDateTime } from 'src/utils/timeFormatters'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

type ViewDetailsProps = React.ComponentPropsWithoutRef<typeof ViewDetails>
type ResourceDataToViewDetails = (
  data: NonNullable<UseResourceData>
) => ViewDetailsProps['data'][number]['items'][number] | undefined

/**
 * Encodes Tab Labels to be URI friendly while remaining human readable
 *
 * @example
 *
 * encodeTabLabel('Configuration Files') # => 'configuration-files'
 */
function encodeTabLabel(label: string) {
  return label.toLowerCase().replace(' ', '-')
}

/**
 * Reverts encodeTabLabel
 *
 * This method returns the string decoded as lower case
 *
 * @example
 *
 * $ decodeTabLabel(encodeTabLabel('details')) => 'details'
 * $ decodeTabLabel('EnCoDeD-TaB-LaBeL') => 'encoded tab label'
 */
function decodeTabLabel(encoded: string) {
  return encoded.toLowerCase().replace('-', ' ')
}

const resourceTypeSection = [
  (data) => {
    // TODO: update this condition when variables and files are separate data strutctures
    if ('target' in data && data.target !== 'resource-config-file') {
      return {
        label: 'target',
        value: data.target,
      }
    }
    return undefined
  },
  (data) => ({
    label: 'name',
    value: getResourceName(data),
    url:
      'domain_name' in data &&
      isDefined(data.domain_name) &&
      data.domain_name.length > 0
        ? `http://${data.domain_name}`
        : undefined,
  }),
  (data) => {
    if ('value' in data) {
      return {
        label: 'value',
        value: data.value,
      }
    }
    return undefined
  },
  (data) => {
    if ('issuer' in data) {
      return {
        label: 'issuer',
        value: data.issuer,
      }
    }
    return undefined
  },
  (data) => {
    if ('validation_level' in data) {
      return {
        label: 'validation level',
        value: data.validation_level,
      }
    }
    return undefined
  },
  (data) => {
    if ('active' in data && !('hostname' in data)) {
      return {
        label: 'status',
        value: data.active ? 'Active' : 'Inactive',
      }
    }
    return undefined
  },
  (data) => {
    if ('expires_at' in data) {
      return {
        label: 'expires at',
        value: formatDateTime(data.expires_at),
      }
    }
    return undefined
  },
  (data) => {
    if ('last_renewed_at' in data) {
      return {
        label: 'last renewed at',
        value: formatDateTime(data.last_renewed_at),
      }
    }
    return undefined
  },
  (data) => {
    if (
      'provider_name_human_readable' in data &&
      isDefined(data.provider_name_human_readable)
    ) {
      return {
        label: 'cloud provider',
        icon:
          'provider_name' in data && isDefined(data.provider_name)
            ? (data.provider_name as IconType)
            : undefined,
        value: data.provider_name_human_readable,
      }
    }
    return undefined
  },
  (data) => {
    if ('provision_input' in data && isDefined(data.provision_input.settings)) {
      const provisionInputSettings = data.provision_input.settings
      if ('zone' in provisionInputSettings)
        return { label: 'region', value: provisionInputSettings.zone }

      if ('region' in provisionInputSettings)
        return { label: 'region', value: provisionInputSettings.region }
    }
    return undefined
  },
  (data) => {
    if ('os_version_code' in data && isDefined(data.os_version_code)) {
      const OS_WITHOUT_MINOR = [
        'centos_7',
      ] satisfies Array<`${SdkModels.CloudOsVersionCode}`>

      const { name, version } = getOsInfoFromVersionCode(
        (
          OS_WITHOUT_MINOR as unknown as TypeGuardReadonlyArray<
            (typeof OS_WITHOUT_MINOR)[number]
          >
        ).includes(data.os_version_code)
          ? `${data.os_version_code}_noMinor`
          : data.os_version_code
      )

      return {
        label: 'operating system',
        icon: name,
        value: `${name}:${version.major}${
          version.minor === 'noMinor' ? '' : `.${version.minor}`
        }`,
      }
    }
    return undefined
  },
  (data) => {
    if ('ip_address' in data) {
      return {
        label: 'IP',
        value: data.ip_address,
        copyToClipboard: true,
      }
    }
    return undefined
  },
  (data) => {
    if ('ssh_port' in data) return { label: 'port', value: data.ssh_port }

    if ('port' in data) return { label: 'port', value: data.port }

    return undefined
  },
  (data) => {
    if ('operation_human_readable' in data) {
      return {
        label: 'operation',
        value: data.operation_human_readable,
      }
    }
    return undefined
  },
  (data) => {
    if ('max_parallel_actions' in data) {
      return {
        label: 'max parallel actions',
        value: data.max_parallel_actions || 'Unlimited',
      }
    }
    return undefined
  },
  (data) => {
    if ('status' in data) {
      return {
        label: 'status',
        value: data.status,
      }
    }
    return undefined
  },
  (data) => {
    if ('type' in data) {
      return {
        label: 'type',
        value: data.type,
      }
    }
    return undefined
  },
  (data) => {
    if ('cidr_block' in data)
      return { label: 'CIDR block', value: data.cidr_block }
    if ('provision_input' in data && isDefined(data.provision_input.settings)) {
      const provisionInputSettings = data.provision_input.settings
      if ('cidr_block' in provisionInputSettings)
        return { label: 'CIDR block', value: provisionInputSettings.cidr_block }
    }
    return undefined
  },
  (data) => {
    if ('protocol' in data) {
      // This validation is because the API returns 'any' and 'any' should be transformed to 'Any', meanwhile 'tcp' and 'udp' should be transformed to 'TCP' and 'UDP'
      // TODO: Once API implement human_readable_protocol, this validation should be removed
      if (data.protocol === 'any')
        return { label: 'protocol', value: capitalize(data.protocol) }
      return { label: 'protocol', value: data.protocol.toLocaleUpperCase() }
    }
    return undefined
  },
  (data) => {
    if ('version' in data) {
      return {
        label: 'version',
        value: data.version ?? undefined,
      }
    }
    return undefined
  },
  (data) => {
    if ('description' in data) {
      return {
        label: 'description',
        value: data.description ?? undefined,
      }
    }
    return undefined
  },
  (data) => {
    if ('command' in data) {
      return {
        label: 'command',
        value: data.command,
      }
    }
    return undefined
  },
  (data) => {
    if ('run_as_user' in data) {
      return {
        label: 'run as user',
        value: data.run_as_user,
      }
    }
    return undefined
  },
  (data) => {
    if ('working_directory' in data) {
      return {
        label: 'working directory',
        value: data.working_directory,
      }
    }
    return undefined
  },
  (data) => {
    if ('process_count' in data) {
      return {
        label: 'processes to keep',
        value: data.process_count,
      }
    }
    return undefined
  },
  (data) => {
    if ('direction' in data) {
      return {
        label: 'direction',
        value: data.direction,
      }
    }
    return undefined
  },
  (data) => {
    if ('pattern' in data) {
      return {
        label: 'frequency',
        value: `${data.pattern_human_readable} (${data.pattern})`,
      }
    }
    return undefined
  },
  (data) => {
    if ('auto_generated' in data) {
      return {
        label: 'auto generated',
        value: data.auto_generated,
      }
    }
    return undefined
  },
  (data) => {
    if ('repository' in data) {
      return {
        label: 'repository',
        icon: data.source_provider.provider,
        value: `${data.source_provider.provider_user_nickname}: ${data.repository}`,
        url: `https://${data.source_provider.provider}.com/${data.repository}`,
      }
    }
    return undefined
  },
  (data) => {
    if ('programming_language' in data) {
      return {
        label: 'stack',
        icon: data.programming_language as IconType,
        value: `${data.programming_language}${
          data.framework !== 'none' ? `/${data.framework}` : ''
        }: ${data.engine_version}`,
      }
    }
    return undefined
  },
  (data) => {
    if ('fingerprint' in data) {
      return {
        label: 'fingerprint',
        value: data.fingerprint,
      }
    }
    return undefined
  },
  (data) => {
    if ('email' in data) {
      return {
        label: 'email',
        value: data.email,
      }
    }
    return undefined
  },
] as const satisfies Array<ResourceDataToViewDetails>

const deploymentSection = [
  (data) => {
    if ('install_dependencies_command' in data) {
      return {
        label: 'install dependencies command',
        value: data.install_dependencies_command,
      }
    }
    return undefined
  },
  (data) => {
    if ('build_command' in data) {
      return {
        label: 'build command',
        value: data.build_command,
      }
    }
    return undefined
  },
  (data) => {
    if ('root_directory' in data) {
      return {
        label: 'root directory',
        value: data.root_directory,
      }
    }
    return undefined
  },
  (data) => {
    if ('public_directory' in data) {
      return {
        label: 'public directory',
        value: data.public_directory,
      }
    }
    return undefined
  },
  (data) => {
    if ('entrypoint' in data) {
      return {
        label: 'entrypoint',
        value: data.entrypoint,
      }
    }
    return undefined
  },
  (data) => {
    if ('listening_address' in data) {
      return {
        label: 'listening address',
        value: data.listening_address,
      }
    }
    return undefined
  },
  (data) => {
    if ('default_branch' in data) {
      return {
        label: 'default branch',
        value: data.default_branch,
      }
    }
    return undefined
  },
  (data) => {
    if ('deployments_keep' in data) {
      return {
        label: 'deployments to keep',
        value: data.deployments_keep,
      }
    }
    return undefined
  },
] as const satisfies Array<ResourceDataToViewDetails>

const detailsSection = [
  (data) => {
    if ('created_at' in data) {
      return {
        label: 'created at',
        value: formatDateTime(data.created_at),
      }
    }
    return undefined
  },
  (data) => {
    if ('updated_at' in data) {
      return {
        label: 'updated at',
        value: formatDateTime(data.updated_at),
      }
    }
    return undefined
  },
  (data) => {
    if ('created_by_user' in data) {
      return {
        label: 'created by',
        value: data.created_by_user.name,
      }
    }
    return undefined
  },
] as const satisfies Array<ResourceDataToViewDetails>

const SETTINGS_BY_RESOURCE_TYPE = {
  variable: [
    'servers',
    'applications',
    'services',
  ],
  file: [
    'applications',
    'services',
  ],
  pipeline: [
    'applications',
    'ssl-certificates',
    'servers',
    'network-rules',
    'cronjobs',
    'ssh-keys',
    'daemons',
    'services',
    'networks',
    'subnets',
  ],
} as Record<
  Extract<DevopnessResourceType, 'pipeline' | 'variable' | 'file'>,
  Array<ResourceTypePlural | DevopnessResourceTypePlural>
>

export {
  encodeTabLabel,
  decodeTabLabel,
  resourceTypeSection,
  deploymentSection,
  detailsSection,
  SETTINGS_BY_RESOURCE_TYPE,
}
