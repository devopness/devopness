import { useState, useMemo } from 'react'
import { navigate } from '@reach/router'
import { SdkModels } from '@devopness/sdk-js'

import { getColor } from '../app/helpers/theme'

import { useRoutes } from '../app/redux/routes'
import { useUI } from '../app/redux/ui'
import { useSourceProviders } from '../redux/source-providers'
import { useApplications } from '../app/redux/applications'
import { useServices } from '../redux/services'
import { useDaemons } from '../app/redux/daemons'
import { useCronJobs } from '../app/redux/cron-jobs'
import { useVariables } from '../redux/variables'

import { DropdownOption } from '../components/Dropdown'
import { ButtonType } from '../components/Button'

export enum SubMenuButtonType {
  Link = "link",
  Dialog = "dialog",
  Dropdown = "dropdown",
}

export interface SubMenuButtonProps {
  /**
   * Supported button types
   * */
  type: SubMenuButtonType;
  list?: DropdownOption[];
  label: string;
  icon?: string;
  onClick?: Function;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  buttonType?: ButtonType;
  notAppear?: boolean;
  disabled?: boolean;
  title?: string;
}

export interface MenuProps {
  titles: string[];
  buttons?: SubMenuButtonProps[];
  module?: string;
  label?: string;
}

export interface SubMenuProps {
  regex: string;
  menu: MenuProps;
}

export const useSubmenu = () => {
  const [subMenu, setSubMenu] = useState<MenuProps>()

  const { routes } = useRoutes()
  const { providers } = useSourceProviders()
  const { openedApplication } = useApplications()
  const {
    openedService,
    updateStatusServiceById,
    reloadServiceById,
    restartServiceById,
  } = useServices()
  const { openedDaemons } = useDaemons()
  const { openedCronJob } = useCronJobs()
  const { openedVariable } = useVariables()

  const location = window.location.href

  const openedServiceEnvironmentId = (): SdkModels.ServiceReload => {
    const { data } = openedService
    const environment_id = data?.environments
      ? data.environments[0].id
      : Number(undefined)

    return {
      environment_id
    }
  }

  const handleLinkProvider = (providerName: SdkModels.SocialAccountProvider): void => {
    if (providers.links) {
      const selectedLinkProvider = providers.links[providerName]

      selectedLinkProvider && window.location.replace(selectedLinkProvider)
    }
  }

  const getCurrentSubmenu = (): MenuProps => {
    let currentMenu = privateRoutes[0].menu

    privateRoutes.map(route => {
      if (location.match(route.regex)) {
        currentMenu = route.menu
      }
    })

    return currentMenu
  }

  const { setDeleteDialog } = useUI()

  const getApplicationSslState = (): string => {
    const wasDeployed = openedApplication.data?.last_deployments.live
    const hasSslCetificates = openedApplication.data?.ssl_certificates?.length > 0

    if (wasDeployed) {
      return hasSslCetificates ? 'active' : 'inactive'
    }

    return 'inaccessible'
  }

  const isSslInactiveOrInaccessible = ['inaccessible', 'inactive'].includes(getApplicationSslState())

  const privateRoutes: SubMenuProps[] = [
    {
      regex: '/$',
      menu: {
        titles: [`Devopness`],
        buttons: [],
      },
    },
    {
      regex: '/profile/source-providers/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            label: 'ADD SOURCE PROVIDER',
            backgroundColor: getColor('provider'),
            borderColor: getColor('provider'),
            type: SubMenuButtonType.Dropdown,
            list: [
              {
                label: 'Bitbucket',
                icon: 'bitbucket',
                onClick: () => {
                  handleLinkProvider(SdkModels.SocialAccountProvider.Bitbucket)
                }
              },
              {
                label: 'GitLab',
                icon: 'gitlab',
                onClick: () => {
                  handleLinkProvider(SdkModels.SocialAccountProvider.Gitlab)
                }
              },
              {
                label: 'GitHub',
                icon: 'github',
                onClick: () => {
                  handleLinkProvider(SdkModels.SocialAccountProvider.Github)
                }
              }
            ]
          }
        ]
      },
    },
    {
      regex: '/profile/source-providers/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'REMOVE',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dialog,
            onClick: () => setDeleteDialog(true),
          }
        ],
        module: 'provider',
        label: 'You are about to delete this provider'
      },
    },
    {
      regex: '/projects/$',
      menu: {
        titles: ['All Projects'],
        buttons: []
      },
    },
    {
      regex: '/projects/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      },
    },
    {
      regex: '/projects/[0-9]+/$',
      menu: {
        titles: ['Summary'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'edit',
            label: 'EDIT',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}edit/`),
          }
        ]
      },
    },
    {
      regex: '/projects/[0-9]+/edit/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      },
    },
    {
      regex: '/projects/[0-9]+/environments/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            label: 'ADD ENVIRONMENT',
            backgroundColor: getColor('environment'),
            borderColor: getColor('environment'),
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}add/`),
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/edit/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/environments/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'REMOVE',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dialog,
            onClick: () => setDeleteDialog(true),
          },
          {
            color: getColor('gray50'),
            icon: 'edit',
            label: 'EDIT',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}edit/`),
          },
          {
            label: 'LINK SERVERS',
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}link-servers/`),
          },
        ],
        module: 'environments',
        label: 'You are about to delete this environment'
      }
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/link-servers/$',
      menu: {
        titles: ['View all'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/servers/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            label: 'Add Server',
            backgroundColor: getColor('server'),
            borderColor: getColor('server'),
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}add/`),
          }
        ]
      },
    },
    {
      regex: '/projects/[0-9]+/servers/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      },
    },
    {
      regex: '/projects/[0-9]+/servers/[0-9]+/setup/$',
      menu: {
        titles: ['Connect'],
        buttons: [],
      }
    },
    {
      regex: '/projects/[0-9]+/servers/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [],
        module: 'servers',
        label: 'You are about to delete this server'
      }
    },
    {
      regex: '/projects/[0-9]+/cronjobs/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            label: 'ADD CRON JOB',
            backgroundColor: getColor('cronJob'),
            borderColor: getColor('cronJob'),
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}add/`),
          }
        ]
      },
    },
    {
      regex: '/projects/[0-9]+/cronjobs/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      },
    },
    {
      regex: '/projects/[0-9]+/cronjobs/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'REMOVE',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dialog,
            onClick: () => setDeleteDialog(true),
            disabled: openedCronJob.data?.auto_generated,
            title: openedCronJob.data?.auto_generated
              ? 'Autogenerated daemons required by an application are only removed from the removal of the application itself'
              : undefined,
          },
          {
            label: 'SERVERS',
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}sync/`),
          }
        ],
        module: 'cronjobs'
      }
    },
    {
      regex: '/projects/[0-9]+/daemons/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            label: 'ADD DAEMON',
            backgroundColor: getColor('daemon'),
            borderColor: getColor('daemon'),
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}add/`),
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/daemons/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/daemons/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'REMOVE',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dialog,
            onClick: () => setDeleteDialog(true),
            disabled: openedDaemons.data?.auto_generated,
            title: openedDaemons.data?.auto_generated
              ? 'Autogenerated daemons required by an application are only removed from the removal of the application itself'
              : undefined
          },
          {
            label: 'SERVERS',
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}sync/`),
          },
        ],
        module: 'daemons',
        label: 'You are about to delete this daemon'
      }
    },
    {
      regex: '/projects/[0-9]+/network/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            label: 'ADD NETWORK RULE',
            backgroundColor: getColor('network'),
            borderColor: getColor('network'),
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}add/`),
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/network/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/network/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'REMOVE',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dialog,
            onClick: () => setDeleteDialog(true),
          },
          {
            label: 'SERVERS',
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}sync/`),
          },
        ],
        module: 'network',
        label: 'You are about to delete this network'
      }
    },
    {
      regex: '/projects/[0-9]+/ssh-keys/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            label: 'ADD SSH Key',
            backgroundColor: getColor('sshKey'),
            borderColor: getColor('sshKey'),
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}add/`),
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/ssh-keys/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/ssh-keys/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'REMOVE',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dialog,
            onClick: () => setDeleteDialog(true),
          },
          {
            label: 'SERVERS',
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}sync/`),
          },
        ],
        module: 'sshkeys',
        label: 'You are about to delete this sshkey'
      }
    },
    {
      regex: '/projects/[0-9]+/applications/$',
      menu: {
        titles: ['View all'],
        buttons: [{
          label: 'ADD APPLICATION',
          type: SubMenuButtonType.Link,
          onClick: () => navigate(`${location}add/`)
        }]
      }
    },
    {
      regex: '/projects/[0-9]+/applications/add',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/edit/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'edit',
            label: 'EDIT',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}edit/`),
          },
          {
            color: getColor('gray50'),
            label: 'SETTINGS',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dropdown,
            list: [
              { label: 'Pipeline', onClick: () => navigate(`${location}pipeline/`) },
              { label: 'Variables', onClick: () => navigate(`${location}variables/`) },
              { label: 'Remove', onClick: () => setDeleteDialog(true) },
            ],
          },
          {
            title: getApplicationSslState() == 'inaccessible'
              ? 'You need to make a at least one successful deploy to apply the SSL certificate in your Application.'
              : undefined,
            icon: (isSslInactiveOrInaccessible)
              ? 'lockOpen'
              : 'lock',
            color: (isSslInactiveOrInaccessible)
              ? getColor('gray50')
              : getColor('success50'),
            label: 'SSL',
            disabled: getApplicationSslState() == 'inaccessible',
            buttonType: ButtonType.OutlinedAuxiliary,
            notAppear: openedApplication.data?.type !== 'web',
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}ssl/`),
          },
          {
            label: 'DEPLOYMENTS',
            buttonType: ButtonType.OutlinedSecondary,
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}deployments/`),
          },
          {
            type: SubMenuButtonType.Link,
            label: 'DEPLOY',
            onClick: () => navigate(`/projects/${openedApplication.data?.project_id}/applications/${openedApplication.data?.id}/deploy/`)
          },
        ],
        module: 'applications',
        label: 'You are about to delete this application'
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/deployments/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            type: SubMenuButtonType.Link,
            buttonType: ButtonType.OutlinedSecondary,
            label: 'DEPLOY',
            onClick: () => navigate(`/projects/${openedApplication.data?.project_id}/applications/${openedApplication.data?.id}/deploy/`)
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/deploy/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/deploy-settings/$',
      menu: {
        titles: ['Deployment Settings'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/pipeline/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            type: SubMenuButtonType.Link,
            label: 'DEPLOY',
            buttonType: ButtonType.OutlinedSecondary,
            onClick: () => navigate(`/projects/${openedApplication.data?.project_id}/applications/${openedApplication.data?.id}/deploy/`)
          },
          {
            type: SubMenuButtonType.Link,
            label: 'ADD STEP',
            onClick: () => navigate('add/')
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/pipeline/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/variables/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            type: SubMenuButtonType.Link,
            label: 'DEPLOY',
            buttonType: ButtonType.OutlinedSecondary,
            onClick: () => navigate(`/projects/${openedApplication.data?.project_id}/applications/${openedApplication.data?.id}/deploy/`)
          },
          {
            label: 'ADD VARIABLES',
            type: SubMenuButtonType.Link,
            onClick: () => navigate(`${location}add/`)
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/variables/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/variables/[0-9]+/edit/$',
      menu: {
        titles: ['Setup'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'REMOVE',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dialog,
            onClick: () => setDeleteDialog(true),
          },
        ],
        module: 'variables',
        label: 'You are about to delete this Variable'
      },
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/ssl/$',
      menu: {
        titles: ['Setup'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'Remove',
            disabled: openedApplication.data?.ssl_certificates?.length === 0,
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dialog,
            onClick: () => setDeleteDialog(true),
            title: openedApplication.data?.ssl_certificates?.length === 0
              ? 'There’s  no SSL certificate to remove'
              : undefined
          },
          {
            type: SubMenuButtonType.Link,
            label: 'DEPLOY',
            buttonType: ButtonType.OutlinedSecondary,
            onClick: () => navigate(`/projects/${openedApplication.data?.project_id}/applications/${openedApplication.data?.id}/deploy/`)
          }
        ],
        module: 'ssl_certificates',
        label: 'You are about to delete this SSL certificate'
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/edit/$',
      menu: {
        titles: ['Application Settings'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/deployments/[0-9]+/$',
      menu: {
        titles: ['Deployment details'],
        buttons: [
          {
            type: SubMenuButtonType.Link,
            label: 'DEPLOY',
            buttonType: ButtonType.OutlinedSecondary,
            onClick: () => navigate(`/projects/${openedApplication.data?.project_id}/applications/${openedApplication.data?.id}/deploy/`)
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/services/$',
      menu: {
        titles: ['View all'],
        buttons: [{
          label: 'ADD SERVICE',
          backgroundColor: getColor('service'),
          borderColor: getColor('service'),
          type: SubMenuButtonType.Link,
          onClick: () => navigate(`${location}add/`)
        }]
      }
    },
    {
      regex: '/projects/[0-9]+/services/add/$',
      menu: {
        titles: ['Setup'],
        buttons: []
      },
    },
    {
      regex: '/projects/[0-9]+/services/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'REMOVE',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dialog,
            onClick: () => setDeleteDialog(true),
            disabled: openedService.data?.auto_generated,
            title: openedService.data?.auto_generated ? 'Auto-generated services cannot be removed.' : undefined
          },
          {
            color: getColor('gray50'),
            label: 'ACTIONS',
            buttonType: ButtonType.OutlinedAuxiliary,
            type: SubMenuButtonType.Dropdown,
            list: [
              {
                label: 'Status',
                onClick: () => openedService.data && updateStatusServiceById(openedService.data.id, openedServiceEnvironmentId())
              },
              {
                label: 'Reload',
                onClick: () => openedService.data && reloadServiceById(openedService.data.id, openedServiceEnvironmentId())
              },
              {
                label: 'Restart',
                onClick: () => openedService.data && restartServiceById(openedService.data.id, openedServiceEnvironmentId())
              },
            ],
          },
        ],
        module: 'services'
      }
    }
  ]

  useMemo(() => {
    setSubMenu(getCurrentSubmenu())
    window.scrollTo({ top: 0 })
  }, [
    routes.path,
    providers.links,
    openedApplication.data,
    openedService.data,
    openedDaemons.data,
    openedCronJob.data,
    openedVariable.data
  ])

  return ({ menu: subMenu })
}
