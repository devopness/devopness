import { useCallback, useEffect, useState, useMemo } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { navigate } from '@reach/router'

import { getColor, getMiniCardBackground } from '../app/helpers/theme'

import { DropdownOption } from '../components/Dropdown'
import { ButtonType } from '../components/Button'
import { CrumbProps } from '../components/BreadCrumbs'
import { NavigateOptionProps } from '../components/SubMenu/Navigate'
import { SubMenuButtonProps, SubMenuButtonType } from '../components/SubMenu'
import { DeleteDialogProps } from '../utils/DeleteDialogUtils'

import { useUI } from '../app/redux/ui'

import { useProjects } from '../app/redux/projects'
import { useSourceProviders } from '../redux/source-providers'
import { useEnvironments } from '../redux/environments'
import { useServers } from '../redux/servers'
import { useApplications } from '../app/redux/applications'
import { useServices } from '../redux/services'
import { useSSHKeys } from '../app/redux/ssh-keys'
import { useCronJobs } from '../app/redux/cron-jobs'
import { useDaemons } from '../app/redux/daemons'
import { useNetwork } from '../redux/network'
import { useVariables } from '../redux/variables'
import { useDeployments } from '../app/redux/deployments'

import useLocation from './useLocation'

export interface Route {
  /**
   * Route regex
   */
  regex: string;
  /**
   * Navigate settings
   */
  meta: {
    /**
     * Breadcrumbs settings
     */
    breadcrumbs: CrumbProps[];
    /**
     * Subcrumbs settings
     */
    subcrumbs: NavigateOptionProps[];
    /**
     * Button settings in the submenu
     */
    submenuButtons: SubMenuButtonProps[];
    /**
     * Dialog box setting to remove records
     */
    deleteDialog?: DeleteDialogProps;
  };
}

const useNavigationOptions = (): Route[] => {
  const [navigationOptions, setNavigationOptions] = useState<Route[]>([])

  const { setDeleteDialog } = useUI()
  const { openedProject, projects } = useProjects()
  const { openedProvider, providers } = useSourceProviders()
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
  const { openedDaemons } = useDaemons()
  const { openedNetworkRule } = useNetwork()
  const { openedVariable } = useVariables()
  const { openedDeployment } = useDeployments()
  const { location } = useLocation()

  const openDeleteDialog = useCallback(() => () => setDeleteDialog(true), [])

  const openedServiceEnvironmentId = useCallback((service: SdkModels.Service): SdkModels.ServiceReload | SdkModels.ServiceStatusUpdate | SdkModels.ServiceRestart => {
    if (Array.isArray(service.environments) && service.environments.length) {
      return { environment_id: service.environments[0].id }
    }
    return { environment_id: Number(undefined) }
  }, [])

  const handleLinkProvider = (providerName: SdkModels.SocialAccountProvider) => {
    return () => {
      if (providers.links) {
        const selectedLinkProvider = providers.links[providerName]
        window.location.replace(selectedLinkProvider)
      }
    }
  }

  const providersAdd = useMemo(() => {
    return [
      {
        label: 'Bitbucket',
        icon: { name: 'bitbucket' },
        onClick: handleLinkProvider(SdkModels.SocialAccountProvider.Bitbucket)
      },
      {
        label: 'GitLab',
        icon: { name: 'gitlab' },
        onClick: handleLinkProvider(SdkModels.SocialAccountProvider.Gitlab)
      },
      {
        label: 'GitHub',
        icon: { name: 'github' },
        onClick: handleLinkProvider(SdkModels.SocialAccountProvider.Github)
      }
    ]
  }, [providers.links])

  const getCardColorByProjectIndex = useCallback((projectId: number): string => {
    const allProjects: SdkModels.Project[] = projects.data

    if (Array.isArray(allProjects) && projectId !== 0) {
      const indexPosition = allProjects.findIndex((project: SdkModels.Project) => {
        return (project.id === projectId)
      })
      return getMiniCardBackground(indexPosition)
    }
    return 'tranparent'
  }, [projects.data])

  const navigateTo = useCallback((to: string) => () => {
    navigate(to)
  }, [])

  const deleteDialog = useCallback(() => () => {
    setDeleteDialog(true)
  }, [])

  const getApplicationSslState = useCallback((): string => {
    const application: SdkModels.Application = openedApplication.data

    if (application !== null) {
      const wasDeployed = application.last_deployments?.live

      if (Array.isArray(application.ssl_certificates) && wasDeployed) {
        const hasSslCetificates = application.ssl_certificates.length > 0
        return hasSslCetificates ? 'active' : 'inactive'
      }
    }
    return 'inaccessible'
  }, [openedApplication.data])

  const isSslInactiveOrInaccessible = ['inaccessible', 'inactive'].includes(getApplicationSslState())

  const navigationOptionsSourceProviders: Route[] = useMemo((): Route[] => {
    let optionsSourceProviders: Route[] = [
      {
        regex: '/profile/source-providers/$',
        meta: {
          breadcrumbs: [
            { label: 'Profile', list: [], onClick: () => { } },
            { label: 'Source Providers', list: [], onClick: () => { } },
          ],
          subcrumbs: [{ label: 'All source providers', list: [] }],
          submenuButtons: [
            {
              label: 'ADD SOURCE PROVIDER',
              backgroundColor: getColor('provider'),
              borderColor: getColor('provider'),
              typeAction: SubMenuButtonType.Dropdown,
              list: providersAdd
            }
          ]
        }
      },
      {
        regex: '/profile/source-providers/add/$',
        meta: {
          breadcrumbs: [
            { label: 'Profile', list: [], onClick: () => { } },
            { label: 'Source Providers', list: [], onClick: () => { } },
          ],
          subcrumbs: [
            {
              label: 'All source providers',
              list: [],
              onClick: navigateTo('/profile/source-providers/')
            },
            { label: 'Add', list: [] }
          ],
          submenuButtons: []
        }
      }
    ]

    const navigateBasePath = `/profile`

    if (openedProvider.data !== null) {
      optionsSourceProviders = [
        ...optionsSourceProviders,
        {
          regex: '/profile/source-providers/[0-9]+/$',
          meta: {
            breadcrumbs: [
              { label: 'Profile', list: [], onClick: () => { } },
              {
                label: 'Source Providers',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/source-providers/`)
              },
            ],
            subcrumbs: [
              {
                label: `${openedProvider.data.provider_human_readable}`,
                list: [
                  {
                    label: 'All source providers',
                    onClick: navigateTo(`${navigateBasePath}/source-providers/`)
                  }
                ]
              }
            ],
            submenuButtons: [
              {
                color: getColor('gray30'),
                icon: 'delete',
                label: 'REMOVE',
                buttonType: ButtonType.OutlinedAuxiliary,
                typeAction: SubMenuButtonType.Dialog,
                onClick: openDeleteDialog(),
              }
            ],
            deleteDialog: {
              module: 'source-providers'
            }
          }
        }
      ]
    }

    return optionsSourceProviders
  }, [openedProvider.data, providers.links])

  const navigationModuleOptions: DropdownOption[] = useMemo(() => {
    let moduleOptions: DropdownOption[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}`

      moduleOptions = [
        ...moduleOptions,
        {
          brokenSequence: false,
          label: 'Environments',
          icon: { name: 'cubes', bgColor: getColor('environment') },
          onClick: navigateTo(`${navigateBasePath}/environments/`),
          active: (window.location.pathname.includes('environments/')),
          activeColor: getColor('navigationActiveSection')
        },
        {
          brokenSequence: false,
          label: 'Servers',
          icon: { name: 'server', bgColor: getColor('server') },
          onClick: navigateTo(`${navigateBasePath}/servers/`),
          active: (window.location.pathname.includes('servers/')),
          activeColor: getColor('navigationActiveSection')
        },
        {
          brokenSequence: false,
          label: 'Applications',
          icon: { name: 'devices', bgColor: getColor('applications') },
          onClick: navigateTo(`${navigateBasePath}/applications/`),
          active: (window.location.pathname.includes('applications/')),
          activeColor: getColor('navigationActiveSection')
        },
        {
          brokenSequence: false,
          label: 'Services',
          icon: { name: 'fillGearFill', bgColor: getColor('service') },
          onClick: navigateTo(`${navigateBasePath}/services/`),
          active: (window.location.pathname.includes('services/')),
          activeColor: getColor('navigationActiveSection')
        },
        {
          brokenSequence: false,
          label: 'SSH Keys',
          icon: { name: 'key', bgColor: getColor('sshKey') },
          onClick: navigateTo(`${navigateBasePath}/ssh-keys/`),
          active: (window.location.pathname.includes('ssh-keys/')),
          activeColor: getColor('navigationActiveSection')
        },
        {
          brokenSequence: false,
          label: 'Cron jobs',
          icon: { name: 'alarmOn', bgColor: getColor('cronJob') },
          onClick: navigateTo(`${navigateBasePath}/cronjobs/`),
          active: (window.location.pathname.includes('cronjobs/')),
          activeColor: getColor('navigationActiveSection')
        },
        {
          brokenSequence: false,
          label: 'Daemons',
          icon: { name: 'eye2Line', bgColor: getColor('daemon') },
          onClick: navigateTo(`${navigateBasePath}/daemons/`),
          active: (window.location.pathname.includes('daemons/')),
          activeColor: getColor('navigationActiveSection')
        },
        {
          brokenSequence: false,
          label: 'Network rules',
          icon: { name: 'security', bgColor: getColor('network') },
          onClick: navigateTo(`${navigateBasePath}/network/`),
          active: (window.location.pathname.includes('network/')),
          activeColor: getColor('navigationActiveSection')
        },
        {
          brokenSequence: true,
          label: 'Overview',
          onClick: navigateTo(`${navigateBasePath}/`),
          active: (window.location.pathname === `${navigateBasePath}/`),
          activeColor: getColor('navigationActivePage'),
        }
      ]
    }

    return moduleOptions
  }, [openedProject.data])

  const navigationOptionsProjects: Route[] = useMemo((): Route[] => {
    const navigateBasePath = '/projects'
    let optionsProjects: Route[] = [
      {
        regex: '/projects/$',
        meta: {
          breadcrumbs: [
            {
              label: 'Projects',
              list: [],
              onClick: () => { }
            }
          ],
          subcrumbs: [{
            label: 'All projects',
            list: [
              { label: 'All projects', onClick: navigateTo(`${navigateBasePath}/`), active: true, activeColor: getColor('navigationActivePage') },
              { label: 'Add project', onClick: navigateTo(`${navigateBasePath}/add/`) }
            ]
          }],
          submenuButtons: [
            {
              color: getColor('white'),
              label: 'ADD PROJECT',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo('add/')
            }
          ]
        }
      },
      {
        regex: '/projects/add/$',
        meta: {
          breadcrumbs: [
            { label: 'Projects', list: [], onClick: () => { } }
          ],
          subcrumbs: [
            { label: 'All projects', list: [], onClick: navigateTo(`${navigateBasePath}/`) },
            { label: 'Add', list: [] }
          ],
          submenuButtons: []
        }
      }
    ]

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      optionsProjects = [
        ...optionsProjects,
        {
          regex: '/projects/[0-9]+/$',
          meta: {
            breadcrumbs: [
              {
                badge: { bgColor: getCardColorByProjectIndex(project.id || 0) },
                label: `${project.name}`,
                onClick: () => { },
                list: [],
              },
              {
                label: 'Overview',
                onClick: () => { },
                list: navigationModuleOptions,
              }
            ],
            subcrumbs: [{ label: 'Summary', list: [] }],
            submenuButtons: [
              {
                color: getColor('gray30'),
                icon: 'edit',
                label: 'EDIT',
                buttonType: ButtonType.OutlinedAuxiliary,
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo('edit/')
              }
            ]
          }
        },
        {
          regex: '/projects/[0-9]+/edit/$',
          meta: {
            breadcrumbs: [
              {
                badge: { bgColor: getCardColorByProjectIndex(openedProject.data?.id) },
                label: `${openedProject.data?.name}`,
                onClick: () => { },
                list: [
                  {
                    label: 'All projects',
                    onClick: navigateTo(`${navigateBasePath}/`)
                  },
                  {
                    label: 'Add project',
                    onClick: navigateTo(`${navigateBasePath}/add/`)
                  }
                ],
              }
            ],
            subcrumbs: [{ label: 'Setup', list: [] }],
            submenuButtons: []
          }
        }
      ]
    }

    return optionsProjects
  }, [openedProject.data])

  const navigationOptionsEnvironments: Route[] = useMemo(() => {
    let optionsEnvironments: Route[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}/environments`

      const breadcrumbEnvironments: CrumbProps[] = [
        {
          badge: { bgColor: getCardColorByProjectIndex(project.id || 0) },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/`),
          list: [],
        },
        {
          icon: {
            name: 'cubes',
            bgColor: getColor('environment')
          },
          label: 'Environments',
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions,
        },
      ]

      if (openedEnvironment.data !== null) {
        const environment: SdkModels.Environment = openedEnvironment.data

        optionsEnvironments = [
          ...optionsEnvironments,
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/$',
            meta: {
              breadcrumbs: breadcrumbEnvironments,
              subcrumbs: [
                {
                  label: `${environment.name}`,
                  list: [
                    {
                      label: 'All environments',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add environment',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ]
                },
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: deleteDialog(),
                },
                {
                  color: getColor('gray30'),
                  icon: 'edit',
                  label: 'EDIT',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${environment.id}/edit/`),
                },
                {
                  label: 'LINK SERVERS',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${environment.id}/link-servers/`),
                },
              ],
              deleteDialog: {
                module: 'environments'
              }
            }
          },
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/edit/$',
            meta: {
              breadcrumbs: breadcrumbEnvironments,
              subcrumbs: [
                {
                  label: `${environment.name}`,
                  list: [
                    {
                      label: 'All environments',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add environment',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${environment.id}/`)
                },
                { label: 'Edit', list: [] }
              ],
              submenuButtons: []
            }
          },
          {
            regex: '/projects/[0-9]+/environments/[0-9]+/link-servers/$',
            meta: {
              breadcrumbs: breadcrumbEnvironments,
              subcrumbs: [
                {
                  label: `${environment.name}`,
                  list: [],
                  onClick: navigateTo(`${navigateBasePath}/${environment.id}/`)
                },
                { label: 'Link Servers', list: [] }
              ],
              submenuButtons: []
            }
          },
        ]
      }

      optionsEnvironments = [
        ...optionsEnvironments,
        {
          regex: '/projects/[0-9]+/environments/$',
          meta: {
            breadcrumbs: breadcrumbEnvironments,
            subcrumbs: [
              {
                label: 'All environments',
                list: [
                  {
                    label: 'All environments',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage')
                  },
                  {
                    label: 'Add environment',
                    onClick: navigateTo(`${navigateBasePath}/add/`)
                  }
                ]
              }
            ],
            submenuButtons: [
              {
                label: 'ADD ENVIRONMENT',
                backgroundColor: getColor('environment'),
                borderColor: getColor('environment'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`)
              }
            ]
          }
        },
        {
          regex: '/projects/[0-9]+/environments/add/$',
          meta: {
            breadcrumbs: breadcrumbEnvironments,
            subcrumbs: [
              {
                label: 'All environments',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`)
              },
              { label: 'Add', list: [] }
            ],
            submenuButtons: []
          }
        },
      ]
    }

    return optionsEnvironments
  }, [openedProject.data, openedEnvironment.data])

  const navigationOptionsServers: Route[] = useMemo((): Route[] => {
    let optionsServers: Route[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}/servers`

      const breadcrumbServers: CrumbProps[] = [
        {
          badge: { bgColor: getCardColorByProjectIndex(project.id || 0) },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/`),
          list: [],
        },
        {
          label: 'Servers',
          icon: {
            name: 'server',
            bgColor: getColor('server')
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions,
        },
      ]

      if (openedServer.data !== null) {
        const server: SdkModels.Server = openedServer.data
        optionsServers = [
          ...optionsServers,
          {
            regex: '/projects/[0-9]+/servers/[0-9]+/$',
            meta: {
              breadcrumbs: breadcrumbServers,
              subcrumbs: [
                {
                  label: `${server.hostname}`,
                  list: [
                    {
                      label: 'All servers',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add server',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                }
              ],
              submenuButtons: [
                {
                  label: 'Redefine connection',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${server.id}/redefine-connection/`)
                }
              ],
            }
          },
          {
            regex: '/projects/[0-9]+/servers/[0-9]+/setup/$',
            meta: {
              breadcrumbs: breadcrumbServers,
              subcrumbs: [
                {
                  label: `${server.hostname}`,
                  list: [],
                  onClick: navigateTo(`${navigateBasePath}/${server.id}/`)
                },
                { label: 'Connect', list: [] }
              ],
              submenuButtons: [],
            }
          },
          {
            regex: '/projects/[0-9]+/servers/[0-9]+/redefine-connection/$',
            meta: {
              breadcrumbs: breadcrumbServers,
              subcrumbs: [
                {
                  label: `${server.hostname}`,
                  list: [
                    {
                      label: 'All servers',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add server',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                },
                { label: 'Redefine connection', list: [] }
              ],
              submenuButtons: []
            }
          }
        ]
      }

      optionsServers = [
        ...optionsServers,
        {
          regex: '/projects/[0-9]+/servers/$',
          meta: {
            breadcrumbs: breadcrumbServers,
            subcrumbs: [
              {
                label: 'All servers',
                list: [
                  {
                    label: 'All servers',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage')
                  },
                  {
                    label: 'Add server',
                    onClick: navigateTo(`${navigateBasePath}/add/`)
                  }
                ]
              }
            ],
            submenuButtons: [
              {
                label: 'ADD SERVER',
                backgroundColor: getColor('server'),
                borderColor: getColor('server'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              }
            ]
          },
        },
        {
          regex: '/projects/[0-9]+/servers/add/$',
          meta: {
            breadcrumbs: breadcrumbServers,
            subcrumbs: [
              {
                label: 'All servers',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`)
              },
              { label: 'Add', list: [] }
            ],
            submenuButtons: []
          },
        }
      ]
    }
    return optionsServers
  }, [openedProject.data, openedServer.data])

  const navigationOptionsApplications: Route[] = useMemo((): Route[] => {
    let optionsApplications: Route[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}/applications`

      const breadcrumbApplications: CrumbProps[] = [
        {
          badge: { bgColor: getCardColorByProjectIndex(project.id || 0) },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/`),
          list: [],
        },
        {
          label: 'Applications',
          icon: {
            name: 'devices',
            bgColor: getColor('applications')
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions,
        },
      ]

      if (openedApplication.data !== null) {
        const application: SdkModels.Application = openedApplication.data
        const applicationActionOptions = [
          { label: 'Deploy', onClick: navigateTo(`${navigateBasePath}/${application.id}/deploy/`), active: window.location.pathname.includes('/deploy/'), activeColor: getColor('navigationActivePage') },
          { label: 'Deployments', onClick: navigateTo(`${navigateBasePath}/${application.id}/deployments/`), active: window.location.pathname.includes('deployments'), activeColor: getColor('navigationActivePage') },
          { label: 'SSL', onClick: navigateTo(`${navigateBasePath}/${application.id}/ssl/`), active: window.location.pathname.includes('ssl'), activeColor: getColor('navigationActivePage') },
          { label: 'Pipeline', onClick: navigateTo(`${navigateBasePath}/${application.id}/pipeline/`), active: window.location.pathname.includes('pipeline'), activeColor: getColor('navigationActivePage') },
          { label: 'Variables', onClick: navigateTo(`${navigateBasePath}/${application.id}/variables/`), active: window.location.pathname.includes('variables'), activeColor: getColor('navigationActivePage') },
        ]

        if (openedVariable.data !== null) {
          const variable: SdkModels.Variable = openedVariable.data

          optionsApplications = [
            ...optionsApplications,
            {
              regex: '/projects/[0-9]+/applications/[0-9]+/variables/[0-9]+/edit/$',
              meta: {
                breadcrumbs: breadcrumbApplications,
                subcrumbs: [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${navigateBasePath}/`),
                        active: (window.location.pathname === `${navigateBasePath}/applications/`),
                        activeColor: getColor('navigationActivePage')
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${navigateBasePath}/add/`)
                      }
                    ],
                    onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
                  },
                  {
                    label: `${variable.key}`,
                    list: applicationActionOptions,
                  },
                  { label: 'Edit', list: [] }
                ],
                submenuButtons: [
                  {
                    color: getColor('gray30'),
                    icon: 'delete',
                    label: 'REMOVE',
                    buttonType: ButtonType.OutlinedAuxiliary,
                    typeAction: SubMenuButtonType.Dialog,
                    onClick: openDeleteDialog(),
                  }
                ],
                deleteDialog: {
                  module: 'variables',
                  label: 'You are about to delete this Variable'
                }
              }
            },
          ]
        }

        if (openedDeployment.data !== null) {
          const deploy: SdkModels.Deployment = openedDeployment.data
          optionsApplications = [
            ...optionsApplications,
            {
              regex: '/projects/[0-9]+/applications/[0-9]+/deployments/[0-9]+/$',
              meta: {
                breadcrumbs: breadcrumbApplications,
                subcrumbs: [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${navigateBasePath}/`)
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${navigateBasePath}/add/`)
                      }
                    ],
                    onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
                  },
                  {
                    label: 'Deployments',
                    list: applicationActionOptions,
                    onClick: navigateTo(`${navigateBasePath}/${application.id}/deployments/`)
                  },
                  { label: `#${deploy.id}`, list: [] },
                ],
                submenuButtons: [
                  {
                    label: 'DEPLOY',
                    buttonType: ButtonType.OutlinedSecondary,
                    typeAction: SubMenuButtonType.Link,
                    onClick: navigateTo(`${navigateBasePath}/${application.id}/deploy/`),
                  }
                ]
              }
            },
          ]
        }

        optionsApplications = [
          ...optionsApplications,
          {
            regex: '/projects/[0-9]+/applications/[0-9]+/$',
            meta: {
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ]
                }
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'edit',
                  label: 'EDIT',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/edit/`),
                },
                {
                  color: getColor('gray30'),
                  label: 'SETTINGS',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dropdown,
                  list: [
                    { label: 'Pipeline', onClick: navigateTo(`${navigateBasePath}/${application.id}/pipeline/`) },
                    { label: 'Variables', onClick: navigateTo(`${navigateBasePath}/${application.id}/variables/`) },
                    { label: 'Remove', onClick: openDeleteDialog() },
                  ],
                },
                {
                  title: getApplicationSslState() === 'inaccessible'
                    ? 'You need to make a at least one successful deploy to apply the SSL certificate in your Application.'
                    : undefined,
                  icon: (isSslInactiveOrInaccessible)
                    ? 'lockOpen'
                    : 'lock',
                  color: (isSslInactiveOrInaccessible)
                    ? getColor('gray30')
                    : getColor('success50'),
                  label: 'SSL',
                  disabled: getApplicationSslState() === 'inaccessible',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  notAppear: openedApplication.data?.type !== 'web',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/ssl/`),
                },
                {
                  label: 'DEPLOYMENTS',
                  buttonType: ButtonType.OutlinedSecondary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/deployments/`),
                },
                {
                  typeAction: SubMenuButtonType.Link,
                  label: 'DEPLOY',
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/deploy/`)
                },
              ],
              deleteDialog: {
                module: 'applications'
              }
            }
          },
          {
            regex: '/projects/[0-9]+/applications/[0-9]+/edit/$',
            meta: {
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
                },
                { label: 'Edit', list: [] }
              ],
              submenuButtons: []
            }
          },
          {
            regex: '/projects/[0-9]+/applications/[0-9]+/pipeline/$',
            meta: {
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
                },
                {
                  label: 'Pipeline',
                  list: applicationActionOptions
                }
              ],
              submenuButtons: [
                {
                  label: 'DEPLOY',
                  typeAction: SubMenuButtonType.Link,
                  buttonType: ButtonType.OutlinedSecondary,
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/deploy/`)
                },
                {
                  label: 'ADD STEP',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/pipeline/add/`)
                }
              ]
            }
          },
          {
            regex: '/projects/[0-9]+/applications/[0-9]+/pipeline/add/$',
            meta: {
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
                },
                {
                  label: 'Pipeline',
                  list: applicationActionOptions,
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/pipeline/`)
                },
                { label: 'Add', list: [] }
              ],
              submenuButtons: []
            }
          },
          {
            regex: '/projects/[0-9]+/applications/[0-9]+/variables/$',
            meta: {
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
                },
                { label: 'Variables', list: applicationActionOptions }
              ],
              submenuButtons: [
                {
                  typeAction: SubMenuButtonType.Link,
                  label: 'DEPLOY',
                  buttonType: ButtonType.OutlinedSecondary,
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/deploy/`)
                },
                {
                  label: 'ADD VARIABLES',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/variables/add/`)
                }
              ]
            }
          },
          {
            regex: '/projects/[0-9]+/applications/[0-9]+/variables/add/$',
            meta: {
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
                },
                { label: 'Variables', list: applicationActionOptions },
                { label: 'Add', list: [] }
              ],
              submenuButtons: []
            }
          },
          {
            regex: '/projects/[0-9]+/applications/[0-9]+/deploy/$',
            meta: {
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
                },
                { label: 'Deploy', list: applicationActionOptions },
              ],
              submenuButtons: []
            }
          },
          {
            regex: '/projects/[0-9]+/applications/[0-9]+/deployments/$',
            meta: {
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
                },
                { label: 'Deployments', list: applicationActionOptions },
              ],
              submenuButtons: [
                {
                  typeAction: SubMenuButtonType.Link,
                  buttonType: ButtonType.OutlinedSecondary,
                  label: 'DEPLOY',
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/deploy/`)
                }
              ]
            }
          },
          {
            regex: '/projects/[0-9]+/applications/[0-9]+/ssl/$',
            meta: {
              breadcrumbs: breadcrumbApplications,
              subcrumbs: [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/`)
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
                  onClick: openDeleteDialog(),
                  title: application.ssl_certificates?.length === 0
                    ? 'There’s  no SSL certificate to remove'
                    : undefined
                },
                {
                  typeAction: SubMenuButtonType.Link,
                  label: 'DEPLOY',
                  buttonType: ButtonType.OutlinedSecondary,
                  onClick: navigateTo(`${navigateBasePath}/${application.id}/deploy/`)
                }
              ],
              deleteDialog: {
                module: 'ssl_certificates'
              }
            }
          },
        ]
      }

      optionsApplications = [
        ...optionsApplications,
        {
          regex: '/projects/[0-9]+/applications/$',
          meta: {
            breadcrumbs: breadcrumbApplications,
            subcrumbs: [
              {
                label: 'All applications',
                list: [
                  {
                    label: 'All applications',
                    onClick: navigateTo(`/projects/${project.id}/applications/`),
                    active: true,
                    activeColor: getColor('navigationActivePage')
                  },
                  {
                    label: 'Add application',
                    onClick: navigateTo(`/projects/${project.id}/applications/add/`)
                  }
                ]
              }
            ],
            submenuButtons: [
              {
                label: 'ADD APPLICATION',
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`/projects/${project.id}/applications/add/`),
              }
            ]
          },
        },
        {
          regex: '/projects/[0-9]+/applications/add/$',
          meta: {
            breadcrumbs: breadcrumbApplications,
            subcrumbs: [
              {
                label: 'All applications',
                list: [],
                onClick: navigateTo(`/projects/${project.id}/applications/`)
              },
              { label: 'Add', list: [] }
            ],
            submenuButtons: []
          },
        }
      ]
    }
    return optionsApplications
  }, [openedProject.data, openedApplication.data, openedVariable.data, openedDeployment.data])

  const navigationOptionsServices: Route[] = useMemo((): Route[] => {
    let optionsServices: Route[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}/services`

      const breadcrumbServices: CrumbProps[] = [
        {
          badge: { bgColor: getCardColorByProjectIndex(project.id || 0) },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/`),
          list: [],
        },
        {
          label: 'Services',
          icon: {
            name: 'fillGearFill',
            bgColor: getColor('service')
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions,
        },
      ]

      if (openedService.data !== null) {
        const service: SdkModels.Service = openedService.data
        optionsServices = [
          ...optionsServices,
          {
            regex: '/projects/[0-9]+/services/[0-9]+/$',
            meta: {
              breadcrumbs: breadcrumbServices,
              subcrumbs: [
                {
                  label: `${service.name_human_readable}`,
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ]
                }
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: openDeleteDialog(),
                  disabled: service.auto_generated,
                  title: service.auto_generated ? 'Auto-generated services cannot be removed.' : undefined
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
                        const serviceEnvironmentId = openedServiceEnvironmentId(service)
                        updateStatusServiceById(service.id, serviceEnvironmentId)
                      }
                    },
                    {
                      label: 'Reload',
                      onClick: () => {
                        const serviceEnvironmentId = openedServiceEnvironmentId(service)
                        reloadServiceById(service.id, serviceEnvironmentId)
                      }
                    },
                    {
                      label: 'Restart',
                      onClick: () => {
                        const serviceEnvironmentId = openedServiceEnvironmentId(service)
                        restartServiceById(service.id, serviceEnvironmentId)
                      }
                    },
                  ],
                },
              ],
              deleteDialog: {
                module: 'services'
              }
            }
          },
          {
            regex: '/projects/[0-9]+/services/[0-9]+/actions/[0-9]+/$',
            meta: {
              breadcrumbs: breadcrumbServices,
              subcrumbs: [
                {
                  label: `${service.name_human_readable}`,
                  onClick: navigateTo(`${navigateBasePath}/${service.id}/`),
                  list: [
                    {
                      label: 'All services',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add service',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ]
                },
                { label: 'Progress', list: [] }
              ],
              submenuButtons: [],
            }
          }
        ]
      }

      optionsServices = [
        ...optionsServices,
        {
          regex: '/projects/[0-9]+/services/$',
          meta: {
            breadcrumbs: breadcrumbServices,
            subcrumbs: [
              {
                label: 'All services',
                list: [
                  {
                    label: 'All services',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage')
                  },
                  {
                    label: 'Add service',
                    onClick: navigateTo(`${navigateBasePath}/add/`)
                  }
                ]
              }
            ],
            submenuButtons: [
              {
                label: 'ADD SERVICE',
                backgroundColor: getColor('service'),
                borderColor: getColor('service'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              }
            ]
          },
        },
        {
          regex: '/projects/[0-9]+/services/add/$',
          meta: {
            breadcrumbs: breadcrumbServices,
            subcrumbs: [
              {
                label: 'All services',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`)
              },
              { label: 'Add', list: [] }
            ],
            submenuButtons: []
          },
        }
      ]
    }
    return optionsServices
  }, [openedProject.data, openedService.data])

  const navigationOptionsSshKeys: Route[] = useMemo((): Route[] => {
    let optionsSshKeys: Route[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}/ssh-keys`

      const breadcrumbSshKey: CrumbProps[] = [
        {
          badge: { bgColor: getCardColorByProjectIndex(project.id || 0) },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/`),
          list: [],
        },
        {
          label: 'SSH Keys',
          icon: {
            name: 'key',
            bgColor: getColor('sshKey')
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions,
        },
      ]

      if (openedSSHKey.data !== null) {
        const sshKey: SdkModels.SshKey = openedSSHKey.data
        optionsSshKeys = [
          ...optionsSshKeys,
          {
            regex: '/projects/[0-9]+/ssh-keys/[0-9]+/$',
            meta: {
              breadcrumbs: breadcrumbSshKey,
              subcrumbs: [
                {
                  label: `${sshKey.name}`,
                  list: [
                    {
                      label: 'All SSH keys',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add SSH key',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ]
                }
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: openDeleteDialog(),
                },
                {
                  label: 'SERVERS',
                  typeAction: SubMenuButtonType.Link,
                  onClick: () => navigate(`${navigateBasePath}/sync/`),
                },
              ],
              deleteDialog: {
                module: 'sshkeys'
              }
            }
          }
        ]
      }

      optionsSshKeys = [
        ...optionsSshKeys,
        {
          regex: '/projects/[0-9]+/ssh-keys/$',
          meta: {
            breadcrumbs: breadcrumbSshKey,
            subcrumbs: [
              {
                label: 'All SSH Keys',
                list: [
                  {
                    label: 'All SSH Keys',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage')
                  },
                  {
                    label: 'Add SSH Key',
                    onClick: navigateTo(`${navigateBasePath}/add/`)
                  }
                ]
              }
            ],
            submenuButtons: [
              {
                label: 'ADD SSH Key',
                backgroundColor: getColor('sshKey'),
                borderColor: getColor('sshKey'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              }
            ]
          },
        },
        {
          regex: '/projects/[0-9]+/ssh-keys/add/$',
          meta: {
            breadcrumbs: breadcrumbSshKey,
            subcrumbs: [
              {
                label: 'All SSH Keys',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`)
              },
              { label: 'Add', list: [] }
            ],
            submenuButtons: []
          },
        }
      ]
    }
    return optionsSshKeys
  }, [openedProject.data, openedSSHKey.data])

  const navigationOptionsCronJobs: Route[] = useMemo((): Route[] => {
    let optionsCronJobs: Route[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}/cronjobs`

      const breadcrumbCronJob: CrumbProps[] = [
        {
          badge: { bgColor: getCardColorByProjectIndex(project.id || 0) },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/`),
          list: [],
        },
        {
          label: 'Cron jobs',
          icon: {
            name: 'alarmOn',
            bgColor: getColor('cronJob')
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions,
        },
      ]

      if (openedCronJob.data !== null) {
        const cronjob: SdkModels.CronJob = openedCronJob.data
        optionsCronJobs = [
          ...optionsCronJobs,
          {
            regex: '/projects/[0-9]+/cronjobs/[0-9]+/$',
            meta: {
              breadcrumbs: breadcrumbCronJob,
              subcrumbs: [
                {
                  label: `${cronjob.name}`,
                  list: [
                    {
                      label: 'All cronjobs',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add cronjob',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ]
                }
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'edit',
                  label: 'EDIT',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/${cronjob.id}/edit/`),
                  disabled: Boolean(cronjob.application),
                  title: cronjob.application
                    ? 'Cron jobs required by an application cannot be edited.'
                    : undefined
                },
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: openDeleteDialog(),
                  disabled: openedCronJob.data?.auto_generated,
                  title: openedCronJob.data?.auto_generated
                    ? 'Autogenerated daemons required by an application are only removed from the removal of the application itself'
                    : undefined,
                }
              ],
              deleteDialog: {
                module: 'cronjobs'
              }
            }
          },
          {
            regex: '/projects/[0-9]+/cronjobs/[0-9]+/edit/$',
            meta: {
              breadcrumbs: breadcrumbCronJob,
              subcrumbs: [
                {
                  label: `${cronjob.name}`,
                  list: [
                    {
                      label: 'All cron jobs',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add cron job',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${cronjob.id}/`)
                },
                { label: 'Edit', list: [] }
              ],
              submenuButtons: []
            }
          }
        ]
      }

      optionsCronJobs = [
        ...optionsCronJobs,
        {
          regex: '/projects/[0-9]+/cronjobs/$',
          meta: {
            breadcrumbs: breadcrumbCronJob,
            subcrumbs: [
              {
                label: 'All cron jobs',
                list: [
                  {
                    label: 'All cron jobs',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage')
                  },
                  {
                    label: 'Add cron job',
                    onClick: navigateTo(`${navigateBasePath}/add/`)
                  }
                ]
              }
            ],
            submenuButtons: [
              {
                label: 'ADD CRON JOB',
                backgroundColor: getColor('cronJob'),
                borderColor: getColor('cronJob'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              }
            ]
          },
        },
        {
          regex: '/projects/[0-9]+/cronjobs/add/$',
          meta: {
            breadcrumbs: breadcrumbCronJob,
            subcrumbs: [
              {
                label: 'All cron jobs',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`)
              },
              { label: 'Add', list: [] }
            ],
            submenuButtons: []
          },
        }
      ]
    }
    return optionsCronJobs
  }, [openedProject.data, openedCronJob.data])

  const navigationOptionsDaemons: Route[] = useMemo((): Route[] => {
    let optionsDaemons: Route[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}/daemons`

      const breadcrumbDaemons: CrumbProps[] = [
        {
          badge: { bgColor: getCardColorByProjectIndex(project.id || 0) },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/`),
          list: [],
        },
        {
          label: 'Daemons',
          icon: {
            name: 'eye2Line',
            bgColor: getColor('daemon')
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions,
        },
      ]

      if (openedDaemons.data !== null) {
        const daemon: SdkModels.Daemon = openedDaemons.data
        optionsDaemons = [
          ...optionsDaemons,
          {
            regex: '/projects/[0-9]+/daemons/[0-9]+/$',
            meta: {
              breadcrumbs: breadcrumbDaemons,
              subcrumbs: [
                {
                  label: `${daemon.name}`,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ]
                }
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
                    : undefined
                },
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: openDeleteDialog(),
                  disabled: openedDaemons.data?.auto_generated,
                  title: openedDaemons.data?.auto_generated
                    ? 'Autogenerated daemons required by an application are only removed from the removal of the application itself'
                    : undefined
                }
              ],
              deleteDialog: {
                module: 'daemons'
              }
            }
          },
          {
            regex: '/projects/[0-9]+/daemons/[0-9]+/edit/$',
            meta: {
              breadcrumbs: breadcrumbDaemons,
              subcrumbs: [
                {
                  label: `${daemon.name}`,
                  list: [
                    {
                      label: 'All daemons',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add daemon',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ],
                  onClick: navigateTo(`${navigateBasePath}/${daemon.id}/`)
                },
                { label: 'Edit', list: [] }
              ],
              submenuButtons: []
            }
          }
        ]
      }

      optionsDaemons = [
        ...optionsDaemons,
        {
          regex: '/projects/[0-9]+/daemons/$',
          meta: {
            breadcrumbs: breadcrumbDaemons,
            subcrumbs: [
              {
                label: 'All daemons',
                list: [
                  {
                    label: 'All daemons',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage')
                  },
                  {
                    label: 'Add daemon',
                    onClick: navigateTo(`${navigateBasePath}/add/`)
                  }
                ]
              }
            ],
            submenuButtons: [
              {
                label: 'ADD DAEMON',
                backgroundColor: getColor('daemon'),
                borderColor: getColor('daemon'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              }
            ]
          },
        },
        {
          regex: '/projects/[0-9]+/daemons/add/$',
          meta: {
            breadcrumbs: breadcrumbDaemons,
            subcrumbs: [
              {
                label: 'All daemons',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`)
              },
              { label: 'Add', list: [] }
            ],
            submenuButtons: []
          },
        }
      ]
    }
    return optionsDaemons
  }, [openedProject.data, openedDaemons.data])

  const navigationOptionsNetworkRules: Route[] = useMemo((): Route[] => {
    let optionsNetworkRules: Route[] = []

    if (openedProject.data !== null) {
      const project: SdkModels.Project = openedProject.data
      const navigateBasePath = `/projects/${project.id}/network`

      const breadcrumbNetworks: CrumbProps[] = [
        {
          badge: { bgColor: getCardColorByProjectIndex(project.id || 0) },
          label: `${project.name}`,
          onClick: navigateTo(`/projects/${project.id}/`),
          list: [],
        },
        {
          label: 'Network rules',
          icon: {
            name: 'security',
            bgColor: getColor('network')
          },
          onClick: navigateTo(`${navigateBasePath}/`),
          list: navigationModuleOptions,
        },
      ]

      if (openedNetworkRule.data !== null) {
        const networkRule: SdkModels.NetworkRule = openedNetworkRule.data
        optionsNetworkRules = [
          ...optionsNetworkRules,
          {
            regex: '/projects/[0-9]+/network/[0-9]+/$',
            meta: {
              breadcrumbs: breadcrumbNetworks,
              subcrumbs: [
                {
                  label: `${networkRule.name}`,
                  list: [
                    {
                      label: 'All network rules',
                      onClick: navigateTo(`${navigateBasePath}/`)
                    },
                    {
                      label: 'Add network rule',
                      onClick: navigateTo(`${navigateBasePath}/add/`)
                    }
                  ]
                }
              ],
              submenuButtons: [
                {
                  color: getColor('gray30'),
                  icon: 'delete',
                  label: 'REMOVE',
                  buttonType: ButtonType.OutlinedAuxiliary,
                  typeAction: SubMenuButtonType.Dialog,
                  onClick: openDeleteDialog(),
                },
                {
                  label: 'SERVERS',
                  typeAction: SubMenuButtonType.Link,
                  onClick: navigateTo(`${navigateBasePath}/sync/`),
                }
              ],
              deleteDialog: {
                module: 'network'
              }
            }
          }
        ]
      }

      optionsNetworkRules = [
        ...optionsNetworkRules,
        {
          regex: '/projects/[0-9]+/network/$',
          meta: {
            breadcrumbs: breadcrumbNetworks,
            subcrumbs: [
              {
                label: 'All network rules',
                list: [
                  {
                    label: 'All network rules',
                    onClick: navigateTo(`${navigateBasePath}/`),
                    active: true,
                    activeColor: getColor('navigationActivePage')
                  },
                  {
                    label: 'Add network rule',
                    onClick: navigateTo(`${navigateBasePath}/add/`)
                  }
                ]
              }
            ],
            submenuButtons: [
              {
                label: 'ADD NETWORK RULE',
                backgroundColor: getColor('network'),
                borderColor: getColor('network'),
                typeAction: SubMenuButtonType.Link,
                onClick: navigateTo(`${navigateBasePath}/add/`),
              }
            ]
          },
        },
        {
          regex: '/projects/[0-9]+/network/add/$',
          meta: {
            breadcrumbs: breadcrumbNetworks,
            subcrumbs: [
              {
                label: 'All network rules',
                list: [],
                onClick: navigateTo(`${navigateBasePath}/`)
              },
              { label: 'Add', list: [] }
            ],
            submenuButtons: []
          },
        }
      ]
    }
    return optionsNetworkRules
  }, [openedProject.data, openedNetworkRule.data])

  const handleMountNavigation = (): void => {
    setNavigationOptions([
      ...navigationOptionsSourceProviders,
      ...navigationOptionsProjects,
      ...navigationOptionsEnvironments,
      ...navigationOptionsServers,
      ...navigationOptionsApplications,
      ...navigationOptionsServices,
      ...navigationOptionsSshKeys,
      ...navigationOptionsCronJobs,
      ...navigationOptionsDaemons,
      ...navigationOptionsNetworkRules,
    ])
  }

  useEffect(() => {
    handleMountNavigation()
  }, [
    location,
    openedProject.loading,
    openedProvider.loading,
    providers.links,
    openedEnvironment.loading,
    openedServer.loading,
    openedApplication.loading,
    openedService.loading,
    openedSSHKey.loading,
    openedCronJob.loading,
    openedDaemons.loading,
    openedNetworkRule.loading,
    openedVariable.loading,
    openedDeployment.loading,
  ])

  return navigationOptions
}

export const defaultNavigation: Route = {
  regex: '/projects/$',
  meta: {
    breadcrumbs: [{ label: 'Projects', list: [], onClick: () => { } }],
    subcrumbs: [],
    submenuButtons: []
  }
}

export default useNavigationOptions
