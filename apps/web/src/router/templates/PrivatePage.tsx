import type { PropsWithChildren } from 'react'
import React, { Suspense, useEffect } from 'react'

import { useNavigate } from '@reach/router'
import path from 'path'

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
import { buildHelpLinkFromUrl } from 'src/helpers/pageHelpUrl'
import { useBreadcrumb } from 'src/hooks/useBreadcrumbGeneration'
import { useBreadcrumb as useBreadcrumbFromRedux } from 'src/redux/breadcrumb'

interface PrivatePageProps {}

function PrivatePage({ children }: PropsWithChildren<PrivatePageProps>) {
  const navigate = useNavigate()
  const { isPolling, startPolling, stopPolling } = useActions()
  const { profile, fetchProfile } = useProfile()
  /** call old breadcrumb hook while transitioning to the new pattern
   * TODO: remove this call when all breadcrumbs hooks have been updated to the BreadcrumbGenerator[] pattern
   */
  const { currentBreadcrumb: reduxBreadcrumb } = useBreadcrumbFromRedux()
  const { data: hookBreadcrumb } = useBreadcrumb()
  const currentBreadcrumb = hookBreadcrumb || reduxBreadcrumb
  const isLoading = reduxBreadcrumb.isLoading || reduxBreadcrumb.isValidating

  useEffect(() => {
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

  return (
    <GridPrivatePages>
      <Nav>
        <Avatar />
        <BreadCrumbs
          isLoading={isLoading}
          backgroundColor={
            currentBreadcrumb.meta.breadcrumbsStyle.backgroundColor
          }
          borderColor={currentBreadcrumb.meta.breadcrumbsStyle.borderColor}
          navigateCrumbs={currentBreadcrumb.meta.breadcrumbs}
          animationHideAndResizeImage={
            currentBreadcrumb.meta.breadcrumbs.length > 1
          }
          theme={ImageThemes.Purple}
          imageOnClick={() => {
            navigate('/projects/')
          }}
        />
        <Submenu
          navigateCrumbs={currentBreadcrumb.meta.subcrumbs}
          navigateButtons={currentBreadcrumb.meta.submenuButtons}
          {...currentBreadcrumb.meta.submenu}
          navigateCallback={(pathname: string) =>
            navigate(path.join(location.pathname, pathname))
          }
          helpLink={buildHelpLinkFromUrl()}
        />
      </Nav>
      <Suspense fallback={<LoadStarship />}>
        <PageContainer>{children}</PageContainer>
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
