import React, { memo } from 'react'

import { Dropdown, Tooltip } from '@devopness/ui-react'
import type { DropdownOption } from '@devopness/ui-react'

import { ContentAvatar, InitialLetter } from './styled'
import useLocation from 'src/hooks/useLocation'
import { useAuth } from 'src/services/clerk/auth'

function Avatar() {
  const { user, logout } = useAuth()

  const { navigate } = useLocation()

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
      onClick: () => navigate('/profile/billing'),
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
      onClick: () => navigate('/profile/personal-access-tokens'),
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
    <ContentAvatar id="avatar">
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
            <InitialLetter>{getProfileNameInitials()}</InitialLetter>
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
    </ContentAvatar>
  )
}

export default memo(Avatar)
