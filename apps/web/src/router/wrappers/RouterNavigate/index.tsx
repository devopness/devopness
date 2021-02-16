import React, { useState, useEffect, Fragment, useCallback, useMemo } from 'react'
import { navigate } from '@reach/router'

import useLocation, { NavigateHistoryProps } from '../../../hooks/useLocation'
import useNavigate from '../../../hooks/useNavigate'
import { Route } from '../../../hooks/useNavigationOptions'

import Avatar from './Avatar'
import BreadCrumbs from '../../../components/BreadCrumbs'
import { ImageThemes } from '../../../components/BreadCrumbs/CrumbImage'
import Submenu from '../../../components/SubMenu'
import DeleteDialogUtils from '../../../utils/DeleteDialogUtils'

import { Nav, PageContainer } from './styled'

interface RouterNavigateProps {
  publicRoutes: string[];
  children: React.ReactNode;
}

const RouterNavigate = ({ children, publicRoutes }: RouterNavigateProps) => {
  const [showNavigation, setShowNavigation] = useState<boolean>(false)

  const { location }: NavigateHistoryProps = useLocation()
  const navigateHook: Route = useNavigate()

  const handleShowNavigation = useCallback((): void => {
    const shouldShowNavigation = publicRoutes.filter((publicRoute) => {
      return location.href.includes(publicRoute)
    }).length === 0

    setShowNavigation(shouldShowNavigation)
  }, [publicRoutes, location])

  const breadcrumbs: JSX.Element = useMemo(() => (
    <BreadCrumbs
      navigateCrumbs={navigateHook.meta.breadcrumbs}
      animationHideAndResizeImage={navigateHook.meta.breadcrumbs.length > 1}
      theme={ImageThemes.Purple}
      imageOnClick={() => {
        navigate('/projects/')
      }}
      backgroundColor={navigateHook.meta.breadcrumbsStyle?.backgroundColor}
      borderColor={navigateHook.meta.breadcrumbsStyle?.borderColor}
    />
  ), [navigateHook])

  const submenu: JSX.Element = useMemo(() => (
    <Submenu
      navigateCrumbs={navigateHook.meta.subcrumbs}
      navigateButtons={navigateHook.meta.submenuButtons}
    />
  ), [navigateHook])

  const navbar: JSX.Element = useMemo(() => {
    if (showNavigation) {
      return (
        <Nav>
          <Avatar />
          {breadcrumbs}
          {submenu}
        </Nav>
      )
    }
    return <Fragment />
  }, [showNavigation, navigateHook])

  const deleteDialogUtils: JSX.Element = useMemo(() => {
    if (navigateHook.meta?.deleteDialog) {
      return <DeleteDialogUtils deleteDialog={navigateHook.meta?.deleteDialog} />
    }
    return <Fragment />
  }, [navigateHook])

  useEffect(() => {
    if (publicRoutes) {
      handleShowNavigation()
    }
  }, [children, publicRoutes])

  return (
    <Fragment>
      {navbar}
      {deleteDialogUtils}
      <PageContainer>{children}</PageContainer>
    </Fragment>
  )
}

export default RouterNavigate
