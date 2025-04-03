import React, { useMemo } from 'react'

import { useParams } from '@reach/router'

import type {
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'
import type { CardListProps } from 'src/pages/Projects/Dashboard/CardList'
import { CardContent, CardList } from 'src/pages/Projects/Dashboard/CardList'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'

type ProjectDashboardParams = Pick<RouteParams, 'projectId'>

function ProjectDashboard() {
  const { projectId } = useParams<ProjectDashboardParams>()
  const {
    data: project,
    isLoading: isLoadingProject,
    isError: isErrorProject,
  } = useProject(int(projectId))
  const {
    data: isProjectOwner,
    isLoading: isLoadingIsProjectOwner,
    isError: isErrorIsProjectOwner,
  } = useIsProjectOwner()
  const basePath = location.pathname as '/projects/:projectId'

  const modulesData = useMemo(
    () =>
      project?.resource_summary?.map(
        ({
          resource_type,
          resource_type_plural,
          resource_type_human_readable_plural,
          summary,
        }) =>
          ({
            backgroundColor:
              resourceTypeToBackgroundColor[resource_type as ResourceType],
            children: (
              <CardContent
                basePath={joinPaths([
                  basePath,
                  resource_type_plural as ResourceTypePlural,
                ])}
                parentResourceId={projectId}
                resourceTypePlural={resource_type_plural as ResourceTypePlural}
              />
            ),
            color: resourceTypeToColor[resource_type as ResourceType],
            footer: [
              {
                label: {
                  content: 'view all',
                  style: {
                    fontSize: '0.813rem',
                  },
                },
                url: {
                  target: '_self',
                  to: joinPaths([
                    basePath,
                    resource_type_plural as ResourceTypePlural,
                  ]),
                },
              },
            ],
            icon: resourceTypeToIcon[resource_type as ResourceType],
            indicator: summary.count,
            label: resource_type_human_readable_plural,
            url: {
              target: '_self',
              to: joinPaths([
                basePath,
                resource_type_plural as ResourceTypePlural,
              ]),
            },
          }) satisfies CardListProps['data'][number]
      ) ?? [],
    [
      basePath,
      project,
      projectId,
    ]
  )

  if (!isLoadingIsProjectOwner && !isErrorIsProjectOwner && !isProjectOwner) {
    return (
      <Redirect
        to={joinPaths([
          basePath,
          'environments',
        ])}
      />
    )
  }

  return (
    <CardList
      data={modulesData}
      isLoading={isLoadingProject}
      isError={isErrorProject}
      loadingCardsCount={3}
    />
  )
}

export { ProjectDashboard }
