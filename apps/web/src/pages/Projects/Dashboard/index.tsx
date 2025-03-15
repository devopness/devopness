import React, { useMemo } from 'react'

import { useParams } from '@reach/router'

import Card from 'src/components/Card'
import CardContainer from 'src/components/Container/Card'
import type {
  DevopnessResourceTypePlural,
  ResourceType,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import {
  resourceTypeToBackgroundColor,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import type { RouteParams } from 'src/constants/routes'
import iconLoader from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'
import { getColor } from 'src/helpers/theme'
import useIsProjectOwner from 'src/hooks/useIsProjectOwner'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { Redirect } from 'src/utils/router-redirect'
import { CardLoadEffectGenerator } from 'src/helpers/loadEffectGenerator'

type ProjectDashboardParams = Pick<RouteParams, 'projectId'>

const ICON_SIZE = 16

type CardListProps = {
  data: (Pick<
    React.ComponentPropsWithoutRef<typeof Card>,
    'viewUrl' | 'actionButtonUrl' | 'icon'
  > & {
    label: string
    color: Color
    backgroundColor: Color
    indicator: number
  })[]
  isLoading: boolean
  isError: boolean
}

function CardList({
  data,
  isLoading: isLoadingCount,
  isError: isErrorCount,
}: CardListProps) {
  const indicatorElement = isLoadingCount
    ? iconLoader('loading', ICON_SIZE, getColor('gray.600'))
    : isErrorCount
      ? iconLoader('error', ICON_SIZE, getColor('red.500'))
      : undefined

  return (
    <React.Fragment>
      {data.map(
        ({
          label,
          color: colorName,
          backgroundColor: backgroundColorName,
          indicator,
          ...props
        }) => (
          <Card
            id={`module_card_${label}`}
            key={label}
            title={label}
            avatarWrapperBackgroundColor={getColor(colorName)}
            headerBackgroundColor={getColor(backgroundColorName)}
            headerBorderBottomColor={getColor(colorName)}
            showIndicator
            showViewButton
            showActionButton
            indicator={indicatorElement ?? indicator}
            actionButton="add"
            hideSubtitle
            {...props}
          />
        )
      )}
    </React.Fragment>
  )
}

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
        }) => ({
          label: resource_type_human_readable_plural,
          color: resourceTypeToColor[resource_type as ResourceType],
          backgroundColor:
            resourceTypeToBackgroundColor[resource_type as ResourceType],
          icon: resourceTypeToIcon[resource_type as ResourceType],
          actionButtonUrl: joinPaths([
            basePath,
            resource_type_plural as ResourceTypePlural,
            'add',
          ]),
          viewUrl: joinPaths([
            basePath,
            resource_type_plural as ResourceTypePlural,
          ]),
          indicator: summary.count,
        })
      ),
    [
      basePath,
      project,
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

  if (!modulesData) {
    return <CardLoadEffectGenerator numberOfCards={3} />
  }

  return (
    <CardContainer>
      <CardList
        data={modulesData}
        isLoading={isLoadingProject}
        isError={isErrorProject}
      />
    </CardContainer>
  )
}

export { CardList, ProjectDashboard }
