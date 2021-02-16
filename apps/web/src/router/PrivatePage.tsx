import { navigate } from '@reach/router'
import React, { Fragment, PropsWithChildren, useCallback, useEffect, useMemo } from 'react'

import { ImageThemes } from '../components/BreadCrumbs/CrumbImage'
import { Nav, PageContainer } from './wrappers/RouterNavigate/styled'
import { Route } from '../hooks/useNavigationOptions'
import { useActions } from '../app/redux/actions'
import { useProfile } from '../app/redux/profile'
import Avatar from './wrappers/RouterNavigate/Avatar'
import BreadCrumbs from '../components/BreadCrumbs'
import DeleteDialogUtils from '../utils/DeleteDialogUtils'
import Submenu from '../components/SubMenu'
import useNavigate from '../hooks/useNavigate'

interface PrivatePageProps { }

const PrivatePage = ({ children }: PropsWithChildren<PrivatePageProps>) => {
  const { isPolling, startPolling, stopPolling } = useActions()
  const { profile, fetchProfile } = useProfile()
  const navigateHook: Route = useNavigate()

  useEffect(function initialize() {
    if (!profile.data) {
      fetchProfile()
    }

    if (!isPolling) {
      startPolling()
    }

    return () => {
      stopPolling()
    }
  }, [])

  const navigateToProjects = useCallback(() => {
    navigate('/projects/')
  }, [])

  const deleteDialogUtils: JSX.Element = useMemo(() => {
    if (navigateHook.meta?.deleteDialog) {
      return <DeleteDialogUtils deleteDialog={navigateHook.meta?.deleteDialog} />
    }
    return <Fragment />
  }, [navigateHook])

  return (
    <Fragment>
      <Nav>
        <Avatar />
        <BreadCrumbs
          backgroundColor={navigateHook.meta.breadcrumbsStyle.backgroundColor}
          borderColor={navigateHook.meta.breadcrumbsStyle.borderColor}
          navigateCrumbs={navigateHook.meta.breadcrumbs}
          animationHideAndResizeImage={navigateHook.meta.breadcrumbs.length > 1}
          theme={ImageThemes.Purple}
          imageOnClick={navigateToProjects}
        />
        <Submenu
          navigateCrumbs={navigateHook.meta.subcrumbs}
          navigateButtons={navigateHook.meta.submenuButtons}
        />
      </Nav>
      {deleteDialogUtils}
      <PageContainer>{children}</PageContainer>
    </Fragment>
  )
}

export default PrivatePage
