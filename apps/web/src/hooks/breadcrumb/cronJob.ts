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
import useCronJob from 'src/services/hooks/cronJob'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: '/projects/:projectId/environments/:environmentId/cronjobs'
  breadcrumbCronJob: CrumbProps[]
  isProjectOwner: boolean
}

interface DataProps {
  data: GetStaticDataType
  cronJob: SdkModels.CronJob | undefined
  cronJobName: string
  cronJobId: string
  pipelineName: string
  pipelineId: string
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
  const navigateBasePath = joinPaths([
    '/',
    'projects',
    projectId as ':projectId',
    'environments',
    environmentId as ':environmentId',
    'cronjobs',
  ])
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const breadcrumbCronJob: CrumbProps[] = [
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
      label: 'Cron jobs',
      icon: {
        name: 'alarmOn',
        bgColor: getColor('tailwind.yellow.700'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]

  return { navigateBasePath, breadcrumbCronJob, isProjectOwner }
}

const getCronJobBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Cronjob
  )

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+[/]?$',
      data: ({ data, cronJobName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add cron job',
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/run-pipeline[/]?$',
      data: ({ cronJobId, data, cronJobName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  cronJobId as ':cronJobId',
                  '#pipelines',
                ]),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      cronJobId as ':cronJobId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      cronJobId,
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
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/edit[/]?$',
      data: ({ cronJobId, data, cronJobName }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({ cronJobId, data, cronJobName, pipelineId, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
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
                      cronJobId as ':cronJobId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      cronJobId,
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
                  cronJobId,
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/actions[/]?$',
      data: ({ cronJobId, data, cronJobName, pipelineId, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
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
                      cronJobId as ':cronJobId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      cronJobId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  cronJobId,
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({ data, cronJobId, cronJobName, pipelineId, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  cronJobId,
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
                      cronJobId as ':cronJobId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      cronJobId,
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({ cronJobId, data, cronJobName, pipelineId, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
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
                      cronJobId as ':cronJobId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      cronJobId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  cronJobId,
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({ cronJobId, pipelineId, data, cronJobName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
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
                      cronJobId as ':cronJobId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      cronJobId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  cronJobId,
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({ cronJobId, pipelineId, data, cronJobName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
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
                      cronJobId as ':cronJobId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      cronJobId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  cronJobId,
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
                  cronJobId,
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({ pipelineId, cronJobId, data, cronJobName, pipelineName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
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
                      cronJobId as ':cronJobId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      cronJobId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  cronJobId,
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
                  cronJobId,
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/add[/]?$',
      data: ({ cronJobId, data, cronJobName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  cronJobId as ':cronJobId',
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
      data: ({ cronJobId, data, cronJobName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  cronJobId as ':cronJobId',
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ cronJobId, data, cronJobName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  cronJobId as ':cronJobId',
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
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: 'All cron jobs',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'actions',
              borderColor: getColor('tailwind.yellow.700'),
              color: getColor('tailwind.yellow.700'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'add cron job',
              backgroundColor: getColor('tailwind.yellow.700'),
              borderColor: getColor('tailwind.yellow.700'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/actions[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: 'All cron jobs',
              list: [],
              link: { url: data.navigateBasePath },
            },
            { label: 'Actions', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/actions[/]?$',
      data: ({ data, cronJobName, cronJobId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: `${data.navigateBasePath}/${cronJobId}` },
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
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: 'All cron jobs',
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
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/remove[/]?$',
      data: ({ cronJobId, data, cronJobName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJobName,
              list: [
                {
                  label: 'All cron jobs',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add cron job',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, cronJobId),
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

export const useCronJobBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const cronJobId =
    urlParams.cronJobId || getResourceIdFromParams('cronjobs', urlParams)
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const pipelineId = getPipelineIdFromParams({ params: urlParams })
  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: cronJob } = useCronJob(int(cronJobId), breadcrumbFetchOptions)
  const { data: pipeline } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (!isCurrentRoute) return

    const routeOptions = getCronJobBreadcrumb()
    const currentOptions = routeOptions.find(({ regex }) =>
      location.pathname.match(regex)
    )
    if (!currentOptions) return

    const genericData = getStaticData({
      project,
      environment,
      isProjectOwner:
        !!project && !!profile && project.created_by_user?.id === profile.id,
      projectId: projectId ? String(projectId) : '',
      environmentId: environmentId ? String(environmentId) : '',
    })
    setBreadcrumb({
      ...currentOptions.data({
        data: genericData,
        cronJob,
        pipelineName: pipeline?.name ?? 'Pipeline',
        cronJobName: cronJob?.name ?? 'Cron Job',
        cronJobId: cronJobId ? String(cronJobId) : '',
        pipelineId: pipelineId ? String(pipelineId) : '',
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
    pipeline,
    pipelineId,
    cronJob,
    cronJobId,
  ])
  return {}
}
