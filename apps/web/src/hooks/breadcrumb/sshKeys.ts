import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { HistoryLocationProps } from '../useLocation'
import type { Route } from './'
import {
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  getPipelineIdFromParams,
  navigationModuleOptions,
  getLinkedResourceLabel,
  getResourceTypeToBeLinked,
  getResourceIdFromParams,
} from './'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { RouteParams as Params } from 'src/constants/routes'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useSshkey from 'src/services/hooks/sshKey'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
]

interface GetStaticData {
  navigateBasePath: '/projects/:projectId/environments/:environmentId/ssh-keys'
  breadcrumbSshKey: CrumbProps[]
  isProjectOwner: boolean
}

interface DataProps {
  data: GetStaticData
  pipelineId: string
  pipelineName: string
  sshKeyId: string
  sshKeyName: string
}

interface BreadcrumbList {
  regex: string
  data(props: DataProps): Route
}

interface GetStaticDataProps {
  project: SdkModels.Project | undefined
  environment: SdkModels.Environment | undefined
  projectId: string
  environmentId: string
  isProjectOwner: boolean
}

const getStaticData = ({
  project,
  environment,
  projectId,
  environmentId,
  isProjectOwner,
}: GetStaticDataProps): GetStaticData => {
  const navigateBasePath = joinPaths([
    '/',
    'projects',
    projectId as ':projectId',
    'environments',
    environmentId as ':environmentId',
    'ssh-keys',
  ])
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const breadcrumbSshKey: CrumbProps[] = [
    profileBreadcrumb,
    {
      badge: {
        bgColor: getMiniCardBackground(Number(projectId)),
      },
      label: project?.name ?? 'Project',
      onClick: isProjectOwner
        ? navigateTo(path.join('/', 'projects', projectId))
        : navigateTo(path.join('/', 'projects', projectId, 'environments')),
      list: [],
    },
    {
      label: environment?.name ?? 'Environment',
      onClick: navigateTo(
        path.join('/', 'projects', projectId, 'environments', environmentId)
      ),
      list: [],
      icon: {
        name: 'cubes',
        bgColor: getColor('tailwind.orange.600'),
      },
    },
    {
      label: 'SSH keys',
      icon: {
        name: 'key',
        bgColor: getColor('tailwind.red.400'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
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
      data: ({ data }) => ({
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
              label: 'actions',
              borderColor: getColor('tailwind.red.400'),
              color: getColor('tailwind.red.400'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'add ssh key',
              backgroundColor: getColor('tailwind.red.400'),
              borderColor: getColor('tailwind.red.400'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/actions[/]?$',
      data: ({ data }) => ({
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/actions[/]?$',
      data: ({ data, sshKeyName, sshKeyId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: path.join(data.navigateBasePath, sshKeyId) },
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
      data: ({ data, sshKeyName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
            },
          ],
          submenu: {
            deploy: true,
            actions: {
              previousActions: true,
            },
            edit: true,
            remove: true,
          },
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/edit[/]?$',
      data: ({ sshKeyId, data, sshKeyName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            { label: 'Edit', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/run-pipeline[/]?$',
      data: ({ sshKeyId, data, sshKeyName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  sshKeyId as ':sshKeyId',
                  '#pipelines',
                ]),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      sshKeyId as ':sshKeyId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      sshKeyId as ':sshKeyId',
                      'pipelines',
                      'add',
                    ])
                  ),
                },
              ],
            },
            { label: 'Run Pipeline', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({ data, pipelineId, pipelineName, sshKeyId, sshKeyName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      sshKeyId as ':sshKeyId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      sshKeyId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
            },
          ],
          submenu: {
            deploy: true,
            actions: {
              previousActions: true,
            },
            edit: true,
            remove: true,
          },
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              label: 'steps',
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  sshKeyId,
                  'pipelines',
                  pipelineId,
                  'steps'
                )
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/actions[/]?$',
      data: ({ data, pipelineName, pipelineId, sshKeyId, sshKeyName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      sshKeyId as ':sshKeyId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      sshKeyId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
                  'pipelines',
                  pipelineId
                ),
              },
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/add[/]?$',
      data: ({ sshKeyId, data, sshKeyName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  sshKeyId as ':sshKeyId',
                  '#pipelines',
                ]),
              },
              list: [],
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({ sshKeyId, data, pipelineId, pipelineName, sshKeyName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
                  'pipelines',
                  pipelineId
                ),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      sshKeyId as ':sshKeyId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      sshKeyId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
            },
            { label: 'Edit', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({ data, sshKeyName, sshKeyId, pipelineName, pipelineId }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      sshKeyId as ':sshKeyId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      sshKeyId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
                  'pipelines',
                  pipelineId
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
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({ sshKeyId, pipelineId, data, sshKeyName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All ssh keys',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add ssh key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      sshKeyId as ':sshKeyId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      sshKeyId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
                  'pipelines',
                  pipelineId
                ),
              },
            },
            {
              label: 'Steps',
              list: [],
            },
          ],
          submenu: { deploy: true },
          submenuButtons: [
            {
              label: 'add step',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(location.pathname, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({ sshKeyId, pipelineId, data, sshKeyName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All ssh keys',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add ssh key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      sshKeyId as ':sshKeyId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      sshKeyId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
                  'pipelines',
                  pipelineId
                ),
              },
            },
            {
              label: 'Steps',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
                  'pipelines',
                  pipelineId,
                  'steps'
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
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({ pipelineId, sshKeyId, data, sshKeyName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All ssh keys',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add ssh key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      sshKeyId as ':sshKeyId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      sshKeyId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
                  'pipelines',
                  pipelineId
                ),
              },
            },
            {
              label: 'Steps',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
                  'pipelines',
                  pipelineId,
                  'steps'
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
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
      data: ({ sshKeyId, data, sshKeyName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  sshKeyId as ':sshKeyId',
                  `#${getResourceTypeToBeLinked() ?? 'details'}`,
                ]),
              },
              list: [],
            },
            { label: 'Link', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ data, sshKeyId, sshKeyName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  sshKeyId as ':sshKeyId',
                  `#${getResourceTypeToBeLinked() ?? 'details'}`,
                ]),
              },
              list: [],
            },
            { label: 'Unlink', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/ssh-keys/add[/]?$',
      data: ({ data }) => ({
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
      data: ({ sshKeyId, data, sshKeyName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbSshKey,
          subcrumbs: [
            {
              label: sshKeyName,
              list: [
                {
                  label: 'All SSH keys',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add SSH key',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useSshKeysBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const sshKeyId =
    urlParams.sshKeyId || getResourceIdFromParams('ssh-keys', urlParams)
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const pipelineId = getPipelineIdFromParams({ params: urlParams })

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: sshKey } = useSshkey(int(sshKeyId), breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()
  const { data: pipeline } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (!isCurrentRoute) return

    const routeOptions = getSshKeysBreadcrumb()
    const currentOptions = routeOptions.find(({ regex }) =>
      location.pathname.match(regex)
    )
    if (!currentOptions) return

    const genericData = getStaticData({
      project,
      environment,
      projectId: projectId ? String(projectId) : '',
      environmentId: environmentId ? String(environmentId) : '',
      isProjectOwner:
        !!project && !!profile && project.created_by_user?.id === profile.id,
    })
    setBreadcrumb({
      ...currentOptions.data({
        data: genericData,
        sshKeyId: sshKeyId ? String(sshKeyId) : '',
        sshKeyName: sshKey?.name ?? 'SSH Key',
        pipelineId: pipelineId ? String(pipelineId) : '',
        pipelineName: pipeline?.name ?? 'Pipeline',
      }),
      path: location.pathname,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    location.pathname,
    project,
    projectId,
    profile,
    environment,
    environmentId,
    sshKey,
    sshKeyId,
    pipelineId,
    pipeline,
  ])
  return {}
}
