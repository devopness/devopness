import { useEffect } from 'react'

import type { SdkModels } from '@devopness/sdk-js'

import type {
  BreadcrumbsStyleType,
  Route} from '.';
import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo
} from '.'
import type { HistoryLocationProps } from '../useLocation'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params as ReducerParams } from 'src/redux/routes/reducer'
import useProject from 'src/services/hooks/project'
import { useTeam } from 'src/services/hooks/team/team'
import { useTeamMember } from 'src/services/hooks/teamMember/teamMember'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+[/]?$',
]

export interface Params extends ReducerParams {
  projectId?: string
  teamId?: string
  teamMemberId?: string
}

interface GetStaticData {
  navigateBasePath: string
  breadcrumbsStyle: BreadcrumbsStyleType
  isProjectOwner: boolean
  profileBreadcrumb?: CrumbProps
}

interface BreadcrumbList {
  regex: string
  data(
    data: GetStaticData,
    project: SdkModels.Project,
    team: SdkModels.Team,
    teamMember: SdkModels.Member
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  team: SdkModels.Team,
  profileId: number | undefined
): GetStaticData => {
  const isProjectOwner =
    !!profileId && project.created_by_user?.id === profileId
  const navigateBasePath = `/projects/${project.id}/teams/${team?.id}/members`
  const breadcrumbsStyle = {
    borderColor: getColor('teams'),
    backgroundColor: getColor('lightTeams'),
  }
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  return {
    navigateBasePath,
    breadcrumbsStyle,
    isProjectOwner,
    profileBreadcrumb,
  }
}

const getTeamMemberBreadcrumb = (): BreadcrumbList[] => [
    {
      regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+/remove[/]?$',
      data: (data, project, team, teamMember) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.profileBreadcrumb!,
            {
              label: project.name,
              onClick: navigateTo(`/projects/${project.id}`),
              list: [],
              badge: {
                bgColor: getMiniCardBackground(project.id),
              },
            },
            {
              label: team.name,
              onClick: navigateTo(`${data.navigateBasePath}`),
              list: [],
              icon: {
                name: 'mdGroup',
                bgColor: getColor('teams'),
              },
            },
          ],
          subcrumbs: [
            {
              label: teamMember.user.name,
              list: data.isProjectOwner
                ? [
                    {
                      label: 'All members',
                      onClick: navigateTo(`${data.navigateBasePath}`),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add member',
                      onClick: navigateTo(`${data.navigateBasePath}/add`),
                    },
                  ]
                : [],
              link: { url: data.navigateBasePath },
            },
            {
              label: 'Remove',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+[/]?$',
      data: (data, project, team, teamMember) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/members/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            data.profileBreadcrumb!,
            {
              label: project.name,
              onClick: navigateTo(`/projects/${project.id}`),
              list: [],
              badge: {
                bgColor: getMiniCardBackground(project.id),
              },
            },
            {
              label: team.name,
              onClick: navigateTo(`${data.navigateBasePath}`),
              list: [],
              icon: {
                name: 'mdGroup',
                bgColor: getColor('teams'),
              },
            },
          ],
          subcrumbs: [
            {
              label: teamMember.user.name,
              list: data.isProjectOwner
                ? [
                    {
                      label: 'All members',
                      onClick: navigateTo(`${data.navigateBasePath}`),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add member',
                      onClick: navigateTo(`${data.navigateBasePath}/add`),
                    },
                  ]
                : [],
            },
          ],
          submenuButtons: [
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              tooltip: { value: 'More' },
              hideDropdownIcon: true,
              icon: 'more',
              list: [
                {
                  label: 'Remove',
                  onClick: data.isProjectOwner
                    ? navigateTo(
                        `${data.navigateBasePath}/${teamMember?.user.id}/remove`
                      )
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !data.isProjectOwner,
                  color: Colors.failed,
                },
              ],
            },
          ],
        },
      }),
    },
  ]

export const useTeamMemberBreadcrumb = (
  { projectId, teamId, teamMemberId, resourceId, collectionId }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { setBreadcrumb } = useBreadcrumb()
  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { team } = useTeam(int(teamId || collectionId), breadcrumbFetchOptions)
  const { teamMember } = useTeamMember(
    int(teamId || collectionId),
    int(teamMemberId || resourceId),
    breadcrumbFetchOptions
  )

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && team && teamMember && isCurrentRoute) {
      const routeOptions = getTeamMemberBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList
      const genericData = getStaticData(project, team, profile?.id)

      setBreadcrumb({
        ...currentOptions.data(genericData, project, team, teamMember),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    projectId,
    teamId,
    teamMemberId,
    profile,
    location.pathname,
    project,
    team,
    teamMember,
  ])

  return {}
}
