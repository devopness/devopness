import { useState, useMemo } from 'react'
import { navigate } from '@reach/router'
import { useRoutes } from 'app/redux/routes'
import { useUI } from 'app/redux/ui'
import { getColor } from 'app/helpers/theme'

export const useSubmenu = () => {
  const { setAppDeployDialog, setAnchorEditApp } = useUI()
  const [subMenu, setSubMenu] = useState({})
  const { routes } = useRoutes()
  const { path } = routes
  const privateRoutes = [
    {
      regex: '/$',
      menu: {
        titles: [`Devopness `],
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
        titles: ['Project setup'],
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
            label: 'Edit Project',
            icon: 'config',
            typeButton: 'borderless',
            onClick: () => navigate('edit/'),
            color: getColor('black')
          }
        ]
      },
    },
    {
      regex: '/projects/[0-9]+/edit/$',
      menu: {
        titles: ['Project setup'],
        buttons: []
      },
    },
    {
      regex: '/projects/[0-9]+/environments/$',
      menu: {
        titles: ['View all'],
        buttons: [
          {
            label: 'New Environment',
            onClick: () => navigate('new/'),
            backgroundColor: getColor('environment'),
            borderColor: getColor('environment')
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/edit/$',
      menu: {
        titles: ['Edit environment'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/environments/new/$',
      menu: {
        titles: ['New environment'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/details/$',
      menu: {
        titles: ['View details'],
        buttons: []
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
      regex: '/projects/[0-9]+/cron-jobs/$',
      menu: {
        titles: ['All Cron Jobs'],
        buttons: [
          {
            label: 'Create',
            onClick: () => navigate('new/'),
            backgroundColor: getColor('cronJob'),
            borderColor: getColor('cronJob')
          }
        ]
      },
    },
    {
      regex: '/projects/[0-9]+/cron-jobs/new/$',
      menu: {
        titles: ['New Cron Jobs'],
        buttons: []
      },
    },
    {
      regex: '/projects/[0-9]+/cron-jobs/[0-9]+/details/$',
      menu: {
        titles: ['View details'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/daemons/$',
      menu: {
        titles: ['All daemons'],
        buttons: [
          {
            label: 'Create',
            onClick: () => navigate('new/'),
            backgroundColor: getColor('daemon'),
            borderColor: getColor('daemon')
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/daemons/new/$',
      menu: {
        titles: ['New Daemons'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/network/$',
      menu: {
        titles: ['All Network Rules'],
        buttons: [
          {
            label: 'Create',
            onClick: () => navigate('new/'),
            backgroundColor: getColor('network'),
            borderColor: getColor('network')
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/network/new/$',
      menu: {
        titles: ['New Network Rule'],
        buttons: []
      }
    },
    {
      regex: '/projects/[0-9]+/ssh-keys/$',
      menu: {
        titles: ['All SSH Keys'],
        buttons: [
          {
            label: 'Create',
            onClick: () => navigate('new/'),
            backgroundColor: getColor('sshKey'),
            borderColor: getColor('sshKey')
          }
        ]
      }
    },
    {
      regex: '/projects/[0-9]+/ssh-keys/new/$',
      menu: {
        titles: ['New SSH Key'],
        buttons: []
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
            typeButton: 'borderless'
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
  }, [path])

  return (
    {
      menu: subMenu,
    }
  )
}
