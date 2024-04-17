import { SdkModels } from '@devopness/sdk-js'
import type { NavigateOptions, NavigateFn } from '@reach/router'
import { navigate } from '@reach/router'
import path from 'path'

import type { CrumbProps, CrumbAvatar } from 'src/components/BreadCrumbs'
import type { DropdownOption } from 'src/components/Dropdown'
import type { SubMenuButtonProps, SubMenuProps } from 'src/components/SubMenu'
import type { NavigateOptionProps } from 'src/components/SubMenu/Navigate'
import type {
  DevopnessResourceType,
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  resourceTypePluralToHumanReadablePlural,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { getLastResourceTypeFromUrl as getResourceTypeToBeLinked } from 'src/helpers/resourceType'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import type { useSourceProvidersUrls } from 'src/services/hooks/sourceProvidersUrls'
import type { useUserUrls } from 'src/services/hooks/user/userUrls'
import { joinPaths } from 'src/utils/joinPaths'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

interface BreadcrumbsStyleType {
  borderColor: string
  backgroundColor: string
}

interface Route {
  /**
   * Route regex
   *
   * @deprecated use BreadcrumbGenerator.regex field instead
   */
  regex?: string
  /**
   * Navigate settings
   */
  meta: {
    /**
     * Flag to indicate if the route is a fallback breadcrumb
     */
    placeholder?: boolean
    /**
     * Breadcrumbs settings
     */
    breadcrumbs: CrumbProps[]
    /**
     * Subcrumbs settings
     */
    subcrumbs: NavigateOptionProps[]
    /**
     * Submenu settings
     */
    submenu?: {
      deploy?: boolean
      actions?: Omit<NonNullable<SubMenuProps['actions']>, 'errors'> | false
      settings?: Omit<NonNullable<SubMenuProps['settings']>, 'errors'> | false
      edit?: boolean
      remove?: boolean
    }
    /**
     * Button settings in the submenu
     */
    submenuButtons?: SubMenuButtonProps[]
    /**
     * Breadcrumb style manually
     */
    breadcrumbsStyle: BreadcrumbsStyleType
  }
}

interface BreadcrumbGenerateProps {
  staticData: ReturnType<typeof getStaticData>
  userUrls: ReturnType<typeof useUserUrls>['data']
  project: SdkModels.Project | undefined
  projectId: string
  projectName: string
  environment: SdkModels.Environment | undefined
  environmentId: string
  environmentName: string
  resourceName: string
  settingNames: {
    pipelines: string
    variables: string
    files: string
  }
  teamId: string
  credentialId: string
  credentialName: string
  sourceProviderId: string
  sourceProviderUserNickname: string
  sourceProviderConnectUrls: ReturnType<typeof useSourceProvidersUrls>['data']
  navigate: NavigateFn
}

interface BreadcrumbGenerator {
  regex: string
  generate(props: BreadcrumbGenerateProps): Route
}

type BreadcrumbType =
  | ResourceType
  | DevopnessResourceType
  | 'billing'
  | 'deployment'
type BreadcrumbTypePlural = `${BreadcrumbType}s`

interface BreadcrumbStaticDataProps {
  resourceType: BreadcrumbTypePlural
  project: SdkModels.Project | undefined
  environment: SdkModels.Environment | undefined
  isProjectOwner: boolean
  ownerName?: string
}

const breadcrumbFetchOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
} as const

const navigateTo =
  <T extends {} = {}>(to: string, options?: NavigateOptions<T>) =>
  () => {
    navigate(to, {
      ...options,
      state: {
        ...options?.state,
        previous_pathname: location.pathname,
      },
    })
  }

interface GetProfileBreadcrumbProps {
  project: SdkModels.ProjectRelation | undefined
  isProjectOwner: boolean
  ownerName?: string
}

interface GetProfileBreadcrumbParamsOptions {
  /** @deprecated use `getProfileBreadcrumb({ ownerName, isProjectOwner })` instead */
  (props: GetProfileBreadcrumbProps): CrumbProps

  (props: Omit<GetProfileBreadcrumbProps, 'project'>): CrumbProps
}

const getProfileBreadcrumb: GetProfileBreadcrumbParamsOptions = ({
  ownerName,
  isProjectOwner,
  ...props
}): CrumbProps => {
  const label =
    ('project' in props ? props.project?.created_by_user.name : ownerName) ??
    'Username'

  return {
    badge: {
      bgColor: isProjectOwner
        ? getColor('tailwind.gray.500')
        : getColor('tailwind.orange.400'),
      textColor: isProjectOwner
        ? getColor('tailwind.white')
        : getColor('tailwind.gray.500'),
    },
    label,
    onClick: navigateTo('/projects'),
    list: [],
  }
}

interface CrumbConfigurationOptionProps {
  label: string
  resourceType: BreadcrumbType | undefined
  breadcrumbsStyle: BreadcrumbsStyleType
  navigationPath: string
  icon?: CrumbAvatar
  badge?: CrumbAvatar
}

const getCrumbConfigurationOption = (
  resourceType?: BreadcrumbType,
  resourceData?: SdkModels.ActionResource
): CrumbConfigurationOptionProps => {
  const crumbDefault: CrumbConfigurationOptionProps = {
    label: 'Not Found',
    breadcrumbsStyle: {
      borderColor: '#dfe6ff',
      backgroundColor: '#FFF',
    },
    navigationPath: '',
    resourceType: undefined,
  }

  switch (resourceType) {
    case SdkModels.ResourceType.Server:
      return {
        label: 'Servers',
        icon: { name: 'server', bgColor: getColor('tailwind.blue.500') },
        resourceType: SdkModels.ResourceType.Server,
        breadcrumbsStyle: {
          borderColor: '#0496F5',
          backgroundColor: '#EBFAFB',
        },
        navigationPath: 'servers',
      }
    case SdkModels.ResourceType.Application:
      return {
        label: 'Applications',
        icon: { name: 'devices', bgColor: getColor('tailwind.purple.500') },
        resourceType: SdkModels.ResourceType.Application,
        breadcrumbsStyle: {
          borderColor: '#786efd',
          backgroundColor: '#f2f2fa',
        },
        navigationPath: 'applications',
      }
    case SdkModels.ResourceType.Service:
      return {
        label: 'Services',
        icon: { name: 'fillGearFill', bgColor: getColor('tailwind.brown.400') },
        resourceType: SdkModels.ResourceType.Service,
        breadcrumbsStyle: {
          borderColor: '#B5A7A2',
          backgroundColor: '#FAF8F1',
        },
        navigationPath: 'services',
      }
    case SdkModels.ResourceType.SshKey:
      return {
        label: 'SSH keys',
        icon: { name: 'key', bgColor: getColor('tailwind.red.400') },
        resourceType: SdkModels.ResourceType.SshKey,
        breadcrumbsStyle: {
          borderColor: '#F67771',
          backgroundColor: '#FFF3F3',
        },
        navigationPath: 'ssh-keys',
      }
    case SdkModels.ResourceType.Cronjob:
      return {
        label: 'Cron jobs',
        icon: { name: 'alarmOn', bgColor: getColor('tailwind.yellow.700') },
        resourceType: SdkModels.ResourceType.Cronjob,
        breadcrumbsStyle: {
          borderColor: '#A39015',
          backgroundColor: '#F6F4E7',
        },
        navigationPath: 'cronjobs',
      }
    case SdkModels.ResourceType.Daemon:
      return {
        label: 'Daemons',
        icon: { name: 'eye2Line', bgColor: getColor('tailwind.cyan.950') },
        resourceType: SdkModels.ResourceType.Daemon,
        breadcrumbsStyle: {
          borderColor: '#537E8C',
          backgroundColor: '#EDF2F3',
        },
        navigationPath: 'daemons',
      }
    case SdkModels.ResourceType.NetworkRule:
      return {
        label: 'Network rules',
        icon: { name: 'security', bgColor: getColor('tailwind.orange.500') },
        resourceType: SdkModels.ResourceType.NetworkRule,
        breadcrumbsStyle: {
          borderColor: '#F8BF4D',
          backgroundColor: '#FFF9F0',
        },
        navigationPath: 'network-rules',
      }
    case SdkModels.ResourceType.Deployment:
      return {
        label: 'Applications',
        icon: { name: 'devices', bgColor: getColor('tailwind.purple.500') },
        resourceType: SdkModels.ResourceType.Deployment,
        breadcrumbsStyle: {
          borderColor: '#786efd',
          backgroundColor: '#f2f2fa',
        },
        navigationPath: 'applications',
      }
    case SdkModels.ResourceType.SslCertificate:
      return {
        label: resourceTypePluralToHumanReadablePlural['ssl-certificates'],
        icon: {
          name: resourceTypeToIcon['ssl-certificate'],
          bgColor: getColor(resourceTypeToColor['ssl-certificate']),
          iconSize: 18,
        },
        resourceType: 'ssl-certificate',
        breadcrumbsStyle: {
          borderColor: getColor(resourceTypeToColor['ssl-certificate']),
          backgroundColor: getColor(
            resourceTypeToBackgroundColor['ssl-certificate']
          ),
        },
        navigationPath: 'ssl-certificates',
      }
    case SdkModels.ResourceType.Network:
      return {
        label: 'Networks',
        icon: {
          name: 'network',
          bgColor: getColor('tailwind.cyan.350'),
          iconSize: 18,
        },
        resourceType: SdkModels.ResourceType.Network,
        breadcrumbsStyle: {
          borderColor: getColor('tailwind.cyan.350'),
          backgroundColor: getColor('lightNetwork'),
        },
        navigationPath: 'networks',
      }
    case SdkModels.ResourceType.Subnet:
      const data = resourceData?.data as SdkModels.SubnetRelation
      return {
        label: 'Networks',
        icon: {
          name: 'network',
          bgColor: getColor('tailwind.cyan.350'),
          iconSize: 18,
        },
        resourceType: SdkModels.ResourceType.Subnet,
        breadcrumbsStyle: {
          borderColor: getColor('tailwind.cyan.350'),
          backgroundColor: getColor('lightSubnet'),
        },
        navigationPath: `networks/${data?.network_id}/subnets`,
      }
    case 'virtual-host':
      return {
        label: resourceTypePluralToHumanReadablePlural['virtual-hosts'],
        icon: {
          name: resourceTypeToIcon['virtual-host'],
          bgColor: getColor(resourceTypeToColor['virtual-host']),
          iconSize: 18,
        },
        resourceType: 'virtual-host',
        breadcrumbsStyle: {
          borderColor: getColor(resourceTypeToColor['virtual-host']),
          backgroundColor: getColor(
            resourceTypeToBackgroundColor['virtual-host']
          ),
        },
        navigationPath: 'virtual-hosts',
      }
    case 'billing':
      return {
        label: 'Billing',
        navigationPath: 'billing',
        resourceType: 'billing',
        breadcrumbsStyle: {
          borderColor: getColor('tailwind.fuchsia.600'),
          backgroundColor: getColor('lightTeams'),
        },
      }
    case 'environment':
      return {
        label: 'Environment',
        breadcrumbsStyle: {
          borderColor: '#ff8700',
          backgroundColor: '#fff6f0',
        },
        navigationPath: 'environments',
        resourceType: undefined,
      }
    case 'cloud-provider':
      return {
        label: 'Cloud Provider',
        breadcrumbsStyle: {
          borderColor: '#786efd',
          backgroundColor: '#f2f2fa',
        },
        navigationPath: 'cloud-providers',
        resourceType: undefined,
      }
    case 'source-provider':
      return {
        label: 'Source Provider',
        breadcrumbsStyle: {
          borderColor: '#786efd',
          backgroundColor: '#f2f2fa',
        },
        navigationPath: 'source-providers',
        resourceType: undefined,
      }
    case 'user-team-invitation':
      return {
        label: 'Team Invitation',
        breadcrumbsStyle: {
          borderColor: '#786efd',
          backgroundColor: '#f2f2fa',
        },
        navigationPath: 'team-invitations',
        resourceType: undefined,
      }
    default:
      return crumbDefault
  }
}

const navigationModuleOptions = (
  projectId: string,
  environmentId: string
): DropdownOption[] => {
  const getDropdownModuleOption = (resourceType: ResourceType) => {
    const { label, icon, badge } = getCrumbConfigurationOption(resourceType)
    return { label, icon, badge }
  }

  const navigateBasePathEnvironment = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId
  )

  const moduleOptions = [
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.Application),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'applications'),
      onClick: navigateTo(
        path.join(navigateBasePathEnvironment, 'applications')
      ),
      active: window.location.pathname.includes('applications'),
      activeColor: getColor('navigationActiveSection'),
    },
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.Server),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'servers'),
      onClick: navigateTo(path.join(navigateBasePathEnvironment, 'servers')),
      active: window.location.pathname.includes('servers'),
      activeColor: getColor('navigationActiveSection'),
    },
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.NetworkRule),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'network-rules'),
      onClick: navigateTo(
        path.join(navigateBasePathEnvironment, 'network-rules')
      ),
      active: window.location.pathname.includes('network-rules'),
      activeColor: getColor('navigationActiveSection'),
    },
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.Cronjob),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'cronjobs'),
      onClick: navigateTo(path.join(navigateBasePathEnvironment, 'cronjobs')),
      active: window.location.pathname.includes('cronjobs'),
      activeColor: getColor('navigationActiveSection'),
    },
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.SshKey),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'ssh-keys'),
      onClick: navigateTo(path.join(navigateBasePathEnvironment, 'ssh-keys')),
      active: window.location.pathname.includes('ssh-keys'),
      activeColor: getColor('navigationActiveSection'),
    },
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.Daemon),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'daemons'),
      onClick: navigateTo(path.join(navigateBasePathEnvironment, 'daemons')),
      active: window.location.pathname.includes('daemons'),
      activeColor: getColor('navigationActiveSection'),
    },
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.Service),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'services'),
      onClick: navigateTo(path.join(navigateBasePathEnvironment, 'services')),
      active: window.location.pathname.includes('services'),
      activeColor: getColor('navigationActiveSection'),
    },
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.Network),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'networks'),
      onClick: navigateTo(path.join(navigateBasePathEnvironment, 'networks')),
      active: window.location.pathname.includes('networks'),
      activeColor: getColor('navigationActiveSection'),
    },
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.VirtualHost),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'virtual-hosts'),
      onClick: navigateTo(
        path.join(navigateBasePathEnvironment, 'virtual-hosts')
      ),
      active: window.location.pathname.includes('virtual-hosts'),
      activeColor: getColor('navigationActiveSection'),
    },
    {
      ...getDropdownModuleOption(SdkModels.ResourceType.SslCertificate),
      brokenSequence: false,
      url: path.join(navigateBasePathEnvironment, 'ssl-certificates'),
      onClick: navigateTo(
        path.join(navigateBasePathEnvironment, 'ssl-certificates')
      ),
      active: window.location.pathname.includes('ssl-certificates'),
      activeColor: getColor('navigationActiveSection'),
    },
  ] as const satisfies DropdownOption[]

  return moduleOptions
}

const GET_BASE_PATH = {
  project: () => '/projects',
  billing: () => '/profile/billing',
  environment: ({ project }: { project?: SdkModels.Project }) =>
    isDefined(project)
      ? path.join('/', 'projects', String(project.id), 'environments')
      : '',
  'cloud-provider': () => '/profile/cloud-providers',
  'source-provider': () => '/profile/source-providers',
  'user-team-invitation': () => '/profile/team/invitations',
  'virtual-host': ({
    project,
    environment,
  }: {
    project?: SdkModels.Project
    environment?: SdkModels.Environment
  }) =>
    isDefined(project) && isDefined(environment)
      ? joinPaths([
          '/',
          'projects',
          String(project.id) as ':projectId',
          'environments',
          String(environment.id) as ':environmentId',
          'virtual-hosts',
        ])
      : '',
} as const

function getBaseNavigationPath(
  resourceType: BreadcrumbTypePlural | Omit<string, BreadcrumbTypePlural>
) {
  const keys = Object.keys(GET_BASE_PATH) as unknown as TypeGuardReadonlyArray<
    keyof typeof GET_BASE_PATH
  >
  if (keys.includes(resourceType)) return GET_BASE_PATH[resourceType]

  return () => ''
}

function getSharedBreadcrumbs({
  project,
  environment,
  isProjectOwner,
}: {
  project: SdkModels.Project | undefined
  environment: SdkModels.Environment | undefined
  isProjectOwner: boolean
}): CrumbProps[] {
  return [
    location.pathname.includes('projects')
      ? {
          badge: {
            bgColor: isDefined(project)
              ? getMiniCardBackground(project.id)
              : undefined,
          },
          label: project?.name ?? 'Project',
          onClick: isDefined(project)
            ? isProjectOwner
              ? navigateTo(
                  joinPaths([
                    '/',
                    'projects',
                    String(project.id) as ':projectId',
                  ])
                )
              : navigateTo(
                  joinPaths([
                    '/',
                    'projects',
                    String(project.id) as ':projectId',
                    'environments',
                  ])
                )
            : () => {},
          list: [],
        }
      : undefined,
    location.pathname.includes('environments')
      ? {
          icon: {
            name: 'cubes' as const,
            bgColor: getColor('tailwind.orange.600'),
          },
          label: environment?.name ?? 'Environment',
          list: [],
          onClick:
            isDefined(project) && isDefined(environment)
              ? navigateTo(
                  joinPaths([
                    '/',
                    'projects',
                    String(project.id) as ':projectId',
                    'environments',
                    String(environment.id) as ':environmentId',
                  ])
                )
              : () => {},
        }
      : undefined,
  ].filter(isDefined)
}

function getStaticData({
  resourceType: resourceTypePlural,
  project,
  environment,
  isProjectOwner,
  ownerName,
}: BreadcrumbStaticDataProps) {
  const resourceType = resourceTypePlural.slice(0, -1) as BreadcrumbType

  const { breadcrumbsStyle } = getCrumbConfigurationOption(resourceType)
  const profileBreadcrumb = getProfileBreadcrumb({
    ownerName: project?.created_by_user?.name ?? ownerName,
    isProjectOwner,
  })
  const navigateBasePath = getBaseNavigationPath(resourceType)({
    project,
  })
  const sharedBreadcrumbs = [
    profileBreadcrumb,
    ...getSharedBreadcrumbs({
      project,
      environment,
      isProjectOwner,
    }),
  ]

  return {
    navigateBasePath,
    breadcrumbsStyle,
    isProjectOwner,
    /** @deprecated use `sharedBreadcrumbs` instead */
    profileBreadcrumb,
    /** profile and environment breadcrumbs */
    sharedBreadcrumbs,
  }
}

function getPipelineIdFromParams({
  params,
}: {
  params: Pick<
    Params,
    | 'pipelineId'
    | 'childSubResourceType'
    | 'childSubResourceId'
    | 'subResourceType'
    | 'subResourceId'
  >
}) {
  const { pipelineId } = params
  if (isDefined(pipelineId)) return pipelineId
  if (params.childSubResourceType === 'pipelines')
    return params.childSubResourceId
  if (params.subResourceType === 'pipelines') return params.subResourceId
  return undefined
}

function getLinkedResourceLabel() {
  const resourceTypeToBeLinked = getResourceTypeToBeLinked()

  if (!isDefined(resourceTypeToBeLinked)) return 'Resource Type'
  if (
    !isObjectKeyValidator(resourceTypePluralToHumanReadablePlural)(
      resourceTypeToBeLinked
    )
  )
    return 'Resource Type'

  return resourceTypePluralToHumanReadablePlural[resourceTypeToBeLinked]
}

function getResourceIdFromParams(
  resourceType: ResourceTypePlural,
  params: Params
) {
  if (params.resourceType === resourceType) return params.resourceId

  if (params.subResourceType === resourceType) return params.subResourceId

  if (params.childSubResourceType === resourceType)
    return params.childSubResourceId

  return undefined
}

export type { BreadcrumbGenerator, Route, BreadcrumbsStyleType }

export {
  breadcrumbFetchOptions,
  navigateTo,
  getProfileBreadcrumb,
  getCrumbConfigurationOption,
  navigationModuleOptions,
  getStaticData,
  getPipelineIdFromParams,
  getResourceTypeToBeLinked,
  getLinkedResourceLabel,
  getResourceIdFromParams,
}
