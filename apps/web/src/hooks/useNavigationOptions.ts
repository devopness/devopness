import { SdkModels, ApiResponse } from '@devopness/sdk-js'
import { navigate } from '@reach/router'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { DropdownOption } from '../components/Dropdown'
import { SubMenuButtonProps, SubMenuButtonType } from '../components/SubMenu'
import { ButtonType } from '../components/Button'
import { CrumbProps, CrumbAvatar } from '../components/BreadCrumbs'
import { NavigateOptionProps } from '../components/SubMenu/Navigate'

import { DeleteDialogProps } from '../utils/DeleteDialogUtils'

import { getColor, getMiniCardBackground } from '../helpers/theme'

import { useProfile } from '../app/redux/profile'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'

import { useApplications } from '../app/redux/applications'
import { useCronJobs } from 'src/redux/cron-jobs'
import { useDaemons } from '../app/redux/daemons'
import { useDeployments } from '../app/redux/deployments'
import { useEnvironments } from '../redux/environments'
import { useNetwork } from '../redux/network'
import { useProjects } from '../app/redux/projects'
import { useSSHKeys } from '../app/redux/ssh-keys'
import { useServers } from '../redux/servers'
import { useServices } from '../redux/services'
import { useSourceProviders } from '../redux/source-providers'
import { useUI } from '../app/redux/ui'
import { useVariables } from '../redux/variables'
import { useCloudProviders } from 'src/redux/cloud-providers'
import useIsProjectOwner from './useIsProjectOwner'
import useLocation from './useLocation'
import { EnvironmentRelation, Project, Action } from '@devopness/sdk-js/dist/api/generated/models'

export interface Route {
  /**
   * Route regex
   */
  regex: string
  /**
   * Navigate settings
   */
  meta: {
    /**
     * Breadcrumbs settings
     */
    breadcrumbs: CrumbProps[]
    /**
     * Subcrumbs settings
     */
    subcrumbs: NavigateOptionProps[]
    /**
     * Button settings in the submenu
     */
    submenuButtons: SubMenuButtonProps[]
    /**
     * Dialog box setting to remove records
     */
    deleteDialog?: DeleteDialogProps
    /**
     * Breadcrumb style manually
     */
    breadcrumbsStyle: {
      borderColor: string
      backgroundColor: string
    }
  }
}
interface CrumbConfigurationOptionProps {
  label: string
  resourceType?: SdkModels.ResourceType
  breadcrumbsStyle: {
    borderColor: string
    backgroundColor: string
  }
  navigationPath: string
  icon?: CrumbAvatar
  badge?: CrumbAvatar
}

const isProjectOnBoarding = () => {
  const storageValue = localStorage.getItem('@project_on_boarding')
  return storageValue?.includes('true')
}

const navigateTo = (to: string) => () =>
  navigate(to, {
    state: {
      previous_pathname: location.pathname,
    },
  })

const openedServiceEnvironmentId = (
  service: SdkModels.Service
):
  | SdkModels.ServiceReload
  | SdkModels.ServiceStatusUpdate
  | SdkModels.ServiceRestart => {
  if (Array.isArray(service.environments) && service.environments.length) {
    return { environment_id: service.environments[0].id }
  }
  return { environment_id: Number(undefined) }
}

const getCrumbConfigurationOption = (resourceType?: SdkModels.ResourceType) => {
  const crumbDefault: CrumbConfigurationOptionProps = {
    label: 'Not Found',
    breadcrumbsStyle: {
      borderColor: '#dfe6ff',
      backgroundColor: '#FFF',
    },
    navigationPath: '',
  }

  if (!resourceType) {
    return crumbDefault
  }

  const crumbsByModuleResource: CrumbConfigurationOptionProps[] = [
    {
      label: 'Servers',
      icon: { name: 'server', bgColor: getColor('server') },
      resourceType: SdkModels.ResourceType.Server,
      breadcrumbsStyle: {
        borderColor: '#0496F5',
        backgroundColor: '#EBFAFB',
      },
      navigationPath: 'servers',
    },
    {
      label: 'Applications',
      icon: { name: 'devices', bgColor: getColor('applications') },
      resourceType: SdkModels.ResourceType.Application,
      breadcrumbsStyle: {
        borderColor: '#786efd',
        backgroundColor: '#f2f2fa',
      },
      navigationPath: 'applications',
    },
    {
      label: 'Services',
      icon: { name: 'fillGearFill', bgColor: getColor('service') },
      resourceType: SdkModels.ResourceType.Service,
      breadcrumbsStyle: {
        borderColor: '#B5A7A2',
        backgroundColor: '#FAF8F1',
      },
      navigationPath: 'services',
    },
    {
      label: 'SSH Keys',
      icon: { name: 'key', bgColor: getColor('sshKey') },
      resourceType: SdkModels.ResourceType.SshKey,
      breadcrumbsStyle: {
        borderColor: '#F67771',
        backgroundColor: '#FFF3F3',
      },
      navigationPath: 'ssh-keys',
    },
    {
      label: 'Cron jobs',
      icon: { name: 'alarmOn', bgColor: getColor('cronJob') },
      resourceType: SdkModels.ResourceType.Cronjob,
      breadcrumbsStyle: {
        borderColor: '#A39015',
        backgroundColor: '#F6F4E7',
      },
      navigationPath: 'cronjobs',
    },
    {
      label: 'Daemons',
      icon: { name: 'eye2Line', bgColor: getColor('daemon') },
      resourceType: SdkModels.ResourceType.Daemon,
      breadcrumbsStyle: {
        borderColor: '#537E8C',
        backgroundColor: '#EDF2F3',
      },
      navigationPath: 'daemons',
    },
    {
      label: 'Network rules',
      icon: { name: 'security', bgColor: getColor('network') },
      resourceType: SdkModels.ResourceType.NetworkRule,
      breadcrumbsStyle: {
        borderColor: '#F8BF4D',
        backgroundColor: '#FFF9F0',
      },
      navigationPath: 'network',
    },
    {
      label: 'Applications',
      icon: { name: 'devices', bgColor: getColor('applications') },
      resourceType: SdkModels.ResourceType.Deployment,
      breadcrumbsStyle: {
        borderColor: '#786efd',
        backgroundColor: '#f2f2fa',
      },
      navigationPath: 'applications',
    },
    {
      label: 'Applications',
      icon: { name: 'devices', bgColor: getColor('applications') },
      resourceType: SdkModels.ResourceType.SslCertificate,
      breadcrumbsStyle: {
        borderColor: '#dfe6ff',
        backgroundColor: '#FFF',
      },
      navigationPath: 'applications',
    },
  ]

  return (
    crumbsByModuleResource.find(
      (crumb) => crumb.resourceType === resourceType
    ) || crumbDefault
  )
}

const navigationModuleOptions = (
  projectId: number,
  environmentId?: number
): DropdownOption[] => {
  const getDropdownModuleOption = (resourceType: SdkModels.ResourceType) => {
    const { label, icon, badge } = getCrumbConfigurationOption(resourceType)
    return { label, icon, badge }
  }
  let moduleOptions: DropdownOption[] = []

  if (environmentId) {
    const navigateBasePathEnvironment = `/projects/${projectId}/environments/${environmentId}`

    moduleOptions = [
      ...moduleOptions,
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Application),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/applications/`),
        active: window.location.pathname.includes('applications/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Server),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/servers/`),
        active: window.location.pathname.includes('servers/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.NetworkRule),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/network/`),
        active: window.location.pathname.includes('network/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Cronjob),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/cronjobs/`),
        active: window.location.pathname.includes('cronjobs/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.SshKey),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/ssh-keys/`),
        active: window.location.pathname.includes('ssh-keys/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Daemon),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/daemons/`),
        active: window.location.pathname.includes('daemons/'),
        activeColor: getColor('navigationActiveSection'),
      },
      {
        ...getDropdownModuleOption(SdkModels.ResourceType.Service),
        brokenSequence: false,
        onClick: navigateTo(`${navigateBasePathEnvironment}/services/`),
        active: window.location.pathname.includes('services/'),
        activeColor: getColor('navigationActiveSection'),
      },
    ]
  }

  return moduleOptions
}

const handleGetActionLabel = (action: SdkModels.Action) => {
  const { InProgress, Pending } = SdkModels.ActionStatus
  const { Deployment, SslCertificate } = SdkModels.ResourceType

  const actionResource = action.resource

  if (action.type === SdkModels.ActionType.Remove) {
    if ([InProgress, Pending].includes(action.status)) {
      return 'Removing action'
    } else if (actionResource.type_human_readable) {
      return `${actionResource.type_human_readable} removed`
    }
  } else if (actionResource.data) {
    return actionResource.data.name
  } else if (actionResource.data === null && actionResource.type) {
    if ([Deployment, SslCertificate].includes(actionResource.type)) {
      return 'Application removed'
    }

    return `${actionResource.type_human_readable} removed`
  }
  return 'Undefined'
}

const getApplicationSslState = (application: SdkModels.Application): string => {
  if (application !== null) {
    const wasDeployed = application.last_deployments?.live

    if (Array.isArray(application.ssl_certificates) && wasDeployed) {
      const hasSslCetificates = application.ssl_certificates.length > 0
      return hasSslCetificates ? 'active' : 'inactive'
    }
  }
  return 'inaccessible'
}

const getProfileBreadcrumb = (
  project: SdkModels.ProjectRelation,
  isProjectOwner: boolean
): CrumbProps => ({
  badge: {
    bgColor: isProjectOwner ? '#4a526a' : '#fdba62',
    textColor: isProjectOwner ? '#FFF' : '#4a526a',
  },
  label: `${project.created_by_user?.name}`,
  onClick: navigateTo('/projects'),
  list: [],
})

export const getEnvironemntBreadcrumb = (
  openedEnvironment: ApiResponse<EnvironmentRelation[]>,
  openedProject: ApiResponse<Project> | undefined,
  profileId?: number
): Route[] => {
  let optionsEnvironments: Route[] = []
  if (openedProject?.data) {
    const project: SdkModels.Project = openedProject?.data
    const navigateBasePath = `/projects/${project.id}/environments`
    const breadcrumbsStyle = {
      borderColor: '#FF8700',
      backgroundColor: '#FFF6F0',
    }
    const isProjectOwner = project.created_by_user?.id === profileId
    const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

    const breadcrumbEnvironments: CrumbProps[] = [
      profileBreadcrumb,
      {
        badge: {
          bgColor: getMiniCardBackground(project.id),
        },
        label: `${project.name}`,
        onClick: navigateTo(`${navigateBasePath}/`),
        list: [],
      },
      {
        label: 'Environments',
        onClick: () => { },
        list: [],
        icon: {
          name: 'cubes',
          bgColor: getColor('environment'),
        },
      },
    ]

    const buttonAddEnvironment = {
      label: 'ADD ENVIRONMENT',
      backgroundColor: getColor('environment'),
      borderColor: getColor('environment'),
      typeAction: SubMenuButtonType.Link,
      onClick: navigateTo(`${navigateBasePath}add/`),
      disabled: !isProjectOwner,
      title: isProjectOwner
        ? ''
        : 'Only the owner of the project can manage environments',
    }

    const ownerActions = [
      {
        label: 'All environments',
        onClick: navigateTo(`${navigateBasePath}/`),
        active: true,
        activeColor: getColor('navigationActivePage'),
      },
      {
        label: 'Add environment',
        onClick: navigateTo(`${navigateBasePath}/add/`),
      },
    ]

    optionsEnvironments = [
      {
        regex: '/projects/[0-9]+/environments[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: breadcrumbEnvironments,
          subcrumbs: [
            {
              label: 'All environments',
              list: isProjectOwner ? ownerActions : [],
            },
          ],
          submenuButtons: buttonAddEnvironment ? [buttonAddEnvironment] : [],
        },
      },
      {
        regex: '/projects/[0-9]+/environments/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: breadcrumbEnvironments,
          subcrumbs: [
            {
              label: 'All environments',
              list: [],
              onClick: navigateTo(`${navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      },
    ]
  }

  return optionsEnvironments
}

export const getActionBreadcrumb = (
  openedAction: ApiResponse<Action>,
  profileId: number | undefined,
  project: ApiResponse<Project>
): Route[] => {
  const isProjectOwner = project?.data.created_by_user?.id === profileId
  if (openedAction.data !== null) {
    const action = openedAction.data

    if (action && action.project) {
      const navigateCrumbSettings = getCrumbConfigurationOption(
        action.resource.type
      )

      if (action.environment) {
        const navigateBasePathEnvironment = `/projects/${action.project.id}/environments/${action.environment.id}`

        const actionTypeRemove = action.type === SdkModels.ActionType.Remove

        const handleGetDropdownOptions = () => [
          {
            label: `All ${navigateCrumbSettings.label.toLowerCase()}`,
            onClick: navigateTo(
              `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/`
            ),
          },
          {
            label: `Add ${navigateCrumbSettings.label.toLowerCase()}`,
            onClick: navigateTo(
              `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/add/`
            ),
          },
        ]

        const handleBreadCrumbNavigateTo = () => {
          return navigateTo(
            `${navigateBasePathEnvironment}/${navigateCrumbSettings.navigationPath}/`
          )
        }

        const handleSubcrumbNavigateTo = () => {
          if (!actionTypeRemove && action.resource.data !== null) {
            const { Deployment, SslCertificate } = SdkModels.ResourceType

            const belongApplicationModule = [
              Deployment,
              SslCertificate,
            ].includes(action.resource.type)

            // TO DO: we currently workaround issues on SDK, that does not expose `<resource>_id` attributes on the `SdkModels.*Relation` types by
            // converting the resource.data to a type that exposes `application_id`. In the current code we're converting to `CronJobCreate` type
            // This is obviously a hack and should be refactored
            const resourceTypesApplication = [
              SdkModels.ResourceType.Deployment,
              SdkModels.ResourceType.SslCertificate,
            ].includes(action.resource.type)
            const resource = action.resource
              .data as unknown as SdkModels.CronJobCreate
            const applicationId = resourceTypesApplication
              ? resource.application_id
              : null

            if (belongApplicationModule && applicationId) {
              const routePath = `${navigateCrumbSettings.navigationPath}/${applicationId}`
              return navigateTo(
                `${navigateBasePathEnvironment}/${routePath}/`
              )
            } else {
              const routePath = `${navigateCrumbSettings.navigationPath}/${action.resource.id}`
              return navigateTo(
                `${navigateBasePathEnvironment}/${routePath}/`
              )
            }
          }
        }
        const profileBreadcrumb = getProfileBreadcrumb(project.data, isProjectOwner)

        return [
          {
            regex: '/actions/[0-9]+[/]?$',
            meta: {
              breadcrumbs: [
                profileBreadcrumb || [],
                {
                  badge: {
                    bgColor: getMiniCardBackground(action.project.id),
                  },
                  label: `${action.project.name}`,
                  list: [],
                  onClick: navigateTo(
                    `/projects/${action.project.id}/environments/`
                  ),
                },
                {
                  label: `${action.environment.name}`,
                  list: [],
                  onClick: navigateTo(
                    `/projects/${action.project.id}/environments/${action.environment.id}/`
                  ),
                  icon: {
                    name: 'cubes',
                    bgColor: getColor('environment'),
                  },
                },
                {
                  label: navigateCrumbSettings.label,
                  list: navigationModuleOptions(
                    action.project.id,
                    action.environment.id
                  ),
                  onClick: handleBreadCrumbNavigateTo(),
                  icon: navigateCrumbSettings.icon,
                },
              ],
              subcrumbs: [
                {
                  label: handleGetActionLabel(action),
                  list: handleGetDropdownOptions(),
                  onClick: actionTypeRemove
                    ? undefined
                    : handleSubcrumbNavigateTo(),
                },
                { label: `#${action.id}`, list: [] },
              ],
              submenuButtons: [],
              breadcrumbsStyle: navigateCrumbSettings.breadcrumbsStyle,
            },
          },
        ] as Route[]
      }
    }
  }
  return []
}

const useNavigationOptions = (): Route[] => {
  const [navigationOptions, setNavigationOptions] = useState<Route[]>([])

  const { profile } = useProfile()
  const { setDeleteDialog } = useUI()
  const { openedProject } = useProjects()
  const { openedProvider, providers } = useSourceProviders()
  const { openedCredential } = useCloudProviders()
  const { openedEnvironment } = useEnvironments()
  const { openedApplication } = useApplications()
  const { openedServer } = useServers()
  const {
    openedService,
    updateStatusServiceById,
    reloadServiceById,
    restartServiceById,
  } = useServices()
  const { openedSSHKey } = useSSHKeys()
  const { openedCronJob } = useCronJobs()
  const { openedDaemon } = useDaemons()
  const { openedNetworkRule } = useNetwork()
  const { openedVariable } = useVariables()
  const { openedDeployment } = useDeployments()
  const { location } = useLocation()
  const { currentBreadcrumb } = useBreadcrumb()
  const isProjectOwner = useIsProjectOwner()

  const handleOpenDeleteDialog = useCallback(
    () => () => setDeleteDialog(true),
    []
  )

  const buttonAddMember: SubMenuButtonProps | undefined = useMemo(() => {
    const projectData = openedProject.data
    const environmentData = openedEnvironment.data

    if (projectData !== null && environmentData !== null) {
      const navigateBasePath = `/projects/${projectData.id}/environments/${environmentData.id}/`

      return {
        label: 'ADD MEMBER',
        backgroundColor: getColor('environment'),
        borderColor: getColor('environment'),
        typeAction: SubMenuButtonType.Link,
        onClick: navigateTo(`${navigateBasePath}members/add/`),
        disabled: !isProjectOwner,
        title: isProjectOwner
          ? ''
          : 'Only the owner of the project can manage members',
      }
    }
  }, [openedProject.data, openedEnvironment.data, isProjectOwner])
  const buttonAddEnvironment: SubMenuButtonProps | undefined = useMemo(() => {
    const projectData = openedProject.data

    if (projectData !== null) {
      const navigateBasePath = `/projects/${projectData.id}/environments/`

      return {
        label: 'ADD ENVIRONMENT',
        backgroundColor: getColor('environment'),
        borderColor: getColor('environment'),
        typeAction: SubMenuButtonType.Link,
        onClick: navigateTo(`${navigateBasePath}add/`),
        disabled: !isProjectOwner,
        title: isProjectOwner
          ? ''
          : 'Only the owner of the project can manage environments',
      }
    }
  }, [openedProject.data, isProjectOwner])

  const handleLinkProvider = useCallback(
    (providerName: SdkModels.SocialAccountProvider) => () => {
      if (providers.links) {
        const selectedLinkProvider = providers.links[providerName]
        window.location.replace(selectedLinkProvider)
      }
    },
    [providers.links]
  )

  const getProfileBreadcrumb = (
    project: SdkModels.ProjectRelation
  ): CrumbProps => ({
    badge: {
      bgColor: isProjectOwner ? '#4a526a' : '#fdba62',
      textColor: isProjectOwner ? '#FFF' : '#4a526a',
    },
    label: `${project.created_by_user?.name}`,
    onClick: navigateTo('/projects'),
    list: [],
  })

  const providersAdd = [
    {
      label: 'Bitbucket',
      icon: { name: 'bitbucket' },
      onClick: handleLinkProvider(SdkModels.SocialAccountProvider.Bitbucket),
    },
    {
      label: 'GitLab',
      icon: { name: 'gitlab' },
      onClick: handleLinkProvider(SdkModels.SocialAccountProvider.Gitlab),
    },
    {
      label: 'GitHub',
      icon: { name: 'github' },
      onClick: handleLinkProvider(SdkModels.SocialAccountProvider.Github),
    },
  ]

  const applicationSslState = getApplicationSslState(openedApplication.data)
  const isSslInactiveOrInaccessible = ['inaccessible', 'inactive'].includes(
    applicationSslState
  )

  const navigationOptionsSourceProviders: Route[] = useMemo((): Route[] => {
    const breadcrumbsStyle = {
      borderColor: '#786efd',
      backgroundColor: '#f2f2fa',
    }

    const profileBreadcrumb = {
      badge: {
        bgColor: '#4a526a',
        textColor: '#FFF',
      },
      label: `${profile.data?.name}`,
      onClick: navigateTo('/projects'),
      list: [],
    }

    let optionsSourceProviders: Route[] = [
      {
        regex: '/profile/source-providers[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            profileBreadcrumb,
            { label: 'Source Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [{ label: 'All source providers', list: [] }],
          submenuButtons: [
            {
              label: 'ADD SOURCE PROVIDER',
              backgroundColor: getColor('provider'),
              borderColor: getColor('provider'),
              typeAction: SubMenuButtonType.Dropdown,
              list: providersAdd,
            },
          ],
        },
      },
      {
        regex: '/profile/source-providers/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            profileBreadcrumb,
            { label: 'Source Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            {
              label: 'All source providers',
              list: [],
              onClick: navigateTo('/profile/source-providers/'),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      },
    ]

    const navigateBasePath = '/profile'

    if (openedProvider.data !== null) {
      optionsSourceProviders = [
        ...optionsSourceProviders,
        {
          regex: '/profile/source-providers/[0-9]+[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: [
              profileBreadcrumb,
              {
                label: 'Source Providers',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/source-providers/`),
              },
            ],
            subcrumbs: [
              {
                label: `${openedProvider.data.provider_human_readable}`,
                list: [
                  {
                    label: 'All source providers',
                    onClick: navigateTo(
                      `${navigateBasePath}/source-providers/`
                    ),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                color: getColor('gray30'),
                icon: 'delete',
                label: 'REMOVE',
                buttonType: ButtonType.OutlinedAuxiliary,
                typeAction: SubMenuButtonType.Dialog,
                onClick: handleOpenDeleteDialog(),
              },
            ],
            deleteDialog: {
              module: 'source-providers',
            },
          },
        },
      ]
    }

    return optionsSourceProviders
  }, [openedProvider.data, providers.links, profile.data])

  const navigationOptionsCloudProviders: Route[] = useMemo((): Route[] => {
    const breadcrumbsStyle = {
      borderColor: '#786efd',
      backgroundColor: '#f2f2fa',
    }

    const profileBreadcrumb = {
      badge: {
        bgColor: '#4a526a',
        textColor: '#FFF',
      },
      label: `${profile.data?.name}`,
      onClick: navigateTo('/projects'),
      list: [],
    }

    const navigateBasePath = '/profile'

    let optionsCloudProviders: Route[] = [
      {
        regex: '/profile/cloud-providers[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            profileBreadcrumb,
            { label: 'Cloud Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            {
              label: 'All cloud providers',
              list: [
                {
                  label: 'All cloud providers',
                  onClick: navigateTo(`${navigateBasePath}/cloud-providers`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add cloud provider',
                  onClick: navigateTo(
                    `${navigateBasePath}/cloud-providers/add`
                  ),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'ADD CLOUD PROVIDER',
              backgroundColor: getColor('provider'),
              borderColor: getColor('provider'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${navigateBasePath}/cloud-providers/add`),
            },
          ],
        },
      },
      {
        regex: '/profile/cloud-providers/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            profileBreadcrumb,
            { label: 'Cloud Providers', list: [], onClick: () => {} },
          ],
          subcrumbs: [
            {
              label: 'All cloud providers',
              list: [],
              onClick: navigateTo('/profile/cloud-providers/'),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      },
    ]

    if (openedCredential.data !== null) {
      optionsCloudProviders = [
        ...optionsCloudProviders,
        {
          regex: '/profile/cloud-providers/[0-9]+[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: [
              profileBreadcrumb,
              {
                label: 'Cloud Providers',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/cloud-providers/`),
              },
            ],
            subcrumbs: [
              {
                label: `${openedCredential.data.name}`,
                list: [
                  {
                    label: 'All cloud providers',
                    onClick: navigateTo(`${navigateBasePath}/cloud-providers/`),
                  },
                  {
                    label: 'Add cloud provider',
                    onClick: navigateTo(
                      `${navigateBasePath}/cloud-providers/add`
                    ),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                color: getColor('gray30'),
                icon: 'delete',
                label: 'REMOVE',
                buttonType: ButtonType.OutlinedAuxiliary,
                typeAction: SubMenuButtonType.Dialog,
                onClick: handleOpenDeleteDialog(),
              },
            ],
            deleteDialog: {
              module: 'cloud-providers',
            },
          },
        },
      ]
    }

    return optionsCloudProviders
  }, [openedCredential.data, profile.data])

  const navigationOptionsProjects: Route[] = useMemo((): Route[] => {
    const navigateBasePath = '/projects'

    const breadcrumbsStyle = {
      borderColor: '#dfe6ff',
      backgroundColor: '#FFF',
    }

    let optionsProjects: Route[] = [
      {
        regex: '/projects[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            {
              label: 'Projects',
              list: [],
              onClick: () => {},
            },
          ],
          subcrumbs: [
            {
              label: 'All projects',
              list: [
                {
                  label: 'All projects',
                  onClick: navigateTo(`${navigateBasePath}/`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add project',
                  onClick: navigateTo(`${navigateBasePath}/add/`),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              color: getColor('white'),
              label: 'ADD PROJECT',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${navigateBasePath}/add/`),
            },
          ],
        },
      },
      {
        regex: '/projects/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [{ label: 'Projects', list: [], onClick: () => {} }],
          subcrumbs: [
            {
              label: 'All projects',
              list: [],
              onClick: navigateTo(`${navigateBasePath}/`),
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      },
    ]

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data

      optionsProjects = [
        ...optionsProjects,
        {
          regex: '/projects/[0-9]+/edit[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: [
              {
                label: 'Projects',
                onClick: () => {},
                list: [],
              },
            ],
            subcrumbs: [
              {
                label: `${project.name}`,
                list: [
                  {
                    label: 'All projects',
                    onClick: navigateTo(`${navigateBasePath}/`),
                  },
                  {
                    label: 'Add project',
                    onClick: navigateTo(`${navigateBasePath}/add/`),
                  },
                ],
                onClick: navigateTo(
                  `${navigateBasePath}/${project.id}/environments/`
                ),
              },
              { label: 'Edit', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }

    return optionsProjects
  }, [openedProject.data])

  const navigationOptionsEnvironments: Route[] = useMemo(() => {
    let optionsEnvironments: Route[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}/environments`
      const breadcrumbsStyle = {
        borderColor: '#FF8700',
        backgroundColor: '#FFF6F0',
      }

      const profileBreadcrumb = getProfileBreadcrumb(project)

      const breadcrumbEnvironments: CrumbProps[] = [
        profileBreadcrumb,
        {
          badge: {
            bgColor: getMiniCardBackground(project.id),
          },
          label: `${project.name}`,
          onClick: navigateTo(`${navigateBasePath}/`),
          list: [],
        },
        {
          label: 'Environments',
          onClick: () => {},
          list: [],
          icon: {
            name: 'cubes',
            bgColor: getColor('environment'),
          },
        },
      ]

      if (openedEnvironment.data !== null) {
        const environment: SdkModels.Environment = openedEnvironment.data

        optionsEnvironments = [
          {
            regex: '/projects/[0-9]+/environments/[0-9]+[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: [
                profileBreadcrumb,
                {
                  badge: {
                    bgColor: getMiniCardBackground(project.id),
                  },
                  label: `${project.name}`,
                  onClick: navigateTo(`${navigateBasePath}/`),
                  list: [],
                },
                {
                  icon: {
                    name: 'cubes',
                    bgColor: getColor('environment'),
                  },
                  label: `${environment.name}`,
                  list: [],
                  onClick: () => {},
                },
              ],
              subcrumbs: [{ label: 'Environment resources', list: [] }],
              submenuButtons: [
                {
                  label: 'MEMBERS',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${environment.id}/members/`
                  ),
                },
              ],
            },
          },
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbEnvironments,
              subcrumbs: [
                {
                  label: `${environment.name}`,
                  list: [
                    {
                      label: 'All environments',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add environment',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${environment.id}/`),
                },
                { label: 'Edit', list: [] },
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  disabled: isProjectOnBoarding(),
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: handleOpenDeleteDialog(),
                },
              ],
              deleteDialog: {
                module: 'environments',
              },
            },
          },
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/members[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: [
                {
                  badge: {
                    bgColor: getMiniCardBackground(project.id),
                  },
                  label: `${project.name}`,
                  onClick: navigateTo(`${navigateBasePath}/`),
                  list: [],
                },
                {
                  icon: {
                    name: 'cubes',
                    bgColor: getColor('environment'),
                  },
                  label: `${environment.name}`,
                  list: [],
                  onClick: navigateTo(`${navigateBasePath}/${environment.id}/`),
                },
                {
                  label: 'Members',
                  onClick: () => {},
                  list: [],
                },
              ],
              subcrumbs: [
                {
                  label: 'All members',
                  list: [
                    {
                      label: 'All members',
                      onClick: navigateTo(
                        `${navigateBasePath}/${environment.id}/members/`
                      ),
                      active: true,
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add member',
                      onClick: navigateTo(
                        `${navigateBasePath}/${environment.id}/members/add/`
                      ),
                    },
                  ],
                },
              ],
              submenuButtons: buttonAddMember ? [buttonAddMember] : [],
            },
          },
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/members/add[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: [
                {
                  badge: {
                    bgColor: getMiniCardBackground(project.id),
                  },
                  label: `${project.name}`,
                  onClick: navigateTo(`${navigateBasePath}/`),
                  list: [],
                },
                {
                  icon: {
                    name: 'cubes',
                    bgColor: getColor('environment'),
                  },
                  label: `${environment.name}`,
                  list: [],
                  onClick: navigateTo(`${navigateBasePath}/${environment.id}/`),
                },
                {
                  label: 'Members',
                  onClick: () => {},
                  list: [],
                },
              ],
              subcrumbs: [
                {
                  label: 'Add member',
                  list: [
                    {
                      label: 'All members',
                      onClick: navigateTo(
                        `${navigateBasePath}/${environment.id}/members/`
                      ),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add member',
                      onClick: navigateTo(
                        `${navigateBasePath}/${environment.id}/members/add/`
                      ),
                      active: true,
                      activeColor: getColor('navigationActivePage'),
                    },
                  ],
                },
              ],
              submenuButtons: [],
            },
          },
        ]
      }

      const ownerActions = [
        {
          label: 'All environments',
          onClick: navigateTo(`${navigateBasePath}/`),
          active: true,
          activeColor: getColor('navigationActivePage'),
        },
        {
          label: 'Add environment',
          onClick: navigateTo(`${navigateBasePath}/add/`),
        },
      ]

      optionsEnvironments = [
        ...optionsEnvironments,
        {
          regex: '/projects/[0-9]+/environments[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbEnvironments,
            subcrumbs: [
              {
                label: 'All environments',
                list: isProjectOwner ? ownerActions : [],
              },
            ],
            submenuButtons: buttonAddEnvironment ? [buttonAddEnvironment] : [],
          },
        },
        {
          regex: '/projects/[0-9]+/environments/add[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbEnvironments,
            subcrumbs: [
              {
                label: 'All environments',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`),
              },
              { label: 'Add', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }

    return optionsEnvironments
  }, [openedProject.data, openedEnvironment.data])

  const navigationOptionsServers: Route[] = useMemo((): Route[] => {
    let optionsServers: Route[] = []

    if (openedProject.data !== null && openedEnvironment.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const environment: SdkModels.Environment = openedEnvironment.data

      const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/servers`

      const { breadcrumbsStyle } = getCrumbConfigurationOption(
        SdkModels.ResourceType.Server
      )

      const profileBreadcrumb = getProfileBreadcrumb(project)

      const breadcrumbServers: CrumbProps[] = [
        profileBreadcrumb,
        {
          badge: {
            bgColor: getMiniCardBackground(project.id),
          },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/environments/`),
          list: [],
        },
        {
          label: `${environment.name}`,
          onClick: navigateTo(
            `/projects/${project.id}/environments/${environment.id}/`
          ),
          list: [],
          icon: {
            name: 'cubes',
            bgColor: getColor('environment'),
          },
        },
        {
          label: 'Servers',
          icon: {
            name: 'server',
            bgColor: getColor('server'),
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions(project.id, environment.id),
        },
      ]

      if (openedServer.data !== null) {
        const server: SdkModels.Server = openedServer.data
        optionsServers = [
          ...optionsServers,
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbServers,
              subcrumbs: [
                {
                  label: `${server.hostname}`,
                  list: [
                    {
                      label: 'All servers',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add server',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
              ],
              submenuButtons: [
                {
                  label: 'Redefine connection',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${server.id}/redefine-connection/`
                  ),
                },
              ],
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/setup[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbServers,
              subcrumbs: [
                {
                  label: `${server.hostname}`,
                  list: [],
                  onClick: navigateTo(`${navigateBasePath}/${server.id}/`),
                },
                { label: 'Connect', list: [] },
              ],
              submenuButtons: [],
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/servers/[0-9]+/redefine-connection[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbServers,
              subcrumbs: [
                {
                  label: `${server.hostname}`,
                  list: [
                    {
                      label: 'All servers',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add server',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${server.id}/`),
                },
                { label: 'Redefine connection', list: [] },
              ],
              submenuButtons: [],
            },
          },
        ]
      }

      optionsServers = [
        ...optionsServers,
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/servers[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbServers,
            subcrumbs: [
              {
                label: 'All servers',
                list: [
                  {
                    label: 'All servers',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Add server',
                    onClick: navigateTo(`${navigateBasePath}/add/`),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                label: 'ADD SERVER',
                backgroundColor: getColor('server'),
                borderColor: getColor('server'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
          },
        },
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/servers/add[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbServers,
            subcrumbs: [
              {
                label: 'All servers',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`),
              },
              { label: 'Add', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }

    return optionsServers
  }, [openedProject.data, openedServer.data, openedEnvironment.data])

  const navigationOptionsApplications: Route[] = useMemo((): Route[] => {
    let optionsApplications: Route[] = []

    if (openedProject.data !== null && openedEnvironment.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const environment: SdkModels.Environment = openedEnvironment.data

      const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/applications`
      const { breadcrumbsStyle } = getCrumbConfigurationOption(
        SdkModels.ResourceType.Application
      )
      const profileBreadcrumb = getProfileBreadcrumb(project)

      const breadcrumbApplications: CrumbProps[] = [
        profileBreadcrumb,
        {
          badge: {
            bgColor: getMiniCardBackground(project.id),
          },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/environments/`),
          list: [],
        },
        {
          label: `${environment.name}`,
          onClick: navigateTo(
            `/projects/${project.id}/environments/${environment.id}/`
          ),
          list: [],
          icon: {
            name: 'cubes',
            bgColor: getColor('environment'),
          },
        },
        {
          label: 'Applications',
          icon: {
            name: 'devices',
            bgColor: getColor('applications'),
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions(project.id, environment.id),
        },
      ]

      if (openedApplication.data !== null) {
        const application: SdkModels.Application = openedApplication.data
        const applicationActionOptions = [
          {
            label: 'Deploy',
            onClick: navigateTo(
              `${navigateBasePath}/${application.id}/deploy/`
            ),
            active: window.location.pathname.includes('/deploy/'),
            activeColor: getColor('navigationActivePage'),
          },
          {
            label: 'Deployments',
            onClick: navigateTo(
              `${navigateBasePath}/${application.id}/deployments/`
            ),
            active: window.location.pathname.includes('deployments'),
            activeColor: getColor('navigationActivePage'),
          },
          {
            label: 'SSL',
            onClick: navigateTo(`${navigateBasePath}/${application.id}/ssl/`),
            active: window.location.pathname.includes('ssl'),
            activeColor: getColor('navigationActivePage'),
          },
          {
            label: 'Pipeline',
            onClick: navigateTo(
              `${navigateBasePath}/${application.id}/pipeline/`
            ),
            active: window.location.pathname.includes('pipeline'),
            activeColor: getColor('navigationActivePage'),
          },
          {
            label: 'Variables',
            onClick: navigateTo(
              `${navigateBasePath}/${application.id}/variables/`
            ),
            active: window.location.pathname.includes('variables'),
            activeColor: getColor('navigationActivePage'),
          },
        ]

        if (openedVariable.data !== null) {
          const variable: SdkModels.Variable = openedVariable.data

          optionsApplications = [
            ...optionsApplications,
            {
              regex:
                '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/edit[/]?$',
              meta: {
                breadcrumbsStyle,
                breadcrumbs: breadcrumbApplications,
                subcrumbs: [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${navigateBasePath}/add/`),
                      },
                    ],
                    onClick: navigateTo(
                      `${navigateBasePath}/${application.id}/`
                    ),
                  },
                  {
                    label: `${variable.key}`,
                    list: applicationActionOptions,
                  },
                  { label: 'Edit', list: [] },
                ],
                submenuButtons: [
                  {
                    color: getColor('gray30'),
                    icon: 'delete',
                    label: 'REMOVE',
                    buttonType: ButtonType.OutlinedAuxiliary,
                    typeAction: SubMenuButtonType.Dialog,
                    onClick: handleOpenDeleteDialog(),
                  },
                ],
                deleteDialog: {
                  module: 'variables',
                  label: 'You are about to delete this Variable',
                },
              },
            },
          ]
        }

        if (openedDeployment.data !== null) {
          const deploy: SdkModels.Deployment = openedDeployment.data
          optionsApplications = [
            ...optionsApplications,
            {
              regex:
                '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deployments/[0-9]+[/]?$',
              meta: {
                breadcrumbsStyle,
                breadcrumbs: breadcrumbApplications,
                subcrumbs: [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${navigateBasePath}/`),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${navigateBasePath}/add/`),
                      },
                    ],
                    onClick: navigateTo(
                      `${navigateBasePath}/${application.id}/`
                    ),
                  },
                  {
                    label: 'Deployments',
                    list: applicationActionOptions,
                    onClick: navigateTo(
                      `${navigateBasePath}/${application.id}/deployments/`
                    ),
                  },
                  { label: `#${deploy.id}`, list: [] },
                ],
                submenuButtons: [
                  {
                    label: 'DEPLOY',
                    buttonType: ButtonType.OutlinedSecondary,
                    typeAction: SubMenuButtonType.Link,
                    onClick: navigateTo(
                      `${navigateBasePath}/${application.id}/deploy/`
                    ),
                  },
                ],
              },
            },
          ]
        }

        optionsApplications = [
          ...optionsApplications,
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'edit',
                  label: 'EDIT',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/edit/`
                  ),
                },
                {
                  color: getColor('gray30'),
                  label: 'SETTINGS',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dropdown,
                  list: [
                    {
                      label: 'Pipeline',
                      onClick: navigateTo(
                        `${navigateBasePath}/${application.id}/pipeline/`
                      ),
                    },
                    {
                      label: 'Variables',
                      onClick: navigateTo(
                        `${navigateBasePath}/${application.id}/variables/`
                      ),
                    },
                    { label: 'Remove', onClick: handleOpenDeleteDialog() },
                  ],
                },
                {
                  title:
                    getApplicationSslState(openedApplication.data) ===
                    'inaccessible'
                      ? 'You need to make a at least one successful deploy to apply the SSL certificate in your Application.'
                      : undefined,
                  icon: isSslInactiveOrInaccessible ? 'lockOpen' : 'lock',
                  color: isSslInactiveOrInaccessible
                    ? getColor('gray30')
                    : getColor('success50'),
                  label: 'SSL',
                  disabled:
                    getApplicationSslState(openedApplication.data) ===
                    'inaccessible',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  notAppear: openedApplication.data?.type !== 'web',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/ssl/`
                  ),
                },
                {
                  label: 'DEPLOYMENTS',
                  buttonType: ButtonType.OutlinedSecondary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/deployments/`
                  ),
                },
                {
                  typeAction: SubMenuButtonType.Link,
                  label: 'DEPLOY',
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/deploy/`
                  ),
                },
              ],
              deleteDialog: {
                module: 'applications',
              },
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/edit[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
                },
                { label: 'Edit', list: [] },
              ],
              submenuButtons: [],
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipeline[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
                },
                {
                  label: 'Pipeline',
                  list: applicationActionOptions,
                },
              ],
              submenuButtons: [
                {
                  label: 'DEPLOY',
                  typeAction: SubMenuButtonType.Link,
                  buttonType: ButtonType.OutlinedSecondary,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/deploy/`
                  ),
                },
                {
                  label: 'ADD STEP',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/pipeline/add/`
                  ),
                },
              ],
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipeline/add[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
                },
                {
                  label: 'Pipeline',
                  list: applicationActionOptions,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/pipeline/`
                  ),
                },
                { label: 'Add', list: [] },
              ],
              submenuButtons: [],
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
                },
                { label: 'Variables', list: applicationActionOptions },
              ],
              submenuButtons: [
                {
                  typeAction: SubMenuButtonType.Link,
                  label: 'DEPLOY',
                  buttonType: ButtonType.OutlinedSecondary,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/deploy/`
                  ),
                },
                {
                  label: 'ADD VARIABLES',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/variables/add/`
                  ),
                },
              ],
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/add[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
                },
                {
                  label: 'Variables',
                  list: applicationActionOptions,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/variables/`
                  ),
                },
                { label: 'Add', list: [] },
              ],
              submenuButtons: [],
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deploy[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
                },
                { label: 'Deploy', list: applicationActionOptions },
              ],
              submenuButtons: [],
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deployments[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
                },
                { label: 'Deployments', list: applicationActionOptions },
              ],
              submenuButtons: [
                {
                  typeAction: SubMenuButtonType.Link,
                  buttonType: ButtonType.OutlinedSecondary,
                  label: 'DEPLOY',
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/deploy/`
                  ),
                },
              ],
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`),
                },
                { label: 'SSL', list: applicationActionOptions },
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'Remove',
                  disabled: application.ssl_certificates?.length === 0,
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: handleOpenDeleteDialog(),
                  title:
                    application.ssl_certificates?.length === 0
                      ? 'There’s  no SSL certificate to remove'
                      : undefined,
                },
                {
                  typeAction: SubMenuButtonType.Link,
                  label: 'DEPLOY',
                  buttonType: ButtonType.OutlinedSecondary,
                  onClick: navigateTo(
                    `${navigateBasePath}/${application.id}/deploy/`
                  ),
                },
              ],
              deleteDialog: {
                module: 'ssl_certificates',
              },
            },
          },
        ]
      }

      optionsApplications = [
        ...optionsApplications,
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/applications[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbApplications,
            subcrumbs: [
              {
                label: 'All applications',
                list: [
                  {
                    label: 'All applications',
                    onClick: navigateTo(`${navigateBasePath}`),
                    active: true,
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Add application',
                    onClick: navigateTo(`${navigateBasePath}/add/`),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                label: 'ADD APPLICATION',
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
          },
        },
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/applications/add[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbApplications,
            subcrumbs: [
              {
                label: 'All applications',
                list: [],
                onClick: navigateTo(navigateBasePath),
              },
              { label: 'Add', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }
    return optionsApplications
  }, [
    openedProject.data,
    openedEnvironment.data,
    openedApplication.data,
    openedVariable.data,
    openedDeployment.data,
  ])

  const navigationOptionsServices: Route[] = useMemo((): Route[] => {
    let optionsServices: Route[] = []

    if (openedProject.data !== null && openedEnvironment.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const environment: SdkModels.Environment = openedEnvironment.data

      const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/services`
      const { breadcrumbsStyle } = getCrumbConfigurationOption(
        SdkModels.ResourceType.Service
      )

      const profileBreadcrumb = getProfileBreadcrumb(project)

      const breadcrumbServices: CrumbProps[] = [
        profileBreadcrumb,
        {
          badge: {
            bgColor: getMiniCardBackground(project.id),
          },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/environments/`),
          list: [],
        },
        {
          label: `${environment.name}`,
          list: [],
          onClick: navigateTo(
            `/projects/${project.id}/environments/${environment.id}/`
          ),
          icon: {
            name: 'cubes',
            bgColor: getColor('environment'),
          },
        },
        {
          label: 'Services',
          icon: {
            name: 'fillGearFill',
            bgColor: getColor('service'),
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions(project.id, environment.id),
        },
      ]

      if (openedService.data !== null) {
        const service: SdkModels.Service = openedService.data
        optionsServices = [
          ...optionsServices,
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbServices,
              subcrumbs: [
                {
                  label: `${service.type_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'edit',
                  label: 'EDIT',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${service.id}/edit/`
                  ),
                },
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: handleOpenDeleteDialog(),
                  disabled: service.auto_generated,
                  title: service.auto_generated
                    ? 'Auto-generated services cannot be removed.'
                    : undefined,
                },
                {
                  color: getColor('white'),
                  label: 'ACTIONS',
                  backgroundColor: getColor('primary'),
                  typeAction: SubMenuButtonType.Dropdown,
                  list: [
                    {
                      label: 'Status',
                      onClick: () => {
                        const serviceEnvironmentId = openedServiceEnvironmentId(
                          service
                        )
                        updateStatusServiceById(
                          service.id,
                          serviceEnvironmentId
                        )
                      },
                    },
                    {
                      label: 'Reload',
                      onClick: () => {
                        const serviceEnvironmentId = openedServiceEnvironmentId(
                          service
                        )
                        reloadServiceById(service.id, serviceEnvironmentId)
                      },
                    },
                    {
                      label: 'Restart',
                      onClick: () => {
                        const serviceEnvironmentId = openedServiceEnvironmentId(
                          service
                        )
                        restartServiceById(service.id, serviceEnvironmentId)
                      },
                    },
                  ],
                },
              ],
              deleteDialog: {
                module: 'services',
              },
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/services/[0-9]+/edit[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbServices,
              subcrumbs: [
                {
                  label: `${service.type_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
                {
                  label: 'Edit',
                  list: [],
                },
              ],
              submenuButtons: [],
              deleteDialog: {
                module: 'services',
              },
            },
          },
        ]
      }

      optionsServices = [
        ...optionsServices,
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/services[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbServices,
            subcrumbs: [
              {
                label: 'All services',
                list: [
                  {
                    label: 'All services',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Add service',
                    onClick: navigateTo(`${navigateBasePath}/add/`),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                label: 'ADD SERVICE',
                backgroundColor: getColor('service'),
                borderColor: getColor('service'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
          },
        },
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/services/add[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbServices,
            subcrumbs: [
              {
                label: 'All services',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`),
              },
              { label: 'Add', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }
    return optionsServices
  }, [openedProject.data, openedEnvironment.data, openedService.data])

  const navigationOptionsSshKeys: Route[] = useMemo((): Route[] => {
    let optionsSshKeys: Route[] = []

    if (openedProject.data !== null && openedEnvironment.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const environment: SdkModels.Environment = openedEnvironment.data

      const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/ssh-keys`

      const { breadcrumbsStyle } = getCrumbConfigurationOption(
        SdkModels.ResourceType.SshKey
      )

      const profileBreadcrumb = getProfileBreadcrumb(project)

      const breadcrumbSshKey: CrumbProps[] = [
        profileBreadcrumb,
        {
          badge: {
            bgColor: getMiniCardBackground(project.id),
          },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/environments/`),
          list: [],
        },
        {
          label: `${environment.name}`,
          onClick: navigateTo(
            `/projects/${project.id}/environments/${environment.id}/`
          ),
          list: [],
          icon: {
            name: 'cubes',
            bgColor: getColor('environment'),
          },
        },
        {
          label: 'SSH Keys',
          icon: {
            name: 'key',
            bgColor: getColor('sshKey'),
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions(project.id, environment.id),
        },
      ]

      if (openedSSHKey.data !== null) {
        const sshKey: SdkModels.SshKey = openedSSHKey.data
        optionsSshKeys = [
          ...optionsSshKeys,
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbSshKey,
              subcrumbs: [
                {
                  label: `${sshKey.name}`,
                  list: [
                    {
                      label: 'All SSH keys',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add SSH key',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'edit',
                  label: 'EDIT',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${sshKey.id}/edit/`),
                },
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: handleOpenDeleteDialog(),
                },
              ],
              deleteDialog: {
                module: 'sshkeys',
              },
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/edit[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbSshKey,
              subcrumbs: [
                {
                  label: `${sshKey.name}`,
                  list: [
                    {
                      label: 'All SSH keys',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add SSH key',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
                { label: 'Edit', list: [] },
              ],
              submenuButtons: [],
            },
          },
        ]
      }

      optionsSshKeys = [
        ...optionsSshKeys,
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbSshKey,
            subcrumbs: [
              {
                label: 'All SSH Keys',
                list: [
                  {
                    label: 'All SSH Keys',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Add SSH Key',
                    onClick: navigateTo(`${navigateBasePath}/add/`),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                label: 'ADD SSH Key',
                backgroundColor: getColor('sshKey'),
                borderColor: getColor('sshKey'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
          },
        },
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/add[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbSshKey,
            subcrumbs: [
              {
                label: 'All SSH Keys',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`),
              },
              { label: 'Add', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }
    return optionsSshKeys
  }, [openedProject.data, openedEnvironment.data, openedSSHKey.data])

  const navigationOptionsCronJobs: Route[] = useMemo((): Route[] => {
    let optionsCronJobs: Route[] = []

    if (openedProject.data !== null && openedEnvironment.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const environment: SdkModels.Environment = openedEnvironment.data

      const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/cronjobs`
      const { breadcrumbsStyle } = getCrumbConfigurationOption(
        SdkModels.ResourceType.Cronjob
      )

      const profileBreadcrumb = getProfileBreadcrumb(project)

      const breadcrumbCronJob: CrumbProps[] = [
        profileBreadcrumb,
        {
          badge: {
            bgColor: getMiniCardBackground(project.id),
          },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/environments/`),
          list: [],
        },
        {
          label: `${environment.name}`,
          onClick: navigateTo(
            `/projects/${project.id}/environments/${environment.id}/`
          ),
          list: [],
          icon: {
            name: 'cubes',
            bgColor: getColor('environment'),
          },
        },
        {
          label: 'Cron jobs',
          icon: {
            name: 'alarmOn',
            bgColor: getColor('cronJob'),
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions(project.id, environment.id),
        },
      ]

      if (openedCronJob.data !== null) {
        const cronjob: SdkModels.CronJob = openedCronJob.data
        optionsCronJobs = [
          ...optionsCronJobs,
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbCronJob,
              subcrumbs: [
                {
                  label: `${cronjob.name}`,
                  list: [
                    {
                      label: 'All cronjobs',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add cronjob',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'edit',
                  label: 'EDIT',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${cronjob.id}/edit/`
                  ),
                  disabled: Boolean(cronjob.application),
                  title: cronjob.application
                    ? 'Cron jobs required by an application cannot be edited.'
                    : undefined,
                },
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: handleOpenDeleteDialog(),
                  disabled: openedCronJob.data?.auto_generated,
                  title: openedCronJob.data?.auto_generated
                    ? 'Autogenerated daemons required by an application are only removed from the removal of the application itself'
                    : undefined,
                },
              ],
              deleteDialog: {
                module: 'cronjobs',
              },
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/edit[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbCronJob,
              subcrumbs: [
                {
                  label: `${cronjob.name}`,
                  list: [
                    {
                      label: 'All cron jobs',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add cron job',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${cronjob.id}/`),
                },
                { label: 'Edit', list: [] },
              ],
              submenuButtons: [],
            },
          },
        ]
      }

      optionsCronJobs = [
        ...optionsCronJobs,
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbCronJob,
            subcrumbs: [
              {
                label: 'All cron jobs',
                list: [
                  {
                    label: 'All cron jobs',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Add cron job',
                    onClick: navigateTo(`${navigateBasePath}/add/`),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                label: 'ADD CRON JOB',
                backgroundColor: getColor('cronJob'),
                borderColor: getColor('cronJob'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
          },
        },
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/add[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbCronJob,
            subcrumbs: [
              {
                label: 'All cron jobs',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`),
              },
              { label: 'Add', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }
    return optionsCronJobs
  }, [openedProject.data, openedEnvironment.data, openedCronJob.data])

  const navigationOptionsDaemons: Route[] = useMemo((): Route[] => {
    let optionsDaemons: Route[] = []

    if (openedProject.data !== null && openedEnvironment.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const environment: SdkModels.Environment = openedEnvironment.data

      const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/daemons`
      const { breadcrumbsStyle } = getCrumbConfigurationOption(
        SdkModels.ResourceType.Daemon
      )

      const profileBreadcrumb = getProfileBreadcrumb(project)

      const breadcrumbDaemons: CrumbProps[] = [
        profileBreadcrumb,
        {
          badge: {
            bgColor: getMiniCardBackground(project.id),
          },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/environments/`),
          list: [],
        },
        {
          label: `${environment.name}`,
          list: [],
          onClick: navigateTo(
            `/projects/${project.id}/environments/${environment.id}/`
          ),
          icon: {
            name: 'cubes',
            bgColor: getColor('environment'),
          },
        },
        {
          label: 'Daemons',
          icon: {
            name: 'eye2Line',
            bgColor: getColor('daemon'),
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions(project.id, environment.id),
        },
      ]

      if (openedDaemon.data !== null) {
        const daemon: SdkModels.Daemon = openedDaemon.data
        optionsDaemons = [
          ...optionsDaemons,
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbDaemons,
              subcrumbs: [
                {
                  label: `${daemon.name}`,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'edit',
                  label: 'EDIT',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${daemon.id}/edit/`),
                  disabled: Boolean(daemon.application),
                  title: daemon.application
                    ? 'Daemons required by an application cannot be edited.'
                    : undefined,
                },
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: handleOpenDeleteDialog(),
                  disabled: openedDaemon.data?.auto_generated,
                  title: openedDaemon.data?.auto_generated
                    ? 'Autogenerated daemons required by an application are only removed from the removal of the application itself'
                    : undefined,
                },
              ],
              deleteDialog: {
                module: 'daemons',
              },
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbDaemons,
              subcrumbs: [
                {
                  label: `${daemon.name}`,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${daemon.id}/`),
                },
                { label: 'Edit', list: [] },
              ],
              submenuButtons: [],
            },
          },
        ]
      }

      optionsDaemons = [
        ...optionsDaemons,
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/daemons[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbDaemons,
            subcrumbs: [
              {
                label: 'All daemons',
                list: [
                  {
                    label: 'All daemons',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Add daemon',
                    onClick: navigateTo(`${navigateBasePath}/add/`),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                label: 'ADD DAEMON',
                backgroundColor: getColor('daemon'),
                borderColor: getColor('daemon'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
          },
        },
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/daemons/add[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbDaemons,
            subcrumbs: [
              {
                label: 'All daemons',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`),
              },
              { label: 'Add', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }
    return optionsDaemons
  }, [openedProject.data, openedEnvironment.data, openedDaemon.data])

  const navigationOptionsNetworkRules: Route[] = useMemo((): Route[] => {
    let optionsNetworkRules: Route[] = []

    if (openedProject.data !== null && openedEnvironment.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const environment: SdkModels.Environment = openedEnvironment.data

      const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/network`

      const { breadcrumbsStyle } = getCrumbConfigurationOption(
        SdkModels.ResourceType.NetworkRule
      )

      const profileBreadcrumb = getProfileBreadcrumb(project)

      const breadcrumbNetworks: CrumbProps[] = [
        profileBreadcrumb,
        {
          badge: {
            bgColor: getMiniCardBackground(project.id),
          },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/environments/`),
          list: [],
        },
        {
          label: `${environment.name}`,
          onClick: navigateTo(
            `/projects/${project.id}/environments/${environment.id}/`
          ),
          list: [],
          icon: {
            name: 'cubes',
            bgColor: getColor('environment'),
          },
        },
        {
          label: 'Network rules',
          icon: {
            name: 'security',
            bgColor: getColor('network'),
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions(project.id, environment.id),
        },
      ]

      if (openedNetworkRule.data !== null) {
        const networkRule: SdkModels.NetworkRule = openedNetworkRule.data
        optionsNetworkRules = [
          ...optionsNetworkRules,
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/network/[0-9]+[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbNetworks,
              subcrumbs: [
                {
                  label: `${networkRule.name}`,
                  list: [
                    {
                      label: 'All network rules',
                      onClick: navigateTo(`${navigateBasePath}/`),
                    },
                    {
                      label: 'Add network rule',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'edit',
                  label: 'EDIT',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(
                    `${navigateBasePath}/${networkRule.id}/edit/`
                  ),
                },
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: handleOpenDeleteDialog(),
                },
              ],
              deleteDialog: {
                module: 'network',
              },
            },
          },
          {
            regex:
              '/projects/[0-9]+/environments/[0-9]+/network/[0-9]+/edit[/]?$',
            meta: {
              breadcrumbsStyle,
              breadcrumbs: breadcrumbNetworks,
              subcrumbs: [
                {
                  label: `${networkRule.name}`,
                  list: [
                    {
                      label: 'All network rules',
                      onClick: navigateTo(`${navigateBasePath}/`),
                      active: true,
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add network rule',
                      onClick: navigateTo(`${navigateBasePath}/add/`),
                    },
                  ],
                },
                { label: 'Edit', list: [] },
              ],
              submenuButtons: [],
            },
          },
        ]
      }

      optionsNetworkRules = [
        ...optionsNetworkRules,
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/network[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbNetworks,
            subcrumbs: [
              {
                label: 'All network rules',
                list: [
                  {
                    label: 'All network rules',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Add network rule',
                    onClick: navigateTo(`${navigateBasePath}/add/`),
                  },
                ],
              },
            ],
            submenuButtons: [
              {
                label: 'ADD NETWORK RULE',
                backgroundColor: getColor('network'),
                borderColor: getColor('network'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
          },
        },
        {
          regex: '/projects/[0-9]+/environments/[0-9]+/network/add[/]?$',
          meta: {
            breadcrumbsStyle,
            breadcrumbs: breadcrumbNetworks,
            subcrumbs: [
              {
                label: 'All network rules',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`),
              },
              { label: 'Add', list: [] },
            ],
            submenuButtons: [],
          },
        },
      ]
    }
    return optionsNetworkRules
  }, [openedProject.data, openedEnvironment.data, openedNetworkRule.data])

  useEffect(() => {
    setNavigationOptions([
      ...navigationOptionsEnvironments,
      ...navigationOptionsSourceProviders,
      ...navigationOptionsCloudProviders,
      ...navigationOptionsProjects,
      ...navigationOptionsServers,
      ...navigationOptionsApplications,
      ...navigationOptionsServices,
      ...navigationOptionsSshKeys,
      ...navigationOptionsCronJobs,
      ...navigationOptionsDaemons,
      ...navigationOptionsNetworkRules,
    ])
  }, [
    setNavigationOptions,
    location,
    currentBreadcrumb,
    profile.data,
    providers.links,
    openedProvider.data,
    openedProject.data,
    openedEnvironment.data,
    openedServer.data,
    openedApplication.data,
    openedService.data,
    openedSSHKey.data,
    openedCronJob.data,
    openedDaemon.data,
    openedNetworkRule.data,
    openedVariable.data,
    openedDeployment.data,
    openedCredential.data,
  ])

  return navigationOptions
}

export const defaultNavigation: Route = {
  regex: '',
  meta: {
    breadcrumbs: [],
    subcrumbs: [],
    submenuButtons: [],
    breadcrumbsStyle: {
      borderColor: '#dfe6ff',
      backgroundColor: '#FFF',
    },
  },
}

export default useNavigationOptions
