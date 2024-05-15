import { useEffect } from 'react'

import { navigate } from '@reach/router'
import path from 'path'

import type { HistoryLocationProps } from '../useLocation'
import type { BreadcrumbGenerator } from './'
import { breadcrumbFetchOptions, navigateTo, getStaticData } from './'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { RouteParams as Params } from 'src/constants/routes'
import { getColor } from 'src/helpers/theme'
import { useIsProjectOwner } from 'src/hooks/useIsProjectOwner'
import { useBreadcrumb } from 'src/redux/breadcrumb'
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
          data.sharedBreadcrumbs[0],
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
                    activeColor: getColor('tailwind.purple.400'),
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
        submenu: { add: true },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/archived[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          data.sharedBreadcrumbs[0],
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
                    activeColor: getColor('tailwind.purple.400'),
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
      },
    }),
  },
  {
    regex: `/projects/[0-9]+/environments/[0-9]+/actions[/]?$`,
    generate: ({ staticData: data, environmentId, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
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
      },
    }),
  },
  {
    regex: `/projects/[0-9]+/environments/[0-9]+[/]?$`,
    generate: ({ staticData: data, environmentId, environment }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
        subcrumbs: [
          { label: 'Environment resources', list: [] },
        ],
        submenu: {
          actionList: true,
          settings: {
            archive: !environment?.is_archived,
            unarchive: !!environment?.is_archived,
          },
          edit: true,
          remove: false,
        },
        submenuButtons: [
          {
            label: 'team memberships',
            typeAction: SubMenuButtonType.Link,
            url: path.join(
              data.navigateBasePath,
              environmentId,
              'team-memberships'
            ),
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
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/archive[/]?$',
    generate: ({ staticData: data, environmentId, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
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
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/unarchive[/]?$',
    generate: ({ staticData: data, environmentId, environmentName }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: data.sharedBreadcrumbs,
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
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships[/]?$',
    generate: ({ staticData: data }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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
        submenu: { add: true },
      },
    }),
  },
  {
    regex: '/projects/[0-9]+/environments/[0-9]+/team-memberships/add[/]?$',
    generate: ({ staticData: data, environmentId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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
      },
    }),
  },
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/team-memberships/[0-9]+/remove[/]?$',
    generate: ({ staticData: data, environmentId, environment, teamId }) => ({
      meta: {
        breadcrumbsStyle: data.breadcrumbsStyle,
        breadcrumbs: [
          ...data.sharedBreadcrumbs,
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
                    activeColor: getColor('tailwind.purple.400'),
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
                    activeColor: getColor('tailwind.purple.400'),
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
      environment,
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
        resourceName: '',
        settingNames: {
          pipelines: '',
          files: '',
          variables: '',
        },
        navigate,
        sourceProviderId: '',
        sourceProviderUserNickname: '',
        sourceProviderConnectUrls: undefined,
        credentialId: '',
        credentialName: '',
        supportedOperations: [],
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
