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
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import type { Params } from 'src/redux/routes/reducer'
import useCronJob from 'src/services/hooks/cronJob'
import useEnvironment from 'src/services/hooks/environment'
import type { PipelineActions } from 'src/services/hooks/pipeline'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: string
  breadcrumbCronJob: CrumbProps[]
  isProjectOwner: boolean
}

interface DataProps {
  data: GetStaticDataType
  cronJob: SdkModels.CronJob | undefined
  pipeline:
    | (ReturnType<typeof usePipeline>['data'] & {
        actions: PipelineActions
      })
    | undefined
  userPermissions: string[] | undefined
  cronJobName: string
  cronJobId: string
  pipelineName: string
  pipelineId: string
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
    'cronjobs'
  )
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

  const handleTooltipRemoveOption = ({
    userPermissions,
  }: {
    userPermissions: string[] | undefined
  }) => {
    if (!userPermissions?.includes('cronjob:delete')) {
      return 'Only users with required permissions can manage.'
    }

    return undefined
  }

  const handleTooltipEditOption = ({
    cronJob,
    userPermissions,
  }: {
    cronJob: SdkModels.CronJob | undefined
    userPermissions: string[] | undefined
  }) => {
    if (cronJob?.application) {
      return 'Cron jobs required by an application cannot be edited.'
    }

    if (!userPermissions?.includes('cronjob:update')) {
      return 'Only users with required permissions can manage.'
    }

    return undefined
  }

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+[/]?$',
      data: ({
        cronJobId,
        data,
        cronJob,
        cronJobName,
        userPermissions,
        pipeline,
      }) => ({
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
          submenuButtons: [
            {
              label: 'ACTIONS',
              borderColor: getColor('primary'),
              color: getColor('primary'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, cronJobId, 'actions')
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
                    path.join(data.navigateBasePath, cronJobId, 'pipelines')
                  ),
                },
              ],
            },
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, cronJobId, 'run-pipeline'),
                { state: { pipeline: JSON.stringify(pipeline) } }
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
                  onClick:
                    userPermissions?.includes('cronjob:update') &&
                    !cronJob?.auto_generated
                      ? navigateTo(
                          path.join(data.navigateBasePath, cronJobId, 'edit')
                        )
                      : undefined,
                  tooltip: handleTooltipEditOption({
                    cronJob,
                    userPermissions,
                  }),
                  disabled:
                    !userPermissions?.includes('cronjob:update') ||
                    cronJob?.auto_generated,
                },
                {
                  label: 'Remove',
                  onClick: userPermissions?.includes('cronjob:delete')
                    ? navigateTo(
                        path.join(data.navigateBasePath, cronJobId, 'remove')
                      )
                    : undefined,
                  tooltip: handleTooltipRemoveOption({ userPermissions }),
                  disabled: !userPermissions?.includes('cronjob:delete'),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      cronJobId,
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
                url: path.join(data.navigateBasePath, cronJobId, 'pipelines'),
              },
              list: [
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines[/]?$',
      data: ({ cronJobId, data, cronJobName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines[/]?$',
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
            { label: 'Pipelines', list: [] },
          ],
          submenuButtons: [
            {
              label: 'ADD PIPELINE',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, cronJobId, 'pipelines', 'add')
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        cronJobId,
        data,
        cronJobName,
        pipelineId,
        pipelineName,
        pipeline,
      }) => ({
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
                    path.join(data.navigateBasePath, cronJobId, 'pipelines')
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
          submenuButtons: [
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, cronJobId, 'run-pipeline'),
                { state: { pipeline: JSON.stringify(pipeline) } }
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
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
                      cronJobId,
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
                      cronJobId,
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
                    path.join(data.navigateBasePath, cronJobId, 'pipelines')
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
                    path.join(data.navigateBasePath, cronJobId, 'pipelines')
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
      data: ({
        cronJobId,
        pipelineId,
        data,
        cronJobName,
        pipelineName,
        pipeline,
      }) => ({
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
                    path.join(data.navigateBasePath, cronJobId, 'pipelines')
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
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, cronJobId, 'run-pipeline'),
                {
                  state: {
                    pipeline: JSON.stringify(pipeline),
                  },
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
                    path.join(data.navigateBasePath, cronJobId, 'pipelines')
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
                    path.join(data.navigateBasePath, cronJobId, 'pipelines')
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
                url: path.join(data.navigateBasePath, cronJobId, 'pipelines'),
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
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, cronJobId, 'pipelines')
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
                url: path.join(data.navigateBasePath, cronJobId, 'pipelines'),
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources[/]?$',
      data: ({ cronJobId, data, cronJobName, resourcesCanBeLinkedTo }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources[/]?$',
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
                      cronJobId,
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  cronJobId,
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  cronJobId,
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
              label: 'Actions',
              borderColor: getColor('tailwind.yellow.700'),
              color: getColor('tailwind.yellow.700'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'ADD CRON JOB',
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
  const cronJobId = urlParams.cronJobId || urlParams.resourceId
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const pipelineId = urlParams.pipelineId || urlParams.subResourceId
  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: cronJob } = useCronJob(int(cronJobId), breadcrumbFetchOptions)
  const { data: pipeline, addPipelineAction } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const { data: staticCronjobData } = useStaticResourceType('cronjob')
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
        pipeline: { ...pipeline, actions: { addPipelineAction } },
        userPermissions: environment?.current_user_permissions,
        pipelineName: pipeline?.name ?? 'Pipeline',
        cronJobName: cronJob?.name ?? 'Cron Job',
        cronJobId: cronJobId ? String(cronJobId) : '',
        pipelineId: pipelineId ? String(pipelineId) : '',
        resourcesCanBeLinkedTo:
          staticCronjobData?.can_be_parent_of
            .concat(staticCronjobData.can_be_child_of)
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
    pipeline,
    pipelineId,
    cronJob,
    cronJobId,
  ])
  return {}
}
