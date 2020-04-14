import React from 'react'
import { navigate } from '@reach/router'

import { useAuth } from 'app/redux/auth'

import Button from 'app/components/core/Button'

import { MenuViewContainer } from './styled'
const MenuView = () => {
  const { logout } = useAuth()
  return (
    <MenuViewContainer>
      <Button onClick={() => navigate('/profile/')} variant='outlined'>
        Profile
      </Button>
      <Button onClick={logout} variant='outlined'>
        Logout
      </Button>
    </MenuViewContainer>
  )
}

export default MenuView
