'use client'

import path from 'path'
import type { PropsWithChildren } from 'react'
import { Suspense, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useStaticResourceType } from '@hooks/static'
import { ErrorBoundary } from 'react-error-boundary'
import Button from 'src/app/_components/Button'
import LoadStarship from 'src/app/_components/LoadStarship'
import BreadCrumbs from 'src/components/BreadCrumbs'
import { ImageThemes } from 'src/components/BreadCrumbs/CrumbImage'
import Header from 'src/components/Header'
import { useHelpCenter } from 'src/components/HelpCenter'
import Submenu from 'src/components/SubMenu'
import { IGNORED_OPERATIONS_ACTIONS_MENU } from 'src/constants/action'
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import { useBreadcrumb as useBreadcrumbFromContext } from 'src/context/breadcrumb.context'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { formatTextToSingular } from 'src/helpers/format'
import { buildHelpLinkFromUrl } from 'src/helpers/pageHelpUrl'
import { relativePathToResourceTypeDetails } from 'src/helpers/relativePathToResourceTypeDetails'
import {
  getLastResourceTypeFromUrl,
  getResourceTypePluralFromUrl,
} from 'src/helpers/resourceType'
import { useAppRouterBreadcrumb } from 'src/hooks/useBreadcrumbGeneration'
import { useIsInvalidProjectSlug } from 'src/hooks/useIsInvalidProjectSlug'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import type { Operation } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { BannerErrorBoundary } from 'src/router/templates/BannerErrorBoundary'
import { BannerNotFound } from 'src/router/templates/BannerNotFound'
import { BannerServerError } from 'src/router/templates/BannerServerError'
import { BannerUpgradePlan } from 'src/router/templates/BannerUpgradePlan'
import {
  AvatarContainer,
  Footer,
  GridPrivatePages,
  Img,
  Nav,
  PageContainer,
} from 'src/router/templates/styled'
import Avatar from 'src/router/wrappers/RouterNavigate/Avatar'
import { useActions } from 'src/services/hooks/actions'
import { useUser } from 'src/services/hooks/user/user'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'
import { mutate } from 'swr'

interface PrivatePageProps {}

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

  const SUB_RESOURCES = {
    subnets: 'networks',
  } satisfies { [key in ResourceTypeFromUrl]?: ResourceTypeFromUrl }

  const resourceType = formatTextToSingular(
    SUB_RESOURCES[resourceTypePlural as keyof typeof SUB_RESOURCES] ??
      resourceTypePlural
  )

  if (!isUserAllowedTo(`${resourceType}:${operation}`)) {
    return {
      message: 'Only users with required permissions can manage.',
    }
  }

  return undefined
}

export default function PrivatePageLayout({
  children,
}: PropsWithChildren<PrivatePageProps>) {
  const router = useRouter()
  const params = useParams()
  const resourceId = params?.serverId ?? params?.serviceId ?? params?.resourceId
  const resourceTypePlural = getResourceTypePluralFromUrl(location.pathname)
  const { data: isProjectOwner } = useIsProjectOwner()
  const { data: isInvalidProjectSlug } = useIsInvalidProjectSlug()
  const { asyncClose, close, isOpened, open } = useHelpCenter()
  const { isUserAllowedTo } = useUserPermissions({
    shouldFetch: isDefined(params?.environmentId),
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
  const { data: hookBreadcrumb } = useAppRouterBreadcrumb()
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

    return () => {}
  }, [])

  useEffect(() => {
    if (!user && !isValidating) {
      // If user data isn't available on the first try and no request is currently happening,
      // we ask SWR to re-fetch the data by passing the 'users/current' key.
      // This is the key tied to the useUser hook’s fetcher, so calling mutate with it
      // tells SWR to try again to get the current user info.
      mutate('users/current')
    }

    return () => {}
  }, [
    user,
    isValidating,
  ])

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
          /*
           * Temporary fix until all this route is migrated to Next.js App Router
           * TODO: update this to use Next.js 'useRouter' imported from 'next/navigation'
           * when migration is complete.
           * Implementation exemple:
           *   const router = useRouter()
           *   replace "location.assign('/projects/')" with "router.push('/projects/')"
           */
          imageOnClick={() => {
            // router.push('/projects/')
            location.assign('/projects/')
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
          usingLegacyWebapp={false}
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
            operations:
              isDefined(resourceId) && supportedOperations.length > 0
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
