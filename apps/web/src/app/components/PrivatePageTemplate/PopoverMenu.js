import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Popover from '@material-ui/core/Popover'
import { useProfile } from 'app/redux/profile'

import MenuView from './MenuView'
import { Avatar, Initials } from './styled'

const PopoverMenu = ({
  className,
}) => {
  const { profile } = useProfile()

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

  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  return (
    <div className={className}>
      <Avatar
        alt='Menu'
        aria-describedby={id}
        onClick={handleClick}
      >
        <Initials>
          {getInitials()}
        </Initials>
      </Avatar>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        PaperProps={{
          style: {
            backgroundColor: '#0000',
            boxShadow: 'none',
          }
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
      >
        <MenuView />
      </Popover>
    </div>
  )
}

PopoverMenu.propTypes = {
  className: PropTypes.string.isRequired,
}

export default PopoverMenu
