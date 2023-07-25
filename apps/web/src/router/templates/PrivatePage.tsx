import type { PropsWithChildren } from 'react'
import React, { Suspense, Fragment, useEffect, useMemo } from 'react'

import { navigate } from '@reach/router'

import Avatar from '../wrappers/RouterNavigate/Avatar'
import { GridPrivatePages, Nav, PageContainer, Footer, Img } from './styled'
import { useActions } from 'src/app/redux/actions'
import { useProfile } from 'src/app/redux/profile'
import BreadCrumbs from 'src/components/BreadCrumbs'
import { ImageThemes } from 'src/components/BreadCrumbs/CrumbImage'
import LoadStarship from 'src/components/LoadStarship'
import Submenu from 'src/components/SubMenu'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import DeleteDialogUtils from 'src/utils/DeleteDialogUtils'

interface PrivatePageProps {}

const navigateToProjects = () => {
  navigate('/projects/')
}

const PrivatePage = ({ children }: PropsWithChildren<PrivatePageProps>) => {
  const { isPolling, startPolling, stopPolling } = useActions()
  const { profile, fetchProfile } = useProfile()
  const { currentBreadcrumb } = useBreadcrumb()

  useEffect(function initialize() {
    // Here analytics is tracking direct access to a page by typing the browser
    // URL or reloading the current browser window. Navigation to a page is
    // tracked in other parts of the code that calls `Analytics.track`
    const page = (children as any).props?.location.pathname
    Analytics.trackPageView(page)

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
    if (currentBreadcrumb.meta?.deleteDialog) {
      return (
        <DeleteDialogUtils
          deleteDialog={currentBreadcrumb.meta?.deleteDialog}
        />
      )
    }
    return <Fragment />
  }, [
    currentBreadcrumb,
  ])

  return (
    <GridPrivatePages>
      <Nav>
        <Avatar />
        <BreadCrumbs
          isLoading={
            currentBreadcrumb.isLoading || currentBreadcrumb.isValidating
          }
          backgroundColor={
            currentBreadcrumb.meta.breadcrumbsStyle.backgroundColor
          }
          borderColor={currentBreadcrumb.meta.breadcrumbsStyle.borderColor}
          navigateCrumbs={currentBreadcrumb.meta.breadcrumbs}
          animationHideAndResizeImage={
            currentBreadcrumb.meta.breadcrumbs.length > 1
          }
          theme={ImageThemes.Purple}
          imageOnClick={navigateToProjects}
        />
        <Submenu
          navigateCrumbs={currentBreadcrumb.meta.subcrumbs}
          navigateButtons={currentBreadcrumb.meta.submenuButtons}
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
