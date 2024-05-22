import type { PropsWithChildren } from 'react'
import React, { Suspense, useEffect } from 'react'

import { useStaticResourceType } from '@hooks/static'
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
import { formatResourceTypePluralToHumanReadable } from 'src/constants/resourceTypes'
import { Analytics } from 'src/helpers/Analytics'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { buildHelpLinkFromUrl } from 'src/helpers/pageHelpUrl'
import {
  getLastResourceTypeFromUrl,
  getResourceTypeFromUrl,
} from 'src/helpers/resourceType'
import { useBreadcrumb } from 'src/hooks/useBreadcrumbGeneration'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import type { Operation } from 'src/hooks/useUserPermissions'
import { useUserPermissions } from 'src/hooks/useUserPermissions'
import { useBreadcrumb as useBreadcrumbFromRedux } from 'src/redux/breadcrumb'
import { useRoutes } from 'src/redux/routes'
import { useResourceActions } from 'src/services/hooks/resourceActions'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

interface PrivatePageProps {}

function checkPermission({
  resourceType,
  operation,
  isProjectOwner,
  isUserAllowedTo,
}: {
  resourceType: ReturnType<typeof getResourceTypeFromUrl>
  operation: Extract<Operation, 'create' | 'update' | 'delete'>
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
    'team',
  ] as const satisfies Array<ResourceTypeFromUrl>

  if (
    (
      OWNER_EXCLUSIVE_RESOURCES as unknown as TypeGuardReadonlyArray<
        (typeof OWNER_EXCLUSIVE_RESOURCES)[number]
      >
    ).includes(resourceType)
  ) {
    if (isProjectOwner) return undefined
    // All users can create projects
    if (resourceType === 'project' && operation === 'create') return undefined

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

/**
 * List of operations that should not be included in ACTIONS dropdown menu
 */
const IGNORED_OPERATIONS_ACTIONS_MENU = [
  'custom',
  'deploy',
  'delete',
  'provision',
  'check_provisioned',
  'setup',
] satisfies Operation[] as unknown as TypeGuardReadonlyArray<Operation>

function PrivatePage({ children }: PropsWithChildren<PrivatePageProps>) {
  const navigate = useNavigate()
  const {
    routes: { params },
  } = useRoutes()
  const resourceId = params?.serverId ?? params?.serviceId ?? params?.resourceId
  const resourceType = getResourceTypeFromUrl(location.pathname)
  const resourceTypePlural = isDefined(resourceType) ? `${resourceType}s` : ''
  const actionCallback = useResourceActions({
    resourceTypePlural,
    resourceId,
    environmentId: params?.environmentId,
  })
  const { data: isProjectOwner } = useIsProjectOwner()
  const { asyncClose, close, isOpened, open } = useHelpCenter()
  const { isUserAllowedTo } = useUserPermissions({
    shouldFetch: isDefined(params?.environmentId),
  })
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
    ...submenuButtons
  } = currentBreadcrumb.meta.submenu ?? {}
  const lastSegmentResourceTypePlural = getLastResourceTypeFromUrl(
    location.pathname
  )
  const lastSegmentResourceTypeHumanReadable = isDefined(
    lastSegmentResourceTypePlural
  )
    ? (formatResourceTypePluralToHumanReadable(
        lastSegmentResourceTypePlural
      ).toLowerCase() as Lowercase<
        ReturnType<
          typeof formatResourceTypePluralToHumanReadable<
            typeof lastSegmentResourceTypePlural
          >
        >
      >)
    : ''
  const isLoading = reduxBreadcrumb.isLoading || reduxBreadcrumb.isValidating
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
          steps={{ enable: !!submenuButtons.steps }}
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
              // only show actions (start, stop, ...) in resource details page
              resourceTypePlural === lastSegmentResourceTypePlural &&
              isDefined(resourceId)
                ? supportedOperations.map(
                    ({ operation, operation_human_readable: label }) => ({
                      label,
                      onClick: () => actionCallback(operation ?? ''),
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
              resourceType,
              operation: 'create',
              isUserAllowedTo,
              isProjectOwner,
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
                      : resourceType === 'environment' && !isProjectOwner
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
                ? {
                    message: `This ${lastSegmentResourceTypeHumanReadable} cannot be removed`,
                  }
                : checkPermission({
                    resourceType,
                    operation: 'delete',
                    isProjectOwner,
                    isUserAllowedTo,
                  }),
          }}
          navigateUrl={(action) => {
            /**
             * Join this relative path with location.pathname
             * to create ResourceType Details path
             *
             * Extracts the path segments after the
             * resourceType from pathname and replace
             * every segment with '..'
             *
             * e.g: '.../applications/123/pipelines/123/steps'
             * relativePathToResourceTypeDetails = '../../..'
             */
            const relativePathToResourceTypeDetails =
              (isDefined(resourceType) &&
                location.pathname
                  .split(resourceType)
                  .at(1)
                  ?.split('/')
                  .slice(2)
                  .filter(Boolean)
                  .fill('..')
                  .join('/')) ||
              ''
            const pathname = action === 'deploy' ? 'run-pipeline' : action
            return path.join(
              location.pathname,
              // use resource path only on deploy navigations
              pathname === 'run-pipeline'
                ? relativePathToResourceTypeDetails
                : '',
              pathname
            )
          }}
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
