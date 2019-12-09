import React from 'react'

import Button from 'app/components/core/Button'
import { useAuth } from 'app/redux/auth'

const MenuView = () => {
  const { logout } = useAuth()
  return (
    <Button onClick={logout} variant='outlined'>
      Logout
    </Button>
  )
}

export default MenuView
