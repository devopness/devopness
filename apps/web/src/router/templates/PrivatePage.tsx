import React, {
  Suspense,
  Fragment,
  PropsWithChildren,
  useEffect,
  useMemo,
} from 'react'
import { navigate } from '@reach/router'

import Avatar from '../wrappers/RouterNavigate/Avatar'

import DeleteDialogUtils from 'src/utils/DeleteDialogUtils'

import BreadCrumbs from 'src/components/BreadCrumbs'
import { ImageThemes } from 'src/components/BreadCrumbs/CrumbImage'
import Submenu from 'src/components/SubMenu'
import LoadStarship from 'src/components/LoadStarship'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useActions } from 'src/app/redux/actions'
import { useProfile } from 'src/app/redux/profile'

import useNavigate from 'src/hooks/useNavigate'
import { Route } from 'src/hooks/useNavigationOptions'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'

import { GridPrivatePages, Nav, PageContainer, Footer, Img } from './styled'

interface PrivatePageProps {}

const navigateToProjects = () => {
  navigate('/projects/')
}

const PrivatePage = ({ children }: PropsWithChildren<PrivatePageProps>) => {
  const { isPolling, startPolling, stopPolling } = useActions()
  const { profile, fetchProfile } = useProfile()
  const navigateHook: Route = useNavigate()
  const {
    currentBreadcrumb: { isLoading, isValidating },
  } = useBreadcrumb()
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

  const deleteDialogUtils: JSX.Element = useMemo(() => {
    if (navigateHook.meta?.deleteDialog) {
      return (
        <DeleteDialogUtils deleteDialog={navigateHook.meta?.deleteDialog} />
      )
    }
    return <Fragment />
  }, [navigateHook])

  return (
    <GridPrivatePages>
      <Nav>
        <Avatar />
        <BreadCrumbs
          isLoading={isLoading || isValidating}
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
      <Suspense fallback={<LoadStarship />}>
        <PageContainer>
          {deleteDialogUtils}
          {children}
        </PageContainer>
      </Suspense>
      <Footer>
        <Img
          src={getImageAssetURLFor('signature.svg')}
          alt="Made by Devopness"
        />
      </Footer>
    </GridPrivatePages>
  )
}

export default PrivatePage
