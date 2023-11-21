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
  navigationModuleOptions,
} from './'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { Colors } from 'src/components/Dropdown'
import { SubMenuButtonType } from 'src/components/SubMenu'
import iconLoader from 'src/helpers/iconLoader'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params } from 'src/redux/routes/reducer'
import useDaemon from 'src/services/hooks/daemon'
import useEnvironment from 'src/services/hooks/environment'
import type { PipelineActions } from 'src/services/hooks/pipeline'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/add[/]?$',
  'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+[/]?$',
  'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/daemons/add[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: string
  breadcrumbDaemons: CrumbProps[]
  isProjectOwner: boolean
}

interface DataProps {
  data: GetStaticDataType
  pipelineId: string
  pipelineName: string
  pipeline:
    | (ReturnType<typeof usePipeline>['data'] & {
        actions: PipelineActions
      })
    | undefined
  daemon: SdkModels.Daemon | undefined
  userPermissions: string[]
  daemonId: string
  daemonName: string
  resourcesCanBeLinkedTo: {
    resourceTypePlural: string
    resourceTypeHumanReadablePlural: string
  }[]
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
}: GetStaticDataProps): GetStaticDataType => {
  const navigateBasePath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'daemons'
  )
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const breadcrumbDaemons: CrumbProps[] = [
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
      list: [],
      onClick: navigateTo(
        path.join('/', 'projects', projectId, 'environments', environmentId)
      ),
      icon: {
        name: 'cubes',
        bgColor: getColor('tailwind.orange.600'),
      },
    },
    {
      label: 'Daemons',
      icon: {
        name: 'eye2Line',
        bgColor: getColor('tailwind.cyan.950'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]

  return { navigateBasePath, breadcrumbDaemons, isProjectOwner }
}

const getDaemonsBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Daemon
  )

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+[/]?$',
      data: ({ daemonId, data, daemonName, userPermissions }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'ACTIONS',
              borderColor: getColor('primary'),
              color: getColor('primary'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, daemonId, 'actions')
              ),
            },
            {
              color: getColor('gray30'),
              label: 'SETTINGS',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, daemonId, 'pipelines')
                  ),
                },
              ],
            },
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, daemonId, 'run-pipeline')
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
                  onClick: userPermissions.includes('daemon:update')
                    ? navigateTo(
                        path.join(data.navigateBasePath, daemonId, 'edit')
                      )
                    : undefined,
                  tooltip: userPermissions.includes('daemon:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('daemon:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions.includes('daemon:delete')
                    ? navigateTo(
                        path.join(data.navigateBasePath, daemonId, 'remove')
                      )
                    : undefined,
                  tooltip: userPermissions.includes('daemon:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('daemon:delete'),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'linked-resources'
                    )
                  ),
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/run-pipeline[/]?$',
      data: ({ daemonId, data, daemonName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: path.join(data.navigateBasePath, daemonId, 'pipelines'),
              },
              list: [
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines[/]?$',
      data: ({ daemonId, data, daemonName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            { label: 'Pipelines', list: [] },
          ],
          submenuButtons: [
            {
              label: 'ADD PIPELINE',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, daemonId, 'pipelines', 'add')
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/add[/]?$',
      data: ({ daemonId, data, daemonName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: 'All Pipelines',
              list: [],
              link: {
                url: path.join(data.navigateBasePath, daemonId, 'pipelines'),
              },
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        data,
        pipelineId,
        pipelineName,
        daemonId,
        daemonName,
        pipeline,
      }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, daemonId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
            },
          ],
          submenuButtons: [
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, daemonId, 'run-pipeline'),
                { state: { pipeline: JSON.stringify(pipeline) } }
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  daemonId,
                  'pipelines',
                  pipelineId,
                  'steps'
                )
              ),
            },
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Edit',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      pipelineId,
                      'edit'
                    )
                  ),
                },
                {
                  label: 'Remove',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      pipelineId,
                      'remove'
                    )
                  ),
                  color: Colors.failed,
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({ data, pipelineName, pipelineId, daemonId, daemonName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, daemonId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({
        daemonId,
        pipelineId,
        data,
        daemonName,
        pipelineName,
        pipeline,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, daemonId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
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
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, daemonId, 'run-pipeline'),
                {
                  state: { pipeline: JSON.stringify(pipeline) },
                }
              ),
            },
            {
              label: 'ADD STEP',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(location.pathname, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({ daemonId, pipelineId, data, daemonName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, daemonId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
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
                  daemonId,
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({ pipelineId, daemonId, data, daemonName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: pipelineName,
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, daemonId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId, 'pipelines'),
              },
            },
            {
              label: 'Steps',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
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
        'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({ daemonId, data, pipelineId, pipelineName, daemonName }) => ({
        regex:
          'projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All Daemons',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add Daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
                  'pipelines',
                  pipelineId
                ),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, daemonId, 'pipelines')
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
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
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
      data: ({ daemonName, daemonId, data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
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
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
      data: ({ daemonName, data, daemonId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
                  'linked-resources'
                ),
              },
            },
            { label: 'Link', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources[/]?$',
      data: ({ daemonId, data, daemonName, resourcesCanBeLinkedTo }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            { label: 'Linked resources', list: [] },
          ],
          submenuButtons: [
            {
              label: 'LINK TO',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              disabled: resourcesCanBeLinkedTo.length === 0,
              tooltip:
                resourcesCanBeLinkedTo.length === 0
                  ? {
                      value: 'This resource does not support linking resources',
                    }
                  : undefined,
              list: resourcesCanBeLinkedTo.map(
                ({ resourceTypePlural, resourceTypeHumanReadablePlural }) => ({
                  label: resourceTypeHumanReadablePlural,
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      daemonId,
                      'linked-resources',
                      'link',
                      resourceTypePlural
                    )
                  ),
                })
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ daemonId, data, daemonName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            {
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  daemonId,
                  'linked-resources'
                ),
              },
            },
            { label: 'Unlink', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/remove[/]?$',
      data: ({ daemonId, data, daemonName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, daemonId),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: 'All daemons',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'Actions',
              borderColor: getColor('tailwind.cyan.950'),
              color: getColor('tailwind.cyan.950'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'ADD DAEMON',
              backgroundColor: getColor('tailwind.cyan.950'),
              borderColor: getColor('tailwind.cyan.950'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/actions[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: 'All daemons',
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
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/actions[/]?$',
      data: ({ data, daemonName, daemonId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/daemons/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: daemonName,
              list: [
                {
                  label: 'All daemons',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add daemon',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: `${data.navigateBasePath}/${daemonId}` },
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
      regex: '/projects/[0-9]+/environments/[0-9]+/daemons/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/daemons/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbDaemons,
          subcrumbs: [
            {
              label: 'All daemons',
              list: [],
              link: { url: data.navigateBasePath },
            },
            { label: 'Add', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
  ]
}

export const useDaemonsBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const daemonId = urlParams.daemonId || urlParams.resourceId
  const pipelineId = urlParams.pipelineId || urlParams.subResourceId

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: daemon } = useDaemon(int(daemonId), breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()
  const { data: pipeline, addPipelineAction } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const { data: staticDaemonData } = useStaticResourceType('daemon')

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (!isCurrentRoute) return

    const routeOptions = getDaemonsBreadcrumb()
    const currentOptions = routeOptions.find(({ regex }) =>
      location.pathname.match(regex)
    )
    if (!currentOptions) return

    const genericData = getStaticData({
      project: project,
      environment,
      isProjectOwner:
        !!project && !!profile && project.created_by_user?.id === profile.id,
      projectId: projectId ? String(projectId) : '',
      environmentId: environmentId ? String(environmentId) : '',
    })
    setBreadcrumb({
      ...currentOptions.data({
        daemonId: daemonId ? String(daemonId) : '',
        data: genericData,
        daemon,
        userPermissions: environment?.current_user_permissions ?? [],
        daemonName: daemon?.name ?? 'Daemon',
        pipelineId: pipelineId ? String(pipelineId) : '',
        pipelineName: pipeline?.name ?? 'Pipeline',
        pipeline: { ...pipeline, actions: { addPipelineAction } },
        resourcesCanBeLinkedTo:
          staticDaemonData?.can_be_parent_of
            .concat(staticDaemonData.can_be_child_of)
            .filter(({ can_be_linked }) => can_be_linked)
            /**
             * TODO: remove this filter when API is able to list ssl certificates from environment
             *
             * @see {@link https://api-docs.devopness.com/#tag/Environments/operation/getEnvironment getEnvironment}
             */
            .filter(({ resource_type }) => resource_type !== 'ssl-certificate')
            .map(
              ({
                resource_type,
                resource_type_human_readable,
                resource_type_human_readable_plural,
              }) => ({
                resourceTypePlural: `${resource_type}s`,
                resourceTypeHumanReadablePlural:
                  resource_type_human_readable_plural ??
                  `${resource_type_human_readable}s`,
              })
            )
            .sort(
              (
                { resourceTypeHumanReadablePlural: left },
                { resourceTypeHumanReadablePlural: right }
              ) => {
                if (left < right) return -1
                if (left > right) return 1
                return 0
              }
            ) ?? [],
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
    daemon,
    daemonId,
    pipeline,
    pipelineId,
  ])
  return {}
}
