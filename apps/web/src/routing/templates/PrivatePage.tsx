import path from 'path'
import type { PropsWithChildren } from 'react'
import { Suspense, useEffect } from 'react'
import {
  Button,
  LoadStarship,
  BreadCrumbs,
  ImageThemes,
} from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useLocation, useNavigate, useParams } from '@tanstack/react-router'
import { ErrorBoundary } from 'react-error-boundary'
import AppSidebar from 'src/components/AppSidebar'
import {
  MobileSidebarDrawer,
  SidebarMobileMenuButton,
} from 'src/components/AppSidebar/MobileSidebarDrawer'
import SidebarBrandToggle from 'src/components/AppSidebar/SidebarBrandToggle'
import { useHelpCenter } from 'src/components/HelpCenter'
import { NotificationsPopover } from 'src/components/Notifications/NotificationsPopover'
import Submenu from 'src/components/SubMenu'
import { IGNORED_OPERATIONS_ACTIONS_MENU } from 'src/constants/action'
import {
  formatResourceTypePluralToHumanReadable,
  organizationOwnerOnlyResourceTypes,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { SIDEBAR_BRAND_ONLY_WIDTH_PX } from 'src/constants/sidebar'
import { useBreadcrumb as useBreadcrumbFromContext } from 'src/context/breadcrumb.context'
import { SidebarProvider, useSidebar } from 'src/context/sidebar.context'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { formatTextToSingular } from 'src/helpers/format'
import { buildHelpLinkFromUrl } from 'src/helpers/pageHelpUrl'
import { relativePathToResourceTypeDetails } from 'src/helpers/relativePathToResourceTypeDetails'
import {
  getLastResourceTypeFromUrl,
  getResourceTypePluralFromUrl,
} from 'src/helpers/resourceType'
import { useBreadcrumb } from 'src/hooks/useBreadcrumbGeneration'
import useIsOrganizationOwner from 'src/hooks/useIsOrganizationOwner'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import { useOrganizationContext } from 'src/hooks/useOrganizationContext'
import type { Operation } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { shouldShowOrgSidebar } from 'src/routing/templates/isNonOrgRoute'
import shouldHideSubmenuNavigateCrumbs from 'src/routing/templates/shouldHideSubmenuNavigateCrumbs'
import { useActions } from 'src/services/hooks/actions'
import { useUser } from 'src/services/hooks/user/user'
import int from 'src/utils/int'
import type { TypeGuardReadonlyArray } from 'src/utils/typeGuards'
import { isDefined } from 'src/utils/typeGuards'
import { mutate } from 'swr'
import getBreadCrumbTooltipTitle from 'src/utils/getBreadCrumbTooltipTitle'

import Header from '../../components/Header'
import Avatar from '../wrappers/RouterNavigate/Avatar'
import { BannerErrorBoundaryFallback } from 'src/components/Banners/BannerErrorBoundary'
import { BannerNotFound } from 'src/components/Banners/BannerNotFound'
import { BannerServerError } from 'src/components/Banners/BannerServerError'
import { BannerServiceUnavailable } from './BannerServiceUnavailable'
import { BannerUpgradePlan } from 'src/components/Banners/BannerUpgradePlan'
import {
  AppTopBar,
  AppTopBarBrandSlot,
  AppTopBarNavSlot,
  AvatarContainer,
  BreadCrumbsSlot,
  Footer,
  GridPrivatePages,
  Img,
  Nav,
  NavContent,
  PageContainer,
} from './styled'

function checkPermission({
  resourceTypePlural,
  operation,
  isProjectOwner,
  isUserAllowedTo,
}: {
  resourceTypePlural: ReturnType<typeof getResourceTypePluralFromUrl>
  operation: Extract<Operation, 'create' | 'update' | 'delete'>
  isProjectOwner: NonNullable<ReturnType<typeof useIsProjectOwner>['data']>
  isUserAllowedTo: ReturnType<typeof useUserPermissions>['isUserAllowedTo']
}) {
  if (!isDefined(resourceTypePlural)) return undefined

  type ResourceTypeFromUrl = NonNullable<
    ReturnType<typeof getResourceTypePluralFromUrl>
  >

  // Special case: resources that can only be managed by organization owners
  if (
    organizationOwnerOnlyResourceTypes.some(
      (type) => type === resourceTypePlural
    )
  ) {
    if (!isProjectOwner) {
      return {
        message: `Only the organization owner can manage ${resourceTypePlural}.`,
      }
    }

    return undefined
  }

  // Special case: user-scoped resources are managed by their owner without
  // organization permissions (personal tokens and OAuth connected apps).
  if (
    resourceTypePlural === 'personal-access-tokens' ||
    resourceTypePlural === 'connected-apps'
  ) {
    return undefined
  }

  const SUBRESOURCES = {
    subnets: 'networks',
  } satisfies { [key in ResourceTypeFromUrl]?: ResourceTypeFromUrl }

  const resourceType = formatTextToSingular(
    SUBRESOURCES[resourceTypePlural as keyof typeof SUBRESOURCES] ??
      resourceTypePlural
  )

  if (!isUserAllowedTo(`${resourceType}:${operation}`)) {
    return {
      message: 'Only users with required permissions can manage.',
    }
  }

  return undefined
}

function PrivatePage({ children }: PropsWithChildren) {
  return (
    <SidebarProvider>
      <PrivatePageContent>{children}</PrivatePageContent>
    </SidebarProvider>
  )
}

function PrivatePageContent({ children }: PropsWithChildren) {
  const { isCollapsed, isDesktop, isResizing, sidebarWidth } = useSidebar()
  const { pathname } = useLocation()
  const isOrgScopedRoute = /^\/@[^/]+/.test(pathname)
  const navigate = useNavigate()
  const tanstackParams = useParams({ strict: false })
  const DEVOPNESS_WEB_APP_HOMEPAGE = import.meta.env
    .VITE_DEVOPNESS_WEB_APP_HOMEPAGE

  const params = {
    applicationId: tanstackParams.applicationId,
    credentialId: tanstackParams.credentialId,
    cronJobId: tanstackParams.cronJobId,
    daemonId: tanstackParams.daemonId,
    environmentId: tanstackParams.environmentId,
    networkId: tanstackParams.networkId,
    networkRuleId: tanstackParams.networkRuleId,
    pipelineId: (tanstackParams as Record<string, string | undefined>)
      .pipelineId,
    projectId: tanstackParams.projectId,
    serverId: tanstackParams.serverId,
    serviceId: tanstackParams.serviceId,
    sshKeyId: tanstackParams.sshKeyId,
    sslCertificateId: tanstackParams.sslCertificateId,
    subnetId: tanstackParams.subnetId,
    teamId: tanstackParams.teamId,
    urlSlug: tanstackParams.urlSlug,
    virtualHostId: tanstackParams.virtualHostId,
  } as RouteParams

  const resourceId =
    params?.applicationId ??
    params?.credentialId ??
    params?.cronJobId ??
    params?.daemonId ??
    params?.networkId ??
    params?.networkRuleId ??
    params?.pipelineId ??
    params?.serverId ??
    params?.serviceId ??
    params?.sshKeyId ??
    params?.sslCertificateId ??
    params?.subnetId ??
    params?.urlSlug ??
    params?.virtualHostId ??
    params?.resourceId

  const { asyncClose, close, isOpened, open } = useHelpCenter()

  const resourceTypePlural = getResourceTypePluralFromUrl(location.pathname)

  const environmentId = int(params?.environmentId)
  const projectId = int(params?.projectId)
  const organizationId = params?.urlSlug

  const hasEnvironmentId = isDefined(environmentId)
  const hasProjectId = isDefined(projectId)
  const hasOrganizationId = isDefined(organizationId)

  const { isUserAllowedTo } = useUserPermissions({
    shouldFetch: hasEnvironmentId || hasProjectId || hasOrganizationId,
    environmentId,
    projectId,
    organizationId,
  })

  const { data: isOrganizationOwner } = useIsOrganizationOwner(organizationId)
  const { data: isProjectOwner } = useIsProjectOwner(projectId)

  /**
   * Determines if the current user is the owner of organization that the resource belongs to.
   */
  const isOwner = isOrganizationOwner || isProjectOwner

  // SWR's built-in polling mechanism is enabled here to refresh data
  // every 10 seconds, ensuring the list of actions is always up-to-date.
  useActions({
    fetch: true,
    options: {
      refreshInterval: 10000,
    },
  })
  const { user, isValidating } = useUser()
  /** call old breadcrumb hook while transitioning to the new pattern
   * TODO: remove this call when all breadcrumbs hooks have been updated to the BreadcrumbGenerator[] pattern
   */
  const { currentBreadcrumb: contextBreadcrumb } = useBreadcrumbFromContext()
  const { data: hookBreadcrumb } = useBreadcrumb()
  const currentBreadcrumb = hookBreadcrumb || contextBreadcrumb
  const is503BannerVisible = currentBreadcrumb.meta.breadcrumbs.some(
    (crumb) => crumb.label === 'Service unavailable'
  )
  const breadcrumbCrumbs = currentBreadcrumb.meta.breadcrumbs
  const showBreadcrumbBar = !isOrgScopedRoute || breadcrumbCrumbs.length > 0
  const headerCrumb =
    breadcrumbCrumbs[breadcrumbCrumbs.length - 1] ??
    currentBreadcrumb.meta.subcrumbs[
      currentBreadcrumb.meta.subcrumbs.length - 1
    ]
  const hideSubmenuNavigateCrumbs = shouldHideSubmenuNavigateCrumbs(
    pathname,
    isDesktop,
    breadcrumbCrumbs.length,
    currentBreadcrumb.meta.subcrumbs
  )
  const submenuNavigateCrumbs = hideSubmenuNavigateCrumbs
    ? []
    : currentBreadcrumb.meta.subcrumbs

  const breadcrumbBackgroundColor =
    currentBreadcrumb.meta.breadcrumbsStyle.backgroundColor
  const { hasOrganizationContext, isLoading: isResolvingOrgContext } =
    useOrganizationContext()
  const showDesktopTopBar = isDesktop
  const showOrgSidebar = shouldShowOrgSidebar({
    pathname,
    hasOrganizationContext,
    isResolvingOrgContext,
    isApiUnavailable: is503BannerVisible,
  })
  const topBarBrandWidth =
    isDesktop && showOrgSidebar ? sidebarWidth : SIDEBAR_BRAND_ONLY_WIDTH_PX
  const {
    edit: enableEdit,
    remove: enableRemove,
    revoke: enableRevoke,
    ...submenuButtons
  } = currentBreadcrumb.meta.submenu ?? {}
  const lastSegmentResourceTypePlural = getLastResourceTypeFromUrl(
    location.pathname
  )
  const lastSegmentResourceTypeHumanReadable = isDefined(
    lastSegmentResourceTypePlural
  )
    ? formatResourceTypePluralToHumanReadable(
        lastSegmentResourceTypePlural
      ).toLowerCase()
    : ''
  const isLoading =
    !is503BannerVisible &&
    (contextBreadcrumb.isLoading || contextBreadcrumb.isValidating)
  const { data: staticResourceTypeData } =
    useStaticResourceType(resourceTypePlural)

  /**
   * List with all supported resource type operations
   */
  const supportedOperations =
    staticResourceTypeData?.supported_operations.filter(
      ({ operation }) => !IGNORED_OPERATIONS_ACTIONS_MENU.includes(operation)
    ) ?? []

  const handleToggleHelpCenter = () => {
    if (!isOpened) open()
    else close()
  }

  useEffect(() => {
    // Here analytics is tracking direct access to a page by typing the browser
    // URL or reloading the current browser window. Navigation to a page is
    // tracked in other parts of the code that calls `Analytics.track`
    const page = (children as { props?: { location?: { pathname?: string } } })
      .props?.location?.pathname
    Analytics.trackPageView(page)

    if (!user && !isValidating) {
      // If user data isn't available on the first try and no request is currently happening,
      // we ask SWR to re-fetch the data by passing the 'users/current' key.
      // This is the key tied to the useUser hook’s fetcher, so calling mutate with it
      // tells SWR to try again to get the current user info.
      mutate('users/current')
    }
  }, [])

  return (
    <>
      <GridPrivatePages
        $hasAppTopBar={showDesktopTopBar}
        $isResizing={isResizing}
        $showSidebar={isDesktop && showOrgSidebar}
        $sidebarWidth={sidebarWidth}
      >
        {showDesktopTopBar && (
          <AppTopBar>
            <AppTopBarBrandSlot
              $collapsed={isCollapsed}
              $isResizing={isResizing}
              $sidebarWidth={topBarBrandWidth}
            >
              <SidebarBrandToggle
                enableSidebarToggle={isDesktop && showOrgSidebar}
              />
            </AppTopBarBrandSlot>
            <AppTopBarNavSlot $backgroundColor={breadcrumbBackgroundColor}>
              {showBreadcrumbBar && (
                <BreadCrumbsSlot>
                  <BreadCrumbs
                    isLoading={isLoading}
                    backgroundColor={breadcrumbBackgroundColor}
                    navigateCrumbs={breadcrumbCrumbs}
                    animationHideAndResizeImage={breadcrumbCrumbs.length > 1}
                    showLogoCrumb={false}
                    hasAdjacentBrand
                    theme={ImageThemes.Purple}
                    imageOnClick={() => {
                      navigate({ to: DEVOPNESS_WEB_APP_HOMEPAGE })
                    }}
                    getTooltipTitle={(label, index) =>
                      getBreadCrumbTooltipTitle(label, index)
                    }
                  />
                </BreadCrumbsSlot>
              )}
              {/* desktop-only (AvatarContainer is hidden via CSS at <600px; mobile renders in Header) */}
              <AvatarContainer>
                <NotificationsPopover />
                <Avatar />
              </AvatarContainer>
            </AppTopBarNavSlot>
          </AppTopBar>
        )}
        {isDesktop && showOrgSidebar && <AppSidebar />}
        <Nav>
          <NavContent>
            {showOrgSidebar && !isDesktop && <SidebarMobileMenuButton />}
            {!showDesktopTopBar && showBreadcrumbBar && (
              <BreadCrumbs
                isLoading={isLoading}
                backgroundColor={breadcrumbBackgroundColor}
                navigateCrumbs={breadcrumbCrumbs}
                animationHideAndResizeImage={breadcrumbCrumbs.length > 1}
                showLogoCrumb
                theme={ImageThemes.Purple}
                imageOnClick={() => {
                  navigate({ to: DEVOPNESS_WEB_APP_HOMEPAGE })
                }}
                getTooltipTitle={(label, index) =>
                  getBreadCrumbTooltipTitle(label, index)
                }
              />
            )}
            <Header
              currentCrumb={headerCrumb}
              colorTheme={currentBreadcrumb.meta.breadcrumbsStyle.borderColor}
            />
            {!is503BannerVisible && (
              <Submenu
                showHomeButton={!isDesktop}
                navigateCrumbs={submenuNavigateCrumbs}
                navigateButtons={currentBreadcrumb.meta.submenuButtons}
                deploy={{
                  enable: isDefined(submenuButtons.deploy) ? true : undefined,
                  errors:
                    submenuButtons.deploy === false
                      ? {
                          message: `This ${lastSegmentResourceTypeHumanReadable} cannot be deployed`,
                        }
                      : undefined,
                }}
                actions={{
                  enable: isDefined(submenuButtons.actions),
                  operations: isDefined(resourceId)
                    ? supportedOperations.map(
                        ({ operation, operation_human_readable: label }) => ({
                          label,
                          name: operation?.replaceAll('_', '-') ?? '',
                        })
                      )
                    : undefined,
                  errors:
                    submenuButtons.actions === false
                      ? {
                          message: `This ${lastSegmentResourceTypeHumanReadable} has no actions`,
                        }
                      : undefined,
                }}
                add={{
                  enable: !!submenuButtons.add,
                  resourceTypeHumanReadable:
                    lastSegmentResourceTypeHumanReadable,
                  errors: checkPermission({
                    resourceTypePlural,
                    operation: 'create',
                    isProjectOwner: isOwner ?? false,
                    isUserAllowedTo,
                  }),
                }}
                settings={
                  isDefined(submenuButtons.settings)
                    ? {
                        ...submenuButtons.settings,
                        errors:
                          submenuButtons.settings === false
                            ? {
                                message: `This ${lastSegmentResourceTypeHumanReadable} has no settings`,
                              }
                            : undefined,
                      }
                    : undefined
                }
                edit={{
                  enable: isDefined(enableEdit) ? true : undefined,
                  errors:
                    enableEdit === false
                      ? {
                          message: `This ${lastSegmentResourceTypeHumanReadable} cannot be edited`,
                        }
                      : checkPermission({
                          resourceTypePlural,
                          operation: 'update',
                          isProjectOwner: isOwner ?? false,
                          isUserAllowedTo,
                        }),
                }}
                remove={{
                  enable: isDefined(enableRemove) ? true : undefined,
                  errors:
                    enableRemove === false
                      ? {
                          message: `This ${lastSegmentResourceTypeHumanReadable} cannot be removed`,
                        }
                      : checkPermission({
                          resourceTypePlural,
                          operation: 'delete',
                          isProjectOwner: isOwner ?? false,
                          isUserAllowedTo,
                        }),
                }}
                revoke={{
                  enable: isDefined(enableRevoke) ? true : undefined,
                  errors:
                    enableRevoke === false
                      ? {
                          message: `This ${lastSegmentResourceTypeHumanReadable} cannot be revoked`,
                        }
                      : checkPermission({
                          resourceTypePlural,
                          operation: 'delete',
                          isProjectOwner: isOwner ?? false,
                          isUserAllowedTo,
                        }),
                }}
                navigateUrl={(action) => {
                  const isParentResourceAction = !(
                    [
                      'add',
                      'archive',
                      'edit',
                      'remove',
                      'unarchive',
                    ] as unknown as TypeGuardReadonlyArray<typeof action>
                  ).includes(action)
                  return path.join(
                    location.pathname,
                    isParentResourceAction
                      ? relativePathToResourceTypeDetails({
                          resourceTypePlural,
                          pathname: location.pathname,
                        })
                      : '',
                    action as string
                  )
                }}
                navigate={navigate}
                helpLink={buildHelpLinkFromUrl()}
                helpCenter={{
                  footer: import.meta.env.VITE_PRODUCT_FRUITS_WORKSPACE_ID ? (
                    <>
                      <Button
                        backgroundColor="#121126"
                        borderColor="#121126"
                        onClick={handleToggleHelpCenter}
                      >
                        Support
                      </Button>
                    </>
                  ) : null,
                  onClose: async () => await asyncClose(),
                }}
              />
            )}
          </NavContent>
        </Nav>
        <Suspense fallback={<LoadStarship />}>
          <ErrorBoundary FallbackComponent={BannerErrorBoundaryFallback}>
            <PageContainer>
              <BannerServiceUnavailable>
                <BannerNotFound>
                  <BannerServerError>{children}</BannerServerError>
                </BannerNotFound>
              </BannerServiceUnavailable>
              <BannerUpgradePlan />
            </PageContainer>
          </ErrorBoundary>
        </Suspense>
        <Footer>
          <Img
            src={getImageAssetURLFor('signature.svg')}
            alt="Made by Devopness"
          />
        </Footer>
      </GridPrivatePages>
      {showOrgSidebar && !isDesktop && <MobileSidebarDrawer />}
    </>
  )
}

export default PrivatePage
