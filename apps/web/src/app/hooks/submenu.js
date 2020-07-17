import { useState, useMemo } from 'react'
import { navigate } from '@reach/router'

import { useRoutes } from 'app/redux/routes'
import { useUI } from 'app/redux/ui'
import { getColor } from 'app/helpers/theme'

export const useSubmenu = () => {
  const [subMenu, setSubMenu] = useState({})

  const { routes } = useRoutes()

  const {
    setAppDeployDialog,
    setAnchorEditApp,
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
      regex: '/profile/$',
      menu: {
        titles: ['Connect Source Provider'],
        buttons: []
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
        titles: [
          'Summary'
        ],
        buttons: [
          {
            onClick: () => navigate('edit/'),
            color: getColor('gray50'),
            icon: 'edit',
            label: 'EDIT',
            buttonType: 'outlinedAuxiliary',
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
            onClick: () => navigate('add/'),
            backgroundColor: getColor('environment'),
            borderColor: getColor('environment')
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
            onClick: () => setDeleteDialog(true),
          },
          {
            color: getColor('gray50'),
            icon: 'edit',
            label: 'EDIT',
            buttonType: 'outlinedAuxiliary',
            onClick: () => navigate('edit/'),
          },
          {
            onClick: () => navigate('link-servers/'),
            label: 'LINK SERVERS'
          },
        ],
        module: 'environments',
        label: 'You are about to delete this environment'
      }
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/link-servers/$',
      menu: {
        titles: ['All linked servers'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/servers/$',
      menu: {
        titles: [
          'All Servers'
        ],
        buttons: [
          {
            label: 'Create',
            onClick: () => navigate('new/'),
            backgroundColor: getColor('server'),
            borderColor: getColor('server')
          }
        ]
      },
    },
    {
      regex: '/projects/[0-9]+/servers/new/$',
      menu: {
        titles: [
          'Server Setup'
        ],
        buttons: []
      },
    },
    {
      regex: '/projects/[0-9]+/cronjobs/$',
      menu: {
        titles: ['All Cron Jobs'],
        buttons: [
          {
            label: 'ADD CRON JOB',
            onClick: () => navigate('add/'),
            backgroundColor: getColor('cronJob'),
            borderColor: getColor('cronJob')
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
            onClick: () => setDeleteDialog(true),
          },
          {
            onClick: () => navigate('sync/'),
            label: 'SERVERS'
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
            onClick: () => navigate('add/'),
            backgroundColor: getColor('daemon'),
            borderColor: getColor('daemon')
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
            onClick: () => setDeleteDialog(true),
          },
          {
            onClick: () => navigate('sync/'),
            label: 'SERVERS'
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
            onClick: () => navigate('add/'),
            backgroundColor: getColor('network'),
            borderColor: getColor('network')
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
            onClick: () => setDeleteDialog(true),
          },
          {
            onClick: () => navigate('sync/'),
            label: 'SERVERS'
          },
        ],
        module: 'network',
        label: 'You are about to delete this network'
      }
    },
    {
      regex: '/projects/[0-9]+/ssh-keys/$',
      menu: {
        titles: ['All SSH Keys'],
        buttons: [
          {
            label: 'ADD SSH Key',
            onClick: () => navigate('add/'),
            backgroundColor: getColor('sshKey'),
            borderColor: getColor('sshKey')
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
            onClick: () => setDeleteDialog(true),
          },
          {
            onClick: () => navigate('sync/'),
            label: 'SERVERS'
          },
        ],
        module: 'sshkeys',
        label: 'You are about to delete this sshkey'
      }
    },
    {
      regex: '/projects/[0-9]+/applications/$',
      menu: {
        titles: ['All Applications'],
        buttons: [{
          label: 'Create',
          onClick: () => navigate('new/')
        }]
      }
    },
    {
      regex: '/projects/[0-9]+/applications/new',
      menu: {
        titles: ['Application Settings'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/applications/[0-9]+/$',
      menu: {
        titles: ['Last Deployments'],
        buttons: [
          {
            label: 'Edit App',
            color: getColor('black'),
            icon: 'config',
            onClick: (event) => { setAnchorEditApp(event.currentTarget) },
            buttonType: 'borderless'
          },
          {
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
  }, [routes.path])

  return ({ menu: subMenu })
}
