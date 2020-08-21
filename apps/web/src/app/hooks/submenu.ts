import { useState, useMemo } from 'react'
import { navigate } from '@reach/router'

import { useRoutes } from '../../app/redux/routes'
import { useUI } from '../../app/redux/ui'
import { getColor } from '../../app/helpers/theme'

import { useProviders } from '../../app/redux/providers'
import { useApplications } from '../../app/redux/applications'

interface ButtonProps {
  label?: string;
  icon?: string;
  onClick?: Function;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  buttonType?: string;
  notAppear?: boolean;
}

interface ButtonsProps extends ButtonProps {
  type: string;
  list?: ButtonProps[];
}

interface MenuProps {
  titles?: string[];
  buttons?: ButtonsProps[];
  module?: string;
  label?: string;
}

interface SubMenuProps {
  regex: string;
  menu: MenuProps;
}

export const useSubmenu = () => {
  const [subMenu, setSubMenu] = useState<MenuProps>()

  const { routes } = useRoutes()
  const { providers } = useProviders()
  const { openedApplication } = useApplications()

  const location = window.location.href

  const handleLinkProvider = (providerName: string): void => {
    const selectedLinkProvider = providers.links[providerName]

    selectedLinkProvider && window.location.replace(selectedLinkProvider)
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

  const { setAppDeployDialog, setDeleteDialog } = useUI()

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
            type: 'dropdown',
            list: [
              { label: 'Bitbucket', icon: 'bitbucket', onClick: () => handleLinkProvider('bitbucket') },
              { label: 'GitLab', icon: 'gitlab', onClick: () => handleLinkProvider('gitlab') },
              { label: 'GitHub', icon: 'github', onClick: () => handleLinkProvider('github') }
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
            buttonType: 'outlinedAuxiliary',
            type: 'dialog',
            onClick: () => setDeleteDialog(true),
          }
        ],
        module: 'provider',
        label: 'You are about to delete this provider'
      },
    },
    {
      regex: '/onboarding/$',
      menu: {
        titles: ['Welcome'],
        buttons: []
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
      regex: '/projects/new/$',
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
            buttonType: 'outlinedAuxiliary',
            type: 'link',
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
            type: 'link',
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
            buttonType: 'outlinedAuxiliary',
            type: 'dialog',
            onClick: () => setDeleteDialog(true),
          },
          {
            color: getColor('gray50'),
            icon: 'edit',
            label: 'EDIT',
            buttonType: 'outlinedAuxiliary',
            type: 'link',
            onClick: () => navigate(`${location}edit/`),
          },
          {
            label: 'LINK SERVERS',
            type: 'link',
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
            type: 'link',
            onClick: () => navigate(`${location}add/`),
          }
        ]
      },
    },
    {
      regex: '/projects/[0-9]+/servers/add/$',
      menu: {
        titles: ['Server Setup'],
        buttons: []
      },
    },
    {
      regex: '/projects/[0-9]+/servers/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            icon: 'delete',
            label: 'REMOVE',
            buttonType: 'outlinedAuxiliary',
            type: 'dialog',
            onClick: () => setDeleteDialog(true),
          }
        ],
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
            type: 'link',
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
            buttonType: 'outlinedAuxiliary',
            type: 'dialog',
            onClick: () => setDeleteDialog(true),
          },
          {
            label: 'SERVERS',
            type: 'link',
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
            type: 'link',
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
            buttonType: 'outlinedAuxiliary',
            type: 'dialog',
            onClick: () => setDeleteDialog(true),
          },
          {
            label: 'SERVERS',
            type: 'link',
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
            type: 'link',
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
            buttonType: 'outlinedAuxiliary',
            type: 'dialog',
            onClick: () => setDeleteDialog(true),
          },
          {
            label: 'SERVERS',
            type: 'link',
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
            type: 'link',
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
            buttonType: 'outlinedAuxiliary',
            type: 'dialog',
            onClick: () => setDeleteDialog(true),
          },
          {
            label: 'SERVERS',
            type: 'link',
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
          type: 'link',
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
      regex: '/projects/[0-9]+/applications/[0-9]+/$',
      menu: {
        titles: ['View details'],
        buttons: [
          {
            color: getColor('gray50'),
            label: 'SETTINGS',
            buttonType: 'outlinedAuxiliary',
            type: 'dropdown',
            list: [
              { label: 'Pipeline', onClick: () => navigate(`${location}pipeline/`) },
              { label: 'Variables', onClick: () => navigate(`${location}variables/`) },
              { label: 'Remove', onClick: () => setDeleteDialog(true) },
            ],
          },
          {
            icon: 'lock',
            label: 'SSL',
            buttonType: 'outlinedAuxiliary',
            notAppear: openedApplication?.type !== 'web',
            type: 'link',
            onClick: () => navigate(`${location}ssl/`),
          },
          {
            label: 'DEPLOYMENTS',
            buttonType: 'outlinedSecondary',
            type: 'link',
            onClick: () => navigate(`${location}deployments/`),
          },
          {
            label: 'DEPLOY',
            type: 'dialog',
            onClick: () => setAppDeployDialog(true)
          },
        ],
        module: 'applications',
        label: 'You are about to delete this application'
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/deployments/$',
      menu: {
        titles: ['View All'],
        buttons: [
          {
            buttonType: 'borderless',
            label: 'Edit App',
            color: getColor('black'),
            icon: 'config',
            type: 'dropdown',
            list: [
              { label: 'General Settings', onClick: () => navigate(`${location}edit/`) },
              { label: 'Deploy Settings', onClick: () => navigate(`${location}deploy-ettings/`) }
            ]
          },
          {
            label: 'Deploy',
            type: 'dialog',
            onClick: () => setAppDeployDialog(true),
          }
        ]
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
        buttons: [{
          type: 'button',
          label: 'ADD STEP',
          onClick: () => navigate('add/')
        }]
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
        buttons: [{
          label: 'ADD VARIABLES',
          type: 'link',
          onClick: () => navigate(`${location}add/`)
        }]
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
      regex: '/projects/[0-9]+/applications/[0-9]+/ssl/$',
      menu: {
        titles: ['Setup'],
        buttons: []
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
        titles: ['Deployment Details'],
        buttons: []
      }
    },
  ]

  useMemo(() => {
    setSubMenu(getCurrentSubmenu())
    window.scrollTo({ top: 0 })
  }, [
    routes.path,
    providers.links,
    openedApplication
  ])

  return ({ menu: subMenu })
}
