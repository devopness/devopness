import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

import {
  breadcrumbFetchOptions,
  BreadcrumbsStyleType,
  getProfileBreadcrumb,
  navigateTo,
  Route,
} from '.'
import { HistoryLocationProps } from '../useLocation'
import { useUI } from 'src/app/redux/ui'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { DropdownOption } from 'src/components/Dropdown'
import { SubMenuButtonProps, SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useProject from 'src/services/hooks/project'
import useTeam from 'src/services/hooks/team'

const ROUTES = [
  '/projects/[0-9]+/teams[/]?$',
  '/projects/[0-9]+/teams/add[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbTeams: CrumbProps[]
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
  ownerActions: DropdownOption[]
  submenuButtons: SubMenuButtonProps
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticData,
    teamId: string | undefined,
    team: SdkModels.Team,
    setDeleteDialog: (open: boolean) => void
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  profileId: number,
  teamId: number
): GetStaticData => {
  const isProjectOwner = project.created_by_user?.id === profileId
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const navigateBasePath = `/projects/${project.id}/teams`
  const breadcrumbsStyle = {
    borderColor: getColor('teams'),
    backgroundColor: getColor('lightTeams'),
  }
  const ownerActions = [
    {
      label: 'All members',
      onClick: navigateTo(`${navigateBasePath}/${teamId}/members`),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Add member',
      onClick: navigateTo(`${navigateBasePath}/${teamId}/members/add`),
    },
  ]

  const submenuButtons = {
    label: 'ADD TEAM',
    backgroundColor: getColor('teams'),
    borderColor: getColor('teams'),
    typeAction: SubMenuButtonType.Link,
    onClick: navigateTo(`${navigateBasePath}/add/`),
    disabled: !isProjectOwner,
    title: isProjectOwner
      ? ''
      : 'Only the owner of the project can manage teams',
  }
  const breadcrumbTeams: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: project.name,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${project.id}/`)
        : navigateTo(`${navigateBasePath}/`),
      list: [],
    },
  ]

  return {
    navigateBasePath,
    breadcrumbTeams,
    breadcrumbsStyle,
    isProjectOwner,
    ownerActions,
    submenuButtons,
  }
}

const getTeamsBreadcrumb = (team: SdkModels.Team): BreadcrumbList[] => {
  return [
    {
      regex: '/projects/[0-9]+/teams[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/teams[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: 'Teams',
              onClick: () => {},
              list: [],
              icon: {
                name: 'mdGroup',
                bgColor: getColor('teams'),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All teams',
              list: data.isProjectOwner ? data.ownerActions : [],
            },
          ],
          submenuButtons: [data.submenuButtons],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/teams/add[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/teams/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: 'Teams',
              onClick: () => {},
              list: [],
              icon: {
                name: 'mdGroup',
                bgColor: getColor('teams'),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All teams',
              list: [],
              onClick: navigateTo(`${data.navigateBasePath}/`),
            },
            {
              label: 'Add',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
      data: (data) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: team.name,
              onClick: () => {},
              list: [],
              icon: {
                name: 'mdGroup',
                bgColor: getColor('teams'),
              },
            },
          ],
          subcrumbs: [
            {
              label: team.name,
              list: data.isProjectOwner ? data.ownerActions : [],
              onClick: navigateTo(`${data.navigateBasePath}/${team.id}`),
            },
            {
              label: 'Edit',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useTeamBreadcrumb = (
  { projectId, teamId }: Params,
  profile: SdkModels.User,
  location: HistoryLocationProps
) => {
  const { project } = useProject(projectId, breadcrumbFetchOptions)
  const { team } = useTeam(Number(teamId), breadcrumbFetchOptions)
  const { setDeleteDialog } = useUI()
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute) {
      const routeOptions = getTeamsBreadcrumb(team?.data)
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(
        project.data,
        profile.id,
        Number(teamId)
      )

      setBreadcrumb({
        ...currentOptions.data(
          genericData,
          projectId,
          project,
          setDeleteDialog
        ),
        path: location.pathname,
      })
    }
  }, [project, profile?.id, projectId, location])

  return {}
}
