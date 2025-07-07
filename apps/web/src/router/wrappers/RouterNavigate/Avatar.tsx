import React, { memo } from 'react'

import { Dropdown } from '@devopness/ui-react'
import type { DropdownOption } from '@devopness/ui-react'

import { useProfile } from '../../../app/redux/profile'
import { useAuth } from '../../../redux/auth'
import { LogoutType } from '../../../redux/auth/reducer'
import { ContentAvatar, InitialLetter } from './styled'
import useLocation from 'src/hooks/useLocation'

function Avatar() {
  const { logout } = useAuth()
  const { profile } = useProfile()
  const { navigate } = useLocation()

  const options: DropdownOption[] = [
    {
      badge: { icon: true, name: 'teamOutline', color: 'black' },
      label: 'Teams invitations',
      onClick: () => navigate('/profile/teams/invitations'),
      url: '/profile/teams/invitations',
      linkProps: { hideExternalUrlIcon: true, color: 'black' },
    },
    {
      badge: { icon: true, name: 'currencyCircle', color: 'black' },
      label: 'Billing & plans',
      onClick: () => navigate('/profile/billing'),
      url: '/profile/billing',
      linkProps: { hideExternalUrlIcon: true, color: 'black' },
    },
    {
      badge: { icon: true, name: 'discord', color: 'black' },
      label: 'Join our Discord',
      url: process.env.DEVOPNESS_URL_COMMUNITY_DISCORD,
      linkProps: { color: 'black', style: { display: 'flex' } },
    },
    {
      badge: { icon: true, name: 'logout', color: 'black' },
      label: 'Sign out',
      onClick: () => logout({ logoutType: LogoutType.UserInitiated }),
      linkProps: { hideExternalUrlIcon: true, color: 'black' },
    },
  ]

  const getProfileNameInitials = (): string => {
    let initials = ''

    if (profile.data && profile.data?.name) {
      const nameList: string[] = profile.data.name.split(' ')

      const [
        firstName,
      ] = nameList

      if (nameList.length >= 2) {
        const lastName = nameList[nameList.length - 1]
        initials = firstName[0] + lastName[0]
      } else {
        initials = firstName[0]
      }
    }
    return initials
  }

  return (
    <ContentAvatar id="avatar">
      <Dropdown
        id="breadcrumb-dropdown"
        options={options}
        anchorType="content"
        content={<InitialLetter>{getProfileNameInitials()}</InitialLetter>}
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
