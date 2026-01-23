'use client'

import type { DropdownOption } from '@devopness/ui-react'
import { Dropdown, Tooltip } from '@devopness/ui-react'
import { useRouter } from 'next/navigation'
import { memo } from 'react'
import useLocation from 'src/hooks/useLocation'
import { useAuth } from 'src/services/clerk/auth'
import { ContentAvatar, InitialLetter } from './styled'

function handleDynamicNavigator(usingLegacyWebapp: boolean) {
  if (usingLegacyWebapp) {
    return useLocation().navigate
  }

  return useRouter().push
}

function Avatar({ usingLegacyWebapp }: { usingLegacyWebapp: boolean }) {
  const { user, logout } = useAuth()

  const navigate = handleDynamicNavigator(usingLegacyWebapp)
  const routerNavigation = handleDynamicNavigator(false)

  const options: DropdownOption[] = [
    {
      badge: {
        icon: true,
        name: 'teamOutline',
        color: 'black',
      },
      label: 'Teams Invitations',
      onClick: () => navigate('/profile/teams/invitations'),
      url: '/profile/teams/invitations',
      linkProps: {
        hideExternalUrlIcon: true,
        color: 'black',
      },
    },
    {
      badge: {
        icon: true,
        name: 'currencyCircle',
        color: 'black',
      },
      label: 'Billing & Plans',
      onClick: () => routerNavigation('/profile/billing'),
      url: '/profile/billing',
      linkProps: {
        hideExternalUrlIcon: true,
        color: 'black',
      },
    },
    {
      badge: {
        icon: true,
        name: 'key',
        color: 'black',
      },
      label: 'Personal Access Tokens',
      onClick: () => routerNavigation('/profile/personal-access-tokens'),
      url: '/profile/personal-access-tokens',
      linkProps: {
        hideExternalUrlIcon: true,
        color: 'black',
      },
    },
    {
      badge: {
        icon: true,
        name: 'discord',
        color: 'black',
      },
      label: 'Join our Discord',
      url: process.env.DEVOPNESS_URL_COMMUNITY_DISCORD,
      linkProps: {
        color: 'black',
        style: {
          display: 'flex',
        },
      },
    },
    {
      badge: {
        icon: true,
        name: 'logout',
        color: 'black',
      },
      label: 'Sign out',
      onClick: async () => await logout(),
      linkProps: {
        hideExternalUrlIcon: true,
        color: 'black',
      },
    },
  ]

  const getProfileNameInitials = (): string =>
    user?.username ? user.username[0].toUpperCase() : ''

  return (
    <Dropdown
      id="breadcrumb-dropdown"
      popoverProps={{
        slotProps: {
          paper: {
            style: {
              marginTop: '10px',
              backgroundColor: '#FFF',
              minWidth: '200px',
              borderRadius: '8px',
              boxShadow: '0 0 30px 0px rgba(0,0,0,0.15)',
            },
          },
        },
      }}
      options={options}
      anchorType="content"
      content={
        <Tooltip title={user?.emailAddresses[0].emailAddress}>
          <ContentAvatar id="avatar">
            <InitialLetter>{getProfileNameInitials()}</InitialLetter>
          </ContentAvatar>
        </Tooltip>
      }
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
    />
  )
}

export default memo(Avatar)
