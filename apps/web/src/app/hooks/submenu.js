import { useState, useMemo } from 'react'
import { navigate } from '@reach/router'

import { useRoutes } from 'app/redux/routes'
import { useUI } from 'app/redux/ui'
import { getColor } from 'app/helpers/theme'

import { useProviders } from 'app/redux/providers'
import { useApplications } from 'app/redux/applications'

export const useSubmenu = () => {
  const [subMenu, setSubMenu] = useState({})

  const { routes } = useRoutes()
  const { providers } = useProviders()
  const { openedApplication } = useApplications()

  const handleLinkProvider = providerName => {
    const selectedLinkProvider = providers.links[providerName]

    selectedLinkProvider && window.location.replace(selectedLinkProvider)
  }

  const {
    setAppDeployDialog,
    setDeleteDialog
  } = useUI()

  const privateRoutes = [
    {
      regex: '/$',
      menu: {
        titles: [`Devopness`],
        buttons: []
      },
    },
    {
      regex: '/profile/source-providers/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            label: 'ADD SOURCE PROVIDER',
            onClick: () => navigate(''),
            backgroundColor: getColor('provider'),
            borderColor: getColor('provider'),
            type: 'dropdown',
            list: [
              {
                label: 'Bitbucket',
                icon: 'bitbucket',
                onClick: () => handleLinkProvider('bitbucket')
              },
              {
                label: 'GitLab',
                icon: 'gitlab',
                onClick: () => handleLinkProvider('gitlab')
              },
              {
                label: 'GitHub',
                icon: 'github',
                onClick: () => handleLinkProvider('github')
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
            type: 'button',
            onClick: () => navigate('edit/'),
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
            type: 'button',
            onClick: () => navigate('add/'),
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
            type: 'button',
            onClick: () => navigate('edit/'),
          },
          {
            label: 'LINK SERVERS',
            type: 'button',
            onClick: () => navigate('link-servers/'),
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
            type: 'button',
            onClick: () => navigate('add/'),
          }
        ]
      },
    },
    {
      regex: '/projects/[0-9]+/servers/add/$',
      menu: {
        titles: [
          'Server Setup'
        ],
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
            type: 'button',
            onClick: () => navigate('add/'),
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
            type: 'button',
            onClick: () => navigate('sync/'),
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
            type: 'button',
            onClick: () => navigate('add/'),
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
            type: 'button',
            onClick: () => navigate('sync/'),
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
            type: 'button',
            onClick: () => navigate('add/'),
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
            type: 'button',
            onClick: () => navigate('sync/'),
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
            type: 'button',
            onClick: () => navigate('add/'),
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
            type: 'button',
            onClick: () => navigate('sync/'),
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
          type: 'button',
          label: 'ADD APPLICATION',
          onClick: () => navigate('add/')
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
            color: '#9198A5',
            label: 'SETTINGS',
            buttonType: 'outlinedAuxiliary',
            type: 'dropdown',
            list: [
              { label: 'Pipeline', onClick: () => {} },
              { label: 'Variables', onClick: () => navigate('variables/') },
              { label: 'Remove', onClick: () => setDeleteDialog(true) },
            ],
          },
          {
            onClick: () => navigate('ssl/'),
            icon: 'lock',
            label: 'SSL',
            buttonType: 'outlinedAuxiliary',
            notAppear: openedApplication?.type !== 'web'
          },
          {
            onClick: () => navigate('deployments/'),
            label: 'LAST DEPLOYMENTS',
            buttonType: 'outlinedSecondary',
          },
          {
            onClick: () => { setAppDeployDialog(true) },
            label: 'DEPLOY'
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
            buttonType: 'borderless',
            label: 'Edit App',
            color: getColor('black'),
            icon: 'config',
            type: 'dropdown',
            list: [{
              label: 'General Settings',
              onClick: () => navigate('edit/')
            },
            {
              label: 'Deploy Settings',
              onClick: () => navigate('deploy-settings/')
            }]
          },
          {
            type: 'dialog',
            label: 'Deploy',
            onClick: () => { setAppDeployDialog(true) },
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
      regex: '/projects/[0-9]+/applications/[0-9]+/variables/$',
      menu: {
        titles: ['View all'],
        buttons: [{
          type: 'button',
          label: 'ADD VARIABLES',
          onClick: () => navigate('add/')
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

  const location = window.location.href

  const getCurrentSubmenu = () => {
    let currentMenu = privateRoutes[0].menu

    privateRoutes.map(route => {
      if (location.match(route.regex)) {
        currentMenu = route.menu
      }
    })

    return currentMenu
  }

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
