import React, { useState } from 'react'

import { useParams } from '@reach/router'

import {
  ResourceCidrBlock,
  ResourceCommand,
  ResourceCurrentVersion,
  ResourceDirection,
  ResourceFrequency,
  ResourceIpAddress,
  ResourceName,
  ResourceProtocol,
  ResourceProvider,
  ResourceRegion,
  ResourceRepository,
  ResourceStack,
  getResourceId,
  getResourceProjectId,
  getResourceTeam,
} from './utils'
import { Alert } from 'src/components/Forms'
import { ResourceSummaryTable } from 'src/components/ResourceSummaryTable'
import type { NavigateCallbackProps } from 'src/components/ResourceSummaryTable/types'
import {
  resourceTypePluralToHumanReadablePlural,
  resourceTypePluralToSingular,
} from 'src/constants/resourceTypes'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import { getImageAssetURLFor } from 'src/helpers/assets'
import { useNotifications } from 'src/hooks/notification'
import { parseApiError } from 'src/hooks/useFormError'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'
import useLocation from 'src/hooks/useLocation'
import usePagination from 'src/hooks/usePagination'
import { useResourceList } from 'src/hooks/useResourceList'
import useTeamInvitation from 'src/services/hooks/teamInvitation'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { getResourceName } from 'src/utils/resourceType'
import { RESOURCE_SCHEMAS } from 'src/utils/resourceType/resourceSchemas'
import { Redirect } from 'src/utils/router-redirect'
import { textDefinitions } from 'src/utils/text-definitions'
import { formatDateTime } from 'src/utils/timeFormatters'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

const DEFAULT_EMPTY_TABLE_IMAGE = getImageAssetURLFor('applications_module.svg')

type ResourcesSummaryPageParams = Pick<
  RouteParams,
  'projectId' | 'environmentId' | 'resourceType' | 'teamId' | 'networkId'
>

const USER_EXCLUSIVE_RESOURCES = [
  'cloud-providers',
  'source-providers',
  'user-team-invitations',
] as const satisfies Array<keyof ReturnType<typeof useResourceList>>

const OWNER_EXCLUSIVE_RESOURCES = [
  'team-memberships',
  'roles',
  'members',
  'invitations',
  'teams',
] as const satisfies Array<keyof ReturnType<typeof useResourceList>>

function ResourcesSummary() {
  const { navigate } = useLocation()
  const {
    resourceType: resourceTypeParam,
    projectId,
    environmentId,
    teamId,
    networkId,
  } = useParams<ResourcesSummaryPageParams>()
  const resourceType =
    resourceTypeParam === 'invitations' &&
    location.pathname.startsWith('/profile')
      ? 'user-team-invitations'
      : resourceTypeParam
  const { pagination, currentPage, setPageCount } = usePagination()
  const resources = useResourceList({
    projectId: int(projectId),
    environmentId: int(environmentId),
    teamId: int(teamId),
    networkId: int(networkId),
    resourceType: resourceType ?? '',
    page: currentPage,
    options: {
      onSuccess: ({ pageCount }) => {
        setPageCount(pageCount)
      },
    },
  })
  const { data: isProjectOwner, isLoading: isLoadingIsProjectOwner } =
    useIsProjectOwner()
  const { notifySuccess } = useNotifications()
  const { isAccepting, accept } = useTeamInvitation()
  const [
    formError,
    setFormError,
  ] = useState<string | null>(null)

  const handleAcceptInvitation = (invitationId: string, projectId: string) => {
    if (isAccepting) return

    accept(
      invitationId,
      () => {
        notifySuccess('Invite accepted')
        navigate(
          joinPaths([
            '/',
            'projects',
            projectId as ':projectId',
            'environments',
          ])
        )
      },
      (error: any) => {
        if (error?.errors) {
          const parsedError = parseApiError(error)

          setFormError(parsedError.formError.apiMessage)
        } else {
          setFormError(String(error))
        }
      }
    )
  }

  if (
    !isDefined(resourceType) ||
    !isObjectKeyValidator(resources)(resourceType)
  )
    return (
      <Redirect
        to=".."
        alert={{
          type: 'error',
          message: `Unsupported resourceType "${resourceType}"`,
        }}
      />
    )

  if (
    !isLoadingIsProjectOwner &&
    OWNER_EXCLUSIVE_RESOURCES.includes(
      resourceType as (typeof OWNER_EXCLUSIVE_RESOURCES)[number]
    ) &&
    !isProjectOwner
  )
    return (
      <Redirect
        to=".."
        alert={{
          type: 'error',
          message: 'Project ownership required to access this page',
        }}
      />
    )

  const {
    data,
    pageCount,
    isLoading: isLoadingResource,
  } = resources[resourceType]
  const isLoading = USER_EXCLUSIVE_RESOURCES.includes(
    resourceType as (typeof USER_EXCLUSIVE_RESOURCES)[number]
  )
    ? isLoadingResource
    : isLoadingIsProjectOwner || isLoadingResource

  const basePath = location.pathname as
    | `/projects/:projectId/${'teams' | 'roles'}`
    | `/projects/:projectId/environments/:environmentId/${Exclude<ResourceTypePlural, 'ssl-certificates' | 'subnets'>}`
  const navigateCallback: NavigateCallbackProps = (action, rowData) => {
    if (action === 'accept') {
      if (!isDefined(rowData.id) && !isDefined(rowData.projectId)) return

      handleAcceptInvitation(String(rowData.id), String(rowData.projectId))
      return
    }

    const actionPathMapper = {
      deploy: joinPaths([
        basePath,
        String(rowData.id) as ':resourceId',
        'run-pipeline',
      ]),
      remove: joinPaths([
        basePath,
        String(rowData.id) as ':resourceId',
        'remove',
      ]),
    } as const satisfies {
      [key in typeof action]?: string
    }

    if (!isObjectKeyValidator(actionPathMapper)(action)) return

    navigate(actionPathMapper[action], {
      state: {
        [resourceTypePluralToSingular[resourceType]]: JSON.stringify(
          tableData.find(({ id }) => rowData.id === id)
        ),
      },
    })
  }

  const tableData = data.map((fields) => {
    const name = ResourceName({
      resourceType,
      name: getResourceName(fields),
      detailsPageUrl: joinPaths([
        basePath,
        String(getResourceId(fields)) as ':resourceId',
      ]),
    })

    return {
      ...fields,
      id: getResourceId(fields),
      projectId: getResourceProjectId(fields),
      name,
      hostname: name,
      stack: ResourceStack(fields),
      current_version: ResourceCurrentVersion(fields),
      repository: ResourceRepository(fields),
      provider: ResourceProvider(fields),
      command: ResourceCommand(fields),
      region: ResourceRegion(fields),
      region_zone: ResourceRegion(fields),
      cidr_block: ResourceCidrBlock(fields),
      ip_address: ResourceIpAddress(fields),
      protocol: ResourceProtocol(fields),
      email: 'user' in fields ? fields.user?.email : undefined,
      status:
        'status_human_readable' in fields
          ? fields.status_human_readable
          : undefined,
      // TODO: enable this after pipeline support is added
      // operation_type: 'operation_human_readable' in fields ? fields.operation_human_readable : undefined,
      direction: ResourceDirection(fields),
      project_name: 'project' in fields ? fields.project?.name : undefined,
      team_name: getResourceTeam(fields),
      role: 'role' in fields ? fields.role?.name : undefined,
      frequency: ResourceFrequency(fields),
      created_at: formatDateTime(fields.created_at),
      updated_at: formatDateTime(fields.updated_at),
    }
  })

  return (
    <>
      {formError && (
        <Alert
          type="error"
          alertDescription={formError}
        />
      )}
      <ResourceSummaryTable
        data={tableData}
        isLoading={isLoading}
        pageCount={pageCount}
        pagination={pagination}
        navigateCallback={navigateCallback}
        emptyTableImage={DEFAULT_EMPTY_TABLE_IMAGE}
        disabledDeployTooltipMessage={textDefinitions.deploy.button.disabledTooltip(
          resourceTypePluralToHumanReadablePlural[resourceType]
        )}
        schema={RESOURCE_SCHEMAS[resourceType]}
        actions={{
          deploy: isDefined(environmentId),
          accept: resourceType === 'user-team-invitations' ? true : undefined,
          remove: resourceType === 'team-memberships' ? true : undefined,
        }}
      />
    </>
  )
}

export { ResourcesSummary }
