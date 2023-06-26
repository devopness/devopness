import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import { HistoryLocationProps } from '../useLocation'
import {
  breadcrumbFetchOptions,
  Route,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
} from './'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import { Params } from 'src/redux/routes/reducer'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import useSshkey from 'src/services/hooks/sshKey'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/link[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/servers/[0-9]/unlink[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbSshKey: CrumbProps[]
  isProjectOwner: boolean
}

interface BreadcrumbList {
  regex: string
  data(
    sshKeyId: string | undefined,
    data: GetStaticData,
    server: SdkModels.SshKey,
    userPermissions: string[] | undefined
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  environment: SdkModels.Environment,
  profileId: number | undefined
): GetStaticData => {
  const isProjectOwner =
    !!profileId && project?.created_by_user?.id === profileId
  const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/ssh-keys`
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const breadcrumbSshKey: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(project.id),
      },
      label: `${project.name}`,
      onClick: isProjectOwner
        ? navigateTo(`/projects/${project.id}/`)
        : navigateTo(`/projects/${project.id}/environments/`),
      list: [],
    },
    {
      label: `${environment.name}`,
      onClick: navigateTo(
        `/projects/${project.id}/environments/${environment.id}/`
      ),
      list: [],
      icon: {
        name: 'cubes',
        bgColor: getColor('environment'),
      },
    },
    {
      label: 'SSH keys',
      icon: {
        name: 'key',
        bgColor: getColor('sshKey'),
      },
      onClick: navigateTo(`${navigateBasePath}/`),
      list: navigationModuleOptions(
        String(project?.id),
        String(environment?.id)
      ),
    },
  ]

  return { navigateBasePath, breadcrumbSshKey, isProjectOwner }
}

const getSshKeysBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.SshKey
  )

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys[/]?$',
      data: (sshKeyId, data) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: 'All SSH keys',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'Actions',
              borderColor: getColor('sshKey'),
              color: getColor('sshKey'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(`${data.navigateBasePath}/actions/`),
            },
            {
              label: 'ADD SSH key',
              backgroundColor: getColor('sshKey'),
              borderColor: getColor('sshKey'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/actions[/]?$',
      data: (sshKeyId, data) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: 'All SSH keys',
              list: [],
              link: { url: data.navigateBasePath },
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
      regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+[/]?$',
      data: (sshKeyId, data, sshKey, userPermissions) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: sshKey
            ? [
                {
                  label: sshKey.name,
                  list: [
                    {
                      label: 'All SSH keys',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add SSH key',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                },
              ]
            : [],
          submenuButtons: [
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Edit',
                  onClick: userPermissions?.includes('ssh-key:update')
                    ? navigateTo(`${data.navigateBasePath}/${sshKeyId}/edit/`)
                    : undefined,
                  tooltip: userPermissions?.includes('ssh-key:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('ssh-key:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions?.includes('ssh-key:delete')
                    ? navigateTo(`${data.navigateBasePath}/${sshKeyId}/remove/`)
                    : undefined,
                  tooltip: userPermissions?.includes('ssh-key:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('ssh-key:delete'),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${sshKeyId}/linked-resources/`
                  ),
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/edit[/]?$',
      data: (sshKeyId, data, sshKey) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: sshKey
            ? [
                {
                  label: sshKey.name,
                  list: [
                    {
                      label: 'All SSH keys',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add SSH key',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(sshKeyId)),
                  },
                },
                { label: 'Edit', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/link[/]?$',
      data: (sshKeyId, data, sshKey) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/link[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: sshKey
            ? [
                {
                  label: `${sshKey.name}`,
                  list: [
                    {
                      label: 'All SSH keys',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add SSH key',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(sshKey.id)),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(sshKey.id),
                      'linked-resources'
                    ),
                  },
                },
                { label: 'Link to a server', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources[/]?$',
      data: (sshKeyId, data, sshKey) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: sshKey
            ? [
                {
                  label: `${sshKey.name}`,
                  list: [
                    {
                      label: 'All SSH keys',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add SSH key',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(sshKey.id)),
                  },
                },
                { label: 'Linked resources', list: [] },
              ]
            : [],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'LINK TO A SERVER',
              onClick: navigateTo(
                `${data.navigateBasePath}/${sshKey.id}/linked-resources/link`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
      data: (sshKeyId, data, sshKey) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: sshKey
            ? [
                {
                  label: `${sshKey.name}`,
                  list: [
                    {
                      label: 'All SSH keys',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add SSH key',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(sshKey.id)),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(sshKey.id),
                      'linked-resources'
                    ),
                  },
                },
                { label: 'Unlink', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/add[/]?$',
      data: (sshKeyId, data) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: 'All SSH keys',
              list: [],
              link: {
                url: data.navigateBasePath,
              },
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/remove[/]?$',
      data: (sshKeyId, data, sshKey) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: sshKey
            ? [
                {
                  label: sshKey.name,
                  list: [
                    {
                      label: 'All SSH keys',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add SSH key',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(sshKeyId)),
                  },
                },
                { label: 'Remove', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useSshKeysBreadcrumb = (
  { projectId, environmentId, sshKeyId, collectionId, resourceId }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    int(environmentId || collectionId),
    breadcrumbFetchOptions
  )
  const { data: sshKey } = useSshkey(
    int(sshKeyId || resourceId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute && environmentData) {
      const routeOptions = getSshKeysBreadcrumb()

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList
      const genericData = getStaticData(project, environmentData, profile?.id)
      setBreadcrumb({
        ...currentOptions.data(
          sshKeyId || resourceId,
          genericData,
          sshKey,
          environmentData?.current_user_permissions
        ),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    environmentData,
    projectId,
    location.pathname,
    sshKeyId,
    sshKey,
    resourceId,
  ])
  return {}
}
