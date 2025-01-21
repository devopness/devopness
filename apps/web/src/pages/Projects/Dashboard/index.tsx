import React, { useMemo } from 'react'

import { useParams } from '@reach/router'

import Card from 'src/components/Card'
import CardContainer from 'src/components/Container/Card'
import type { DevopnessResourceTypePlural } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToSingular,
  resourceTypePluralToHumanReadablePlural,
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
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

type ProjectDashboardParams = Pick<RouteParams, 'projectId'>

const PROJECT_MODULES = [
  'environments',
  'teams',
  'roles',
] as const satisfies DevopnessResourceTypePlural[]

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
      PROJECT_MODULES.map((moduleName) => ({
        label: resourceTypePluralToHumanReadablePlural[moduleName],
        color:
          resourceTypeToColor[formatResourceTypePluralToSingular(moduleName)],
        backgroundColor:
          resourceTypeToBackgroundColor[
            formatResourceTypePluralToSingular(moduleName)
          ],
        icon: resourceTypeToIcon[
          formatResourceTypePluralToSingular(moduleName)
        ],
        actionButtonUrl: joinPaths([
          basePath,
          moduleName,
          'add',
        ]),
        viewUrl: joinPaths([
          basePath,
          moduleName,
        ]),
        indicator:
          isDefined(project) && isObjectKeyValidator(project)(moduleName)
            ? project[moduleName].length
            : 0,
      })),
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
