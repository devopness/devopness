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
import { ButtonType } from 'src/components/Button'
import { DropdownOption } from 'src/components/Dropdown'
import { SubMenuButtonProps, SubMenuButtonType } from 'src/components/SubMenu'
import iconLoader from 'src/helpers/iconLoader'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useProject from 'src/services/hooks/project'
import useTeam from 'src/services/hooks/team'

const ROUTES = [
  '/projects/[0-9]+/teams[/]?$',
  '/projects/[0-9]+/teams/add[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members/add[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/members/invitations[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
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
    team: SdkModels.Team,
    setDeleteDialog: (open: boolean) => void
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  profileId: number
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
      label: 'All teams',
      onClick: navigateTo(`${navigateBasePath}/`),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Add team',
      onClick: navigateTo(`${navigateBasePath}/add`),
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

const getTeamsBreadcrumb = (): BreadcrumbList[] => {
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
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: team?.name,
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
              label: team?.name,
              list: data.isProjectOwner
                ? [
                    {
                      label: 'All members',
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${team?.id}/members`
                      ),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add member',
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${team?.id}/members/add`
                      ),
                    },
                  ]
                : [],
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members`
              ),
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
    {
      regex: '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: team?.name,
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
              label: team?.name,
              list: data.isProjectOwner
                ? [
                    {
                      label: 'All members',
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${team?.id}/members`
                      ),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add member',
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${team?.id}/members/add`
                      ),
                    },
                  ]
                : [],
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members`
              ),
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
      regex: '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/members[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: team?.name,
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
              label: 'All members',
              list: data.isProjectOwner
                ? [
                    {
                      label: 'All members',
                      active: true,
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${team?.id}/members`
                      ),
                      activeColor: getColor('navigationActivePage'),
                    },
                    {
                      label: 'Add member',
                      onClick: navigateTo(
                        `${data.navigateBasePath}/${team?.id}/members/add`
                      ),
                    },
                  ]
                : [],
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members`
              ),
            },
          ],
          submenuButtons: [
            {
              color: getColor('primary'),
              label: 'INVITATIONS',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              borderColor: getColor('primary'),
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members/invitations`
              ),
            },
            {
              color: getColor('white'),
              label: 'ADD MEMBER',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              backgroundColor: getColor('primary'),
              borderColor: getColor('primary'),
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members/add`
              ),
            },
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              label: iconLoader('more', 16),
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Edit',
                  onClick: data.isProjectOwner
                    ? navigateTo(`${data.navigateBasePath}/${team?.id}/edit`)
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only the owner of the project can manage',
                  disabled: !data.isProjectOwner,
                },
                {
                  label: 'Remove',
                  onClick: data.isProjectOwner
                    ? navigateTo(`${data.navigateBasePath}/${team?.id}/remove`)
                    : undefined,
                  tooltip: data.isProjectOwner
                    ? undefined
                    : 'Only the owner of the project can manage',
                  disabled: !data.isProjectOwner,
                },
              ],
            },
          ],
          deleteDialog: {
            module: 'teams',
          },
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/teams/[0-9]+/members/add[/]?$',
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/members/add[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: team?.name,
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
              label: 'All members',
              list: [],
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members`
              ),
            },
            {
              label: 'Add',
              list: [],
            },
          ],
          submenuButtons: [],
          deleteDialog: {
            module: 'teams',
          },
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/teams/[0-9]+/members/invitations[/]?$',
      data: (data, team) => ({
        regex: '/projects/[0-9]+/teams/[0-9]+/members/invitations[/]?$',
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.breadcrumbTeams,
            {
              label: team?.name,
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
              label: 'All members',
              list: [],
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members`
              ),
            },
            {
              label: 'Invitations',
              list: [],
            },
          ],
          submenuButtons: [
            {
              color: getColor('white'),
              label: 'ADD MEMBER',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              backgroundColor: getColor('primary'),
              borderColor: getColor('primary'),
              onClick: navigateTo(
                `${data.navigateBasePath}/${team?.id}/members/add`
              ),
            },
          ],
          deleteDialog: {
            module: 'teams',
          },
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
  const { team } = useTeam(
    teamId ? Number(teamId) : undefined,
    breadcrumbFetchOptions
  )
  const { setDeleteDialog } = useUI()
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute) {
      const routeOptions = getTeamsBreadcrumb()
      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(project.data, profile?.id)

      setBreadcrumb({
        ...currentOptions.data(genericData, team?.data, setDeleteDialog),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project, profile?.id, projectId, location.pathname, team?.data, teamId])

  return {}
}
