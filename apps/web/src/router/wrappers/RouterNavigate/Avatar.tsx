import React, { memo } from 'react'

import { useProfile } from '../../../app/redux/profile'
import type { DropdownOption } from '../../../components/Dropdown'
import Dropdown, { Variation } from '../../../components/Dropdown'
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
      icon: { name: 'teamOutline' },
      label: 'Teams invitations',
      onClick: () => navigate('/profile/teams/invitations'),
      url: '/profile/teams/invitations',
    },
    {
      icon: { name: 'currencyCircle' },
      label: 'Billing & plans',
      onClick: () => navigate('/profile/billing'),
      url: '/profile/billing',
    },
    {
      // TODO: update `ui-react` package to add Discord icon
      // For now using `group`/`team` icon
      icon: { name: 'group' },
      label: 'Join our Discord',
      url: process.env.DEVOPNESS_URL_COMMUNITY_DISCORD,
      style: { marginRight: 'auto' }
    },
    {
      icon: { name: 'logout' },
      label: 'Sign out',
      onClick: () => logout({ logoutType: LogoutType.UserInitiated }),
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
        items={options}
        variation={Variation.ClickableContainer}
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
