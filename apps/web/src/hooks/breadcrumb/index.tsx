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
  environmentResourceTypePluralOptions,
  resourceTypePluralToHumanReadablePlural,
  formatResourceTypePluralToSingular,
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { getLastResourceTypeFromUrl as getResourceTypeToBeLinked } from 'src/helpers/resourceType'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import type { Operation } from 'src/hooks/useUserPermissions'
import type { useUserUrls } from 'src/services/hooks/user/userUrls'
import { joinPaths } from 'src/utils/joinPaths'
import { isResourceType } from 'src/utils/resourceType'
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
      actions?: boolean
      steps?: boolean
      add?: boolean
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
  supportedOperations: Operation[]
  userUrls: ReturnType<typeof useUserUrls>['data']
  project: SdkModels.Project | undefined
  projectId: string
  projectName: string
  isEnvironmentArchived: boolean
  environmentId: string
  environmentName: string
  resourceName: string
  settingNames: {
    pipeline: string
    variable: string
    file: string
    member: string
    child: string
  }
  isRolePredefined: boolean
  navigate: NavigateFn
}

interface BreadcrumbGenerator {
  regex: string
  generate(props: BreadcrumbGenerateProps): Route
}

type BreadcrumbType =
  | ResourceType
  | Exclude<DevopnessResourceType, 'child'>
  | 'billing'
  | 'deployment'
type BreadcrumbTypePlural = `${BreadcrumbType}s` | 'children'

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
        ? getColor('tailwind.slate.600')
        : getColor('tailwind.orange.400'),
      textColor: isProjectOwner
        ? getColor('tailwind.white')
        : getColor('tailwind.slate.600'),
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
  navigationPath: Parameters<typeof joinPaths>[0][number]
  icon?: CrumbAvatar
  badge?: CrumbAvatar
}

const getCrumbConfigurationOption = (
  resourceTypePlural?: BreadcrumbTypePlural,
  resourceData?: SdkModels.ActionResource
): CrumbConfigurationOptionProps => {
  const crumbDefault: CrumbConfigurationOptionProps = {
    label: 'Not Found',
    breadcrumbsStyle: {
      borderColor: getColor('tailwind.blue.150'),
      backgroundColor: getColor('tailwind.white'),
    },
    navigationPath: '/',
    resourceType: undefined,
  }

  if (!isDefined(resourceTypePlural)) return crumbDefault

  /**
   * TODO: remove this block after subnet is updated to environment "first class" module
   */
  if (resourceTypePlural === 'subnets') {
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
        backgroundColor: getColor('tailwind.cyan.10'),
      },
      navigationPath: `networks/${data?.network_id}/subnets`,
    }
  }

  if (
    isObjectKeyValidator(resourceTypePluralToHumanReadablePlural)(
      resourceTypePlural
    )
  ) {
    const resourceType = formatResourceTypePluralToSingular(resourceTypePlural)

    return {
      label: resourceTypePluralToHumanReadablePlural[resourceTypePlural],
      icon: {
        name: resourceTypeToIcon[resourceType],
        bgColor: getColor(resourceTypeToColor[resourceType]),
      },
      resourceType: resourceType,
      breadcrumbsStyle: {
        borderColor: getColor(resourceTypeToColor[resourceType]),
        backgroundColor: getColor(resourceTypeToBackgroundColor[resourceType]),
      },
      navigationPath: resourceTypePlural,
    }
  }

  if (resourceTypePlural === 'deployments') {
    const resourceType = 'application' as const

    return {
      label: resourceTypePluralToHumanReadablePlural[`${resourceType}s`],
      icon: {
        name: resourceTypeToIcon[resourceType],
        bgColor: getColor(resourceTypeToColor[resourceType]),
      },
      resourceType: SdkModels.ResourceType.Deployment,
      breadcrumbsStyle: {
        borderColor: getColor(resourceTypeToColor[resourceType]),
        backgroundColor: getColor(resourceTypeToBackgroundColor[resourceType]),
      },
      navigationPath: `${resourceType}s` as const,
    }
  }

  if (resourceTypePlural === 'billings') {
    const resourceType = 'team'

    return {
      label: 'Billing',
      navigationPath: 'billing',
      resourceType: 'billing',
      breadcrumbsStyle: {
        borderColor: getColor(resourceTypeToColor[resourceType]),
        backgroundColor: getColor(resourceTypeToBackgroundColor[resourceType]),
      },
    }
  }

  return crumbDefault
}

const navigationModuleOptions = (
  projectId: string,
  environmentId: string
): DropdownOption[] => {
  const getDropdownModuleOption = (resourceTypePlural: ResourceTypePlural) => {
    const { label, icon, badge } =
      getCrumbConfigurationOption(resourceTypePlural)
    return { label, icon, badge }
  }

  const navigateBasePathEnvironment = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId
  )

  const moduleOptions = environmentResourceTypePluralOptions.map(
    (resourceTypePlural) =>
      ({
        ...getDropdownModuleOption(resourceTypePlural),
        brokenSequence: false,
        url: path.join(navigateBasePathEnvironment, resourceTypePlural),
        onClick: navigateTo(
          path.join(navigateBasePathEnvironment, resourceTypePlural)
        ),
        active: window.location.pathname.includes(resourceTypePlural),
        activeColor: getColor('tailwind.blue.15'),
      }) satisfies DropdownOption
  )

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

  const { breadcrumbsStyle } = getCrumbConfigurationOption(resourceTypePlural)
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

function getEnvironmentIdFromParams({
  params,
}: {
  params: Pick<
    Params,
    | 'environmentId'
    | 'collection'
    | 'collectionId'
  > | null
}) {
  if (!isDefined(params)) return undefined

  const { environmentId } = params

  if (isDefined(environmentId)) return environmentId

  if (isResourceType('environments')(params.collection))
    return params.collectionId

  return undefined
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
  > | null
}) {
  if (!isDefined(params)) return undefined

  const { pipelineId } = params

  if (isDefined(pipelineId)) return pipelineId

  if (isResourceType('pipelines')(params.childSubResourceType))
    return params.childSubResourceId

  if (isResourceType('pipelines')(params.subResourceType))
    return params.subResourceId

  return undefined
}

function getVariableIdFromParams({
  params,
}: {
  params: Pick<
    Params,
    | 'variableId'
    | 'configFileId'
    | 'childSubResourceType'
    | 'childSubResourceId'
    | 'subResourceType'
    | 'subResourceId'
    | 'resourceType'
    | 'resourceId'
  > | null
}) {
  if (!isDefined(params)) return undefined

  const VARIABLE_RESOURCE_TYPES = [
    'variables',
    'files',
  ]

  const resourceType = params.resourceType as ResourceTypePlural | undefined
  if (isDefined(resourceType) && VARIABLE_RESOURCE_TYPES.includes(resourceType))
    return params.resourceId

  const subResourceType = params.subResourceType as
    | ResourceTypePlural
    | undefined
  if (
    isDefined(subResourceType) &&
    VARIABLE_RESOURCE_TYPES.includes(subResourceType)
  )
    return params.subResourceId

  const childSubResourceType = params.childSubResourceType as
    | ResourceTypePlural
    | undefined
  if (
    isDefined(childSubResourceType) &&
    VARIABLE_RESOURCE_TYPES.includes(childSubResourceType)
  )
    return params.childSubResourceId

  return params.variableId || params.configFileId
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
  params: Params | null
) {
  if (!isDefined(params)) return undefined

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
  getEnvironmentIdFromParams,
  getPipelineIdFromParams,
  getVariableIdFromParams,
  getResourceTypeToBeLinked,
  getLinkedResourceLabel,
  getResourceIdFromParams,
}
