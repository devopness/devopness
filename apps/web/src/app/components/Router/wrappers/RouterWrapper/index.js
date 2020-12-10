import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { Link } from '@reach/router'

import { useSubmenu } from '../../../../../hooks/submenu'

import BreadCrumb from 'app/components/core/BreadCrumb'
import Menu from 'app/components/core/Menu'
import Logo from 'app/components/core/Logo'
import Submenu from '../../../../../components/SubMenu'
import PopoverMenu from './PopoverMenu'

import { NavbarGrid, Header, PageContainer } from './styled'

const RouterWrap = ({ children, publicRoutes }) => {
  const [showHeader, setShowHeader] = useState(false)

  const { menu } = useSubmenu()

  useEffect(() => {
    if (publicRoutes) {
      const shouldShowHeader = publicRoutes.filter((publicRoute) => {
        return window.location.href.includes(publicRoute)
      }).length === 0

      setShowHeader(shouldShowHeader)
    }
  }, [children, publicRoutes])

  return (
    <>
      {
        showHeader &&
        <Header>
          <NavbarGrid className='navbar' item xs={12}>
            <Menu
              leftSide={
                <Link to={`/projects/`}>
                  <Logo variant='white' height='21px' />
                </Link>
              }
              rightSide={<PopoverMenu />}
            />
          </NavbarGrid>
          <BreadCrumb />
          <Submenu menu={menu} />
        </Header>
      }

      <PageContainer>{children}</PageContainer>
    </>
  )
}
RouterWrap.propTypes = {
  children: PropTypes.node,
  publicRoutes: PropTypes.array,
}
export default RouterWrap
