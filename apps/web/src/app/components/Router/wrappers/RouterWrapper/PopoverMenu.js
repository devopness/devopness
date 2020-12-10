import React from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useProfile } from 'app/redux/profile'
import { useAuth } from '../../../../../redux/auth'

import Dropdown, { Variation } from '../../../../../components/Dropdown'

import { Avatar, Initials } from './styled'

const PopoverMenu = ({ className }) => {
  const { logout } = useAuth()
  const { profile } = useProfile()

  const options = [
    {
      label: 'Source Providers',
      icon: 'codeBadge',
      onClick: () => navigate('/profile/source-providers/')
    },
    {
      label: 'Logout',
      icon: 'logout',
      onClick: () => logout()
    }
  ]

  const getInitials = () => {
    let initials
    if (profile && profile.data && profile.data.name) {
      const words = profile.data.name.split(' ')

      if (words.length >= 2) {
        const firstName = words[0]
        const lastName = words[words.length - 1]

        initials = firstName[0] + lastName[0]
      } else {
        initials = profile.data.name[0]
      }
    }
    return initials
  }

  return (
    <div className={className}>
      <Dropdown
        id='breadcrumb-dropdown'
        items={options}
        variation={Variation.ClickableContainer}
        content={
          <Avatar alt='Menu'>
            <Initials>
              {getInitials()}
            </Initials>
          </Avatar>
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
    </div>
  )
}

PopoverMenu.propTypes = {
  className: PropTypes.string,
}

export default PopoverMenu
