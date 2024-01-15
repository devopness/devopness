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
import Button from 'src/components/Button'
import { useHelpCenter } from 'src/components/HelpCenter'
import LoadStarship from 'src/components/LoadStarship'
import Submenu from 'src/components/SubMenu'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { buildHelpLinkFromUrl } from 'src/helpers/pageHelpUrl'
import { getResourceTypeFromUrl } from 'src/helpers/resourceType'
import { useBreadcrumb } from 'src/hooks/useBreadcrumbGeneration'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import type { Operation } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useBreadcrumb as useBreadcrumbFromRedux } from 'src/redux/breadcrumb'
import { isDefined } from 'src/utils/type-guards'

interface PrivatePageProps {}

function checkPermission({
  resourceType,
  operation,
  isProjectOwner,
  isUserAllowedTo,
}: {
  resourceType: ReturnType<typeof getResourceTypeFromUrl>
  operation: Extract<Operation, 'update' | 'delete'>
  isProjectOwner: NonNullable<ReturnType<typeof useIsProjectOwner>['data']>
  isUserAllowedTo: ReturnType<typeof useUserPermissions>['isUserAllowedTo']
}) {
  if (!isDefined(resourceType)) return undefined

  type ResourceTypeFromUrl = NonNullable<
    ReturnType<typeof getResourceTypeFromUrl>
  >

  const USER_EXCLUSIVE_RESOURCES = [
    'cloud-provider',
    'source-provider',
  ] satisfies Array<ResourceTypeFromUrl>

  // Skip permission check on user settings
  if (
    USER_EXCLUSIVE_RESOURCES.includes(
      resourceType as (typeof USER_EXCLUSIVE_RESOURCES)[number]
    )
  )
    return undefined

  const OWNER_EXCLUSIVE_RESOURCES = [
    'project',
    'environment',
    'team-membership',
    'role',
    'member',
  ] satisfies Array<ResourceTypeFromUrl>

  if (
    OWNER_EXCLUSIVE_RESOURCES.includes(
      resourceType as (typeof OWNER_EXCLUSIVE_RESOURCES)[number]
    )
  ) {
    if (isProjectOwner) return undefined

    return { message: 'Only the owner of the project can manage.' }
  }

  const SUBRESOURCES = {
    'ssl-certificate': 'application',
    subnet: 'network',
  } satisfies { [key in ResourceTypeFromUrl]?: ResourceTypeFromUrl }

  if (
    !isUserAllowedTo(
      `${
        SUBRESOURCES[resourceType as keyof typeof SUBRESOURCES] ?? resourceType
      }:${operation}`
    )
  )
    return { message: 'Only users with required permissions can manage.' }

  return undefined
}

function PrivatePage({ children }: PropsWithChildren<PrivatePageProps>) {
  const navigate = useNavigate()
  const { data: isProjectOwner } = useIsProjectOwner()
  const { asyncClose, close, isOpened, open } = useHelpCenter()
  const { isUserAllowedTo } = useUserPermissions()
  const { isPolling, startPolling, stopPolling } = useActions()
  const { profile, fetchProfile } = useProfile()
  /** call old breadcrumb hook while transitioning to the new pattern
   * TODO: remove this call when all breadcrumbs hooks have been updated to the BreadcrumbGenerator[] pattern
   */
  const { currentBreadcrumb: reduxBreadcrumb } = useBreadcrumbFromRedux()
  const { data: hookBreadcrumb } = useBreadcrumb()
  const currentBreadcrumb = hookBreadcrumb || reduxBreadcrumb
  const {
    edit: enableEdit,
    remove: enableRemove,
    settings: settingsSubmenu,
    ...submenuButtons
  } = currentBreadcrumb.meta.submenu ?? {}
  const resourceType = getResourceTypeFromUrl(location.pathname)
  const isLoading = reduxBreadcrumb.isLoading || reduxBreadcrumb.isValidating

  const handleToggleHelpCenter = () => {
    if (!isOpened) open()
    else close()
  }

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
          {...submenuButtons}
          settings={
            isDefined(settingsSubmenu)
              ? {
                  ...settingsSubmenu,
                  errors:
                    settingsSubmenu === false
                      ? {
                          message: 'This resource has no settings',
                        }
                      : undefined,
                }
              : undefined
          }
          edit={{
            enable: isDefined(enableEdit) ? true : undefined,
            errors:
              enableEdit === false
                ? { message: 'This resource cannot be edited' }
                : checkPermission({
                    resourceType,
                    operation: 'update',
                    isUserAllowedTo,
                    isProjectOwner,
                  }),
          }}
          remove={{
            enable: isDefined(enableRemove) ? true : undefined,
            errors:
              enableRemove === false
                ? { message: 'This resource cannot be removed' }
                : checkPermission({
                    resourceType,
                    operation: 'delete',
                    isProjectOwner,
                    isUserAllowedTo,
                  }),
          }}
          navigateCallback={(pathname: string) =>
            navigate(path.join(location.pathname, pathname))
          }
          helpLink={buildHelpLinkFromUrl()}
          helpCenter={{
            footer: (
              <>
                <Button
                  backgroundColor="#121126"
                  borderColor="#121126"
                  onClick={handleToggleHelpCenter}
                >
                  Support
                </Button>
              </>
            ),
            onClose: async () => await asyncClose(),
          }}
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
