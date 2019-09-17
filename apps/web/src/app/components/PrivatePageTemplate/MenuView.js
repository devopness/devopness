import React from 'react'

import Button from 'app/components/core/Button'
import { useAuth } from 'app/redux/auth'

import { Container } from './styled'

const MenuView = () => {
  const { logout } = useAuth()
  return (
    <Container>
      {/* TODO: Add menu */}
      <Button onClick={logout} variant='outlined'>
        Logout
      </Button>
    </Container>
  )
}

export default MenuView
