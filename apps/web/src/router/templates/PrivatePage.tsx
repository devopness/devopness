import { navigate } from '@reach/router'
import React, {
  Fragment,
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo
} from 'react'

import { Nav, PageContainer } from '../wrappers/RouterNavigate/styled'
import Avatar from '../wrappers/RouterNavigate/Avatar'

import DeleteDialogUtils from 'src/utils/DeleteDialogUtils'

import BreadCrumbs from 'src/components/BreadCrumbs'
import { ImageThemes } from 'src/components/BreadCrumbs/CrumbImage'
import Submenu from 'src/components/SubMenu'
import Signature from 'src/components/Signature'

import { useActions } from 'src/app/redux/actions'
import { useProfile } from 'src/app/redux/profile'

import useNavigate from 'src/hooks/useNavigate'
import { Route } from 'src/hooks/useNavigationOptions'

import { GridPrivatePages } from './styled'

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
    <GridPrivatePages>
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
      <PageContainer>
        <Fragment>
          {deleteDialogUtils}
          {children}
        </Fragment>
      </PageContainer>
      <Signature />
    </GridPrivatePages>
  )
}

export default PrivatePage
