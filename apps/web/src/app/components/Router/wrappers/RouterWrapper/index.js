import React, { useState, useEffect } from 'react'

import Submenu from '../../../../../components/SubMenu'
import BreadCrumb from 'app/components/core/BreadCrumb'
import PropTypes from 'prop-types'
import { Link } from '@reach/router'

import Menu from 'app/components/core/Menu'
import Logo from 'app/components/core/Logo'
import { useSubmenu } from 'app/hooks/submenu'
import { NavbarGrid, Header, PageContainer } from './styled'
import PopoverMenu from './PopoverMenu'

const RouterWrap = ({ children, publicRoutes }) => {
  const { menu } = useSubmenu()

  const [showHeader, setShowHeader] = useState(false)

  useEffect(() => {
    const shouldShowHeader = (publicRoutes &&
      publicRoutes.filter((publicRoute) =>
        window.location.href.includes(publicRoute)
      ).length === 0)
    setShowHeader(shouldShowHeader)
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

      <PageContainer>
        {children}
      </PageContainer>
    </>
  )
}
RouterWrap.propTypes = {
  children: PropTypes.node,
  publicRoutes: PropTypes.array,
}
export default RouterWrap
