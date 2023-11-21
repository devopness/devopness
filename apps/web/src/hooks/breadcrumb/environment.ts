import { useEffect } from 'react'

import { navigate } from '@reach/router'
import path from 'path'

import type { HistoryLocationProps } from '../useLocation'
import type { BreadcrumbGenerator } from './'
import { breadcrumbFetchOptions, navigateTo, getStaticData } from './'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor } from 'src/helpers/theme'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex: '/projects/[0-9]+/environments[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Environments',
            onClick: () => {},
            list: [],
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
            },
          },
        ],
        subcrumbs: [
          {
            label: 'Active environments',
            list: data.isProjectOwner
              ? [
                  {
                    label: 'Active environments',
                    onClick: navigateTo(data.navigateBasePath),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Archived environments',
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, 'archived')
                    ),
                  },
                ]
              : [],
          },
        ],
        submenuButtons: [
          {
            label: 'ADD ENVIRONMENT',
            backgroundColor: getColor('tailwind.orange.600'),
            borderColor: getColor('tailwind.orange.600'),
            typeAction: SubMenuButtonType.Link,
            onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            disabled: !data.isProjectOwner,
            title: data.isProjectOwner
              ? ''
              : 'Only the owner of the project can manage team memberships',
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/archived[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            label: 'Environments',
            onClick: () => {},
            list: [],
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
            },
          },
        ],
        subcrumbs: [
          {
            label: 'Archived environments',
            list: data.isProjectOwner
              ? [
                  {
                    label: 'Active environments',
                    onClick: navigateTo(data.navigateBasePath),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Archived environments',
                    onClick: navigateTo(
                      path.join(data.navigateBasePath, 'archived')
                    ),
                  },
                ]
              : [],
          },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/add[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: 'All environments',
            list: [],
            link: { url: data.navigateBasePath },
          },
          { label: 'Add', list: [] },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: `/projects/[0-9]+/environments/[0-9]+/actions[/]?$`,
    generate: ({ staticData: data, environmentId, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
            },
            label: environmentName,
            list: [],
            onClick: navigateTo(
              path.join(data.navigateBasePath, environmentId)
            ),
          },
        ],
        subcrumbs: [
          {
            label: environmentName,
            list: [
              {
                label: 'All environments',
                onClick: navigateTo(data.navigateBasePath),
              },
              {
                label: 'Add environment',
                onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
              },
            ],
            link: { url: path.join(data.navigateBasePath, environmentId) },
          },
          {
            label: 'Actions',
            list: [],
          },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: `/projects/[0-9]+/environments/[0-9]+[/]?$`,
    generate: ({
      staticData: data,
      environmentId,
      environmentName,
      environment,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
            },
            label: environmentName,
            list: [],
            onClick: navigateTo(
              path.join(data.navigateBasePath, environmentId)
            ),
          },
        ],
        subcrumbs: [
          { label: 'Environment resources', list: [] },
        ],
        submenuButtons: [
          {
            label: 'ACTIONS',
            borderColor: getColor('primary'),
            color: getColor('primary'),
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.Link,
            onClick: navigateTo(
              path.join(data.navigateBasePath, environmentId, 'actions')
            ),
          },
          {
            label: 'TEAM MEMBERSHIPS',
            typeAction: SubMenuButtonType.Link,
            onClick: navigateTo(
              path.join(
                data.navigateBasePath,
                environmentId,
                'team-memberships'
              )
            ),
          },
          {
            icon: 'more',
            buttonType: ButtonType.OutlinedAuxiliary,
            typeAction: SubMenuButtonType.Dropdown,
            hideDropdownIcon: true,
            tooltip: { value: 'More' },
            list: [
              {
                disabled: !data.isProjectOwner,
                label: 'Edit',
                onClick: data.isProjectOwner
                  ? navigateTo(
                      path.join(data.navigateBasePath, environmentId, 'edit')
                    )
                  : undefined,
                tooltip: data.isProjectOwner
                  ? undefined
                  : 'Only the owner of the project can manage',
              },
              {
                label: environment?.is_archived ? 'Unarchive' : 'Archive',
                onClick: data.isProjectOwner
                  ? navigateTo(
                      path.join(
                        data.navigateBasePath,
                        environmentId,
                        environment?.is_archived ? 'unarchive' : 'archive'
                      )
                    )
                  : undefined,
                tooltip: data.isProjectOwner
                  ? undefined
                  : 'Only the owner of the project can manage',
                disabled: !data.isProjectOwner,
                color: Colors.failed,
              },
            ],
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/edit[/]?$',
    generate: ({ staticData: data, environmentId, environment }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          {
            label: environment?.name ?? 'Environment',
            list: [
              {
                label: 'All environments',
                onClick: navigateTo(data.navigateBasePath),
              },
              {
                label: 'Add environment',
                onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
              },
            ],
            link: {
              url: path.join(data.navigateBasePath, environmentId),
            },
          },
          { label: 'Edit', list: [] },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/archive[/]?$',
    generate: ({ staticData: data, environmentId, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
            },
            label: environmentName,
            list: [],
            onClick: navigateTo(
              path.join(data.navigateBasePath, environmentId)
            ),
          },
        ],
        subcrumbs: [
          {
            label: environmentName,
            list: [
              {
                label: 'All environments',
                onClick: navigateTo(data.navigateBasePath),
              },
              {
                label: 'Add environment',
                onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
              },
            ],
            link: {
              url: path.join(data.navigateBasePath, environmentId),
            },
          },
          { label: 'Archive', list: [] },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/unarchive[/]?$',
    generate: ({ staticData: data, environmentId, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
            },
            label: environmentName,
            list: [],
            onClick: navigateTo(
              path.join(data.navigateBasePath, environmentId)
            ),
          },
        ],
        subcrumbs: [
          {
            label: environmentName,
            list: [
              {
                label: 'All environments',
                onClick: navigateTo(data.navigateBasePath),
              },
              {
                label: 'Add environment',
                onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
              },
            ],
            link: {
              url: path.join(data.navigateBasePath, environmentId),
            },
          },
          { label: 'Unarchive', list: [] },
        ],
        submenuButtons: [],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships[/]?$',
    generate: ({ staticData: data, environmentId, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
            },
            label: environmentName,
            list: [],
            onClick: navigateTo(
              path.join(data.navigateBasePath, environmentId)
            ),
          },
          {
            label: 'Team memberships',
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'All team memberships',
            list: [],
          },
        ],
        submenuButtons: [
          {
            label: 'ADD TEAM MEMBERSHIP',
            backgroundColor: getColor('primary'),
            borderColor: getColor('primary'),
            typeAction: SubMenuButtonType.Link,
            onClick: navigateTo(
              path.join(
                data.navigateBasePath,
                environmentId,
                'team-memberships',
                'add'
              )
            ),
            disabled: !data.isProjectOwner,
            tooltip: data.isProjectOwner
              ? undefined
              : {
                  value:
                    'Only the owner of the project can manage team memberships',
                },
          },
        ],
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships/add[/]?$',
    generate: ({ staticData: data, environmentId, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
            },
            label: environmentName,
            list: [],
            onClick: navigateTo(
              path.join(data.navigateBasePath, environmentId)
            ),
          },
          {
            label: 'Team memberships',
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label: 'All team memberships',
            list: [],
            link: {
              url: path.join(
                data.navigateBasePath,
                environmentId,
                'team-memberships'
              ),
            },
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
    regex:
      '/projects/[0-9]+/environments/[0-9]+/team-memberships/[0-9]+/remove[/]?$',
    generate: ({
      staticData: data,
      environmentId,
      environmentName,
      environment,
      teamId,
    }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
          {
            icon: {
              name: 'cubes',
              bgColor: getColor('tailwind.orange.600'),
            },
            label: environmentName,
            list: [],
            onClick: navigateTo(
              path.join(data.navigateBasePath, environmentId)
            ),
          },
          {
            label: 'Team memberships',
            onClick: () => {},
            list: [],
          },
        ],
        subcrumbs: [
          {
            label:
              environment?.teams.find((team) => team.id === Number(teamId))
                ?.name ?? 'All team membership',
            list: data.isProjectOwner
              ? [
                  {
                    label: 'All team memberships',
                    onClick: navigateTo(
                      path.join(
                        data.navigateBasePath,
                        environmentId,
                        'team-memberships'
                      )
                    ),
                    activeColor: getColor('navigationActivePage'),
                  },
                  {
                    label: 'Add team membership',
                    onClick: navigateTo(
                      path.join(
                        data.navigateBasePath,
                        environmentId,
                        'team-memberships',
                        'add'
                      )
                    ),
                    activeColor: getColor('navigationActivePage'),
                  },
                ]
              : [],
            link: {
              url: path.join(
                data.navigateBasePath,
                environmentId,
                'team-memberships'
              ),
            },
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
] as const

export const useEnvironmentBreadcrumb = (
  { projectId, teamId, ...urlParams }: Params,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: isProjectOwner } = useIsProjectOwner()

  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const currentOptions = breadcrumb.find(({ regex: route }) =>
      location.pathname.match(route)
    )
    if (!isDefined(currentOptions)) return
    if (!isDefined(project)) return

    const staticData = getStaticData({
      resourceType: 'environments',
      project,
      isProjectOwner,
    })

    setBreadcrumb({
      ...currentOptions.generate({
        staticData,
        project,
        projectId: projectId ? String(projectId) : '',
        projectName: project?.name ?? 'Project',
        environment: environment,
        environmentId: environmentId ? String(environmentId) : '',
        environmentName: environment?.name ?? 'Environment',
        teamId: teamId ? String(teamId) : '',
        userUrls: undefined,
        navigate,
        sourceProviderId: '',
        sourceProviderUserNickname: '',
        sourceProviderConnectUrls: undefined,
        credentialId: '',
        credentialName: '',
      }),
      path: location.pathname,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    projectId,
    environmentId,
    environment,
    teamId,
    isProjectOwner,
    location,
  ])
  return {}
}
