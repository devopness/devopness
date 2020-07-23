import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { navigate } from '@reach/router'

import { useProfile } from 'app/redux/profile'
import { useAuth } from 'app/redux/auth'

import Dropdown from '../../../../../components/Dropdown'

import { Avatar, Initials } from './styled'

const PopoverMenu = ({ className }) => {
  const [anchorEl, setAnchorEl] = useState(null)

  const { logout } = useAuth()
  const { profile } = useProfile()

  const handleClick = (event) => setAnchorEl(event.currentTarget)

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  const handleDropdownClosure = (callback) => {
    handleClose()
    if (callback) {
      callback()
    }
  }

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
      <Avatar alt='Menu' aria-describedby={id} onClick={handleClick}>
        <Initials>
          {getInitials()}
        </Initials>
      </Avatar>

      <Dropdown
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        handleClickItem={handleDropdownClosure}
        items={options}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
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
