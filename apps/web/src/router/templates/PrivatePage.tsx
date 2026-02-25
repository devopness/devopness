import path from 'path'
import type { PropsWithChildren } from 'react'
import { Suspense, useEffect } from 'react'
import { Button, LoadStarship } from '@devopness/ui-react'
import { useStaticResourceType } from '@hooks/static'
import { useNavigate, useParams } from '@tanstack/react-router'
import { ErrorBoundary } from 'react-error-boundary'
import BreadCrumbs from 'src/components/BreadCrumbs'
import { ImageThemes } from 'src/components/BreadCrumbs/CrumbImage'
import { useHelpCenter } from 'src/components/HelpCenter'
import Submenu from 'src/components/SubMenu'
import { IGNORED_OPERATIONS_ACTIONS_MENU } from 'src/constants/action'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { useBreadcrumb as useBreadcrumbFromContext } from 'src/context/breadcrumb.context'
import { useRoutes } from 'src/context/routes.context'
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
import { useIsInvalidProjectSlug } from 'src/hooks/useIsInvalidProjectSlug'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import type { Operation } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useActions } from 'src/services/hooks/actions'
import { useUser } from 'src/services/hooks/user/user'
import int from 'src/utils/int'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'
import { mutate } from 'swr'

import Header from '../../components/Header'
import Avatar from '../wrappers/RouterNavigate/Avatar'
import { BannerErrorBoundary } from './BannerErrorBoundary'
import { BannerNotFound } from './BannerNotFound'
import { BannerServerError } from './BannerServerError'
import { BannerUpgradePlan } from './BannerUpgradePlan'
import {
  AvatarContainer,
  Footer,
  GridPrivatePages,
  Img,
  Nav,
  PageContainer,
} from './styled'

interface PrivatePageProps {
  useLegacyNavigation: boolean
}

function checkPermission({
  resourceTypePlural,
  operation,
  isProjectOwner,
  isUserAllowedTo,
  isInvalidProjectSlug,
}: {
  resourceTypePlural: ReturnType<typeof getResourceTypePluralFromUrl>
  operation: Extract<Operation, 'create' | 'update' | 'delete'>
  isProjectOwner: NonNullable<ReturnType<typeof useIsProjectOwner>['data']>
  isInvalidProjectSlug: NonNullable<
    ReturnType<typeof useIsInvalidProjectSlug>['data']
  >
  isUserAllowedTo: ReturnType<typeof useUserPermissions>['isUserAllowedTo']
}) {
  if (!isDefined(resourceTypePlural)) return undefined

  type ResourceTypeFromUrl = NonNullable<
    ReturnType<typeof getResourceTypePluralFromUrl>
  >

  const OWNER_EXCLUSIVE_RESOURCES = [
    'projects',
    'environments',
    'team-memberships',
    'roles',
    'members',
    'teams',
    'api-tokens',
    'personal-access-tokens',
  ] as const satisfies Array<ResourceTypeFromUrl>

  if (
    (
      OWNER_EXCLUSIVE_RESOURCES as unknown as TypeGuardReadonlyArray<
        (typeof OWNER_EXCLUSIVE_RESOURCES)[number]
      >
    ).includes(resourceTypePlural)
  ) {
    if (isProjectOwner) return undefined

    // All users can create projects except if the owner slug is invalid
    if (
      resourceTypePlural === 'projects' &&
      operation === 'create' &&
      !isInvalidProjectSlug
    )
      return undefined

    // All users can manage tokens
    if (
      resourceTypePlural === 'api-tokens' ||
      resourceTypePlural === 'personal-access-tokens'
    )
      return undefined

    return {
      message: 'Only the owner of the project can manage.',
    }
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

function PrivatePage({
  children,
  useLegacyNavigation,
}: PropsWithChildren<PrivatePageProps>) {
  const navigate = useNavigate()
  const {
    routes: { params: legacyParams },
  } = useRoutes()

  // For TanStack Router, extract params directly
  const tanstackParams = useParams({ strict: false })

  // Use TanStack params when not using legacy navigation, otherwise fall back to legacy params
  const params = useLegacyNavigation
    ? legacyParams
    : ({
        projectId: tanstackParams.projectId,
        environmentId: tanstackParams.environmentId,
        teamId: tanstackParams.teamId,
        // Extract migrated resource IDs from TanStack params
        applicationId: tanstackParams.applicationId,
        credentialId: tanstackParams.credentialId,
        cronJobId: tanstackParams.cronJobId,
        daemonId: tanstackParams.daemonId,
        networkId: tanstackParams.networkId,
        networkRuleId: tanstackParams.networkRuleId,
        pipelineId: (tanstackParams as Record<string, string | undefined>)
          .pipelineId,
        serverId: tanstackParams.serverId,
        subnetId: tanstackParams.subnetId,
        serviceId: tanstackParams.serviceId,
        sshKeyId: tanstackParams.sshKeyId,
        sslCertificateId: tanstackParams.sslCertificateId,
        virtualHostId: tanstackParams.virtualHostId,
        // TanStack routes don't have these params for now.
        // Until these resource routes are migrated to TanStack Router, fall back to undefined
        // TODO: update/remove this when each of these resource types are migrated to TanStack Router
        resourceId: undefined,
      } as RouteParams)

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
    params?.virtualHostId ??
    params?.resourceId
  const resourceTypePlural = getResourceTypePluralFromUrl(location.pathname)
  const projectId = int(params?.projectId)
  const { data: isProjectOwner } = useIsProjectOwner(projectId)
  const { data: isInvalidProjectSlug } = useIsInvalidProjectSlug()
  const { asyncClose, close, isOpened, open } = useHelpCenter()
  const { isUserAllowedTo } = useUserPermissions({
    shouldFetch: isDefined(params?.environmentId),
    environmentId: params?.environmentId,
  })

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
  const { data: hookBreadcrumb } = useBreadcrumb(useLegacyNavigation)
  const currentBreadcrumb = hookBreadcrumb || contextBreadcrumb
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
    contextBreadcrumb.isLoading || contextBreadcrumb.isValidating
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
    <GridPrivatePages>
      <Nav>
        <BreadCrumbs
          isLoading={isLoading}
          backgroundColor={
            currentBreadcrumb.meta.breadcrumbsStyle.backgroundColor
          }
          navigateCrumbs={currentBreadcrumb.meta.breadcrumbs}
          animationHideAndResizeImage={
            currentBreadcrumb.meta.breadcrumbs.length > 1
          }
          theme={ImageThemes.Purple}
          imageOnClick={() => {
            // TODO: update this function call after migration is finished
            // to use the correct navigate method
            // navigate({ to: '/profile/personal-access-tokens' })
            navigate({ to: '/projects' })
          }}
        />
        <AvatarContainer>
          <Avatar />
        </AvatarContainer>
        <Header
          currentCrumb={
            currentBreadcrumb.meta.breadcrumbs[
              currentBreadcrumb.meta.breadcrumbs.length - 1
            ]
          }
          colorTheme={currentBreadcrumb.meta.breadcrumbsStyle.borderColor}
        />
        <Submenu
          usingLegacyWebapp
          navigateCrumbs={currentBreadcrumb.meta.subcrumbs}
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
            resourceTypeHumanReadable: lastSegmentResourceTypeHumanReadable,
            errors: checkPermission({
              resourceTypePlural,
              operation: 'create',
              isUserAllowedTo,
              isProjectOwner,
              isInvalidProjectSlug,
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
                      : resourceTypePlural === 'environments' && !isProjectOwner
                        ? {
                            message:
                              'Only the owner of the project can manage.',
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
                    isUserAllowedTo,
                    isProjectOwner,
                    isInvalidProjectSlug,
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
                    isProjectOwner,
                    isUserAllowedTo,
                    isInvalidProjectSlug,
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
                    isProjectOwner,
                    isUserAllowedTo,
                    isInvalidProjectSlug,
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
            footer: process.env.NEXT_PUBLIC_PRODUCT_FRUITS_WORKSPACE_ID ? (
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
      </Nav>
      <Suspense fallback={<LoadStarship />}>
        <ErrorBoundary fallback={<BannerErrorBoundary />}>
          <PageContainer>
            <BannerServerError>
              <BannerNotFound>
                <BannerUpgradePlan />
                {children}
              </BannerNotFound>
            </BannerServerError>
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
  )
}

export default PrivatePage
