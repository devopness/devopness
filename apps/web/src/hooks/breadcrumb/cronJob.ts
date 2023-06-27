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
import useCronJob from 'src/services/hooks/cronJob'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/link[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
]

interface GetStaticDataType {
  navigateBasePath: string
  breadcrumbCronJob: CrumbProps[]
  isProjectOwner: boolean
}

interface BreadcrumbList {
  regex: string
  data(
    cronjobId: string | undefined,
    data: GetStaticDataType,
    cronJob: SdkModels.CronJob,
    userPermissions: string[] | undefined,
    pipeline?: SdkModels.Pipeline
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  environment: SdkModels.Environment,
  profileId: number | undefined
): GetStaticDataType => {
  const isProjectOwner =
    !!profileId && project?.created_by_user?.id === profileId
  const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/cronjobs`
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const breadcrumbCronJob: CrumbProps[] = [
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
      label: 'Cron jobs',
      icon: {
        name: 'alarmOn',
        bgColor: getColor('cronJob'),
      },
      onClick: navigateTo(`${navigateBasePath}/`),
      list: navigationModuleOptions(
        String(project?.id),
        String(environment?.id)
      ),
    },
  ]

  return { navigateBasePath, breadcrumbCronJob, isProjectOwner }
}

const getCronJobBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Cronjob
  )

  const handleTooltipRemoveOption = (
    cronJob: SdkModels.CronJob,
    userPermissions: string[] | undefined
  ) => {
    if (!userPermissions?.includes('cronjob:delete')) {
      return 'Only users with required permissions can manage.'
    }

    return undefined
  }

  const handleTooltipEditOption = (
    cronJob: SdkModels.CronJob,
    userPermissions: string[] | undefined
  ) => {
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
      data: (cronjobId, data, cronJob, userPermissions) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJob?.name ?? 'Cron Job',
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
              color: getColor('gray30'),
              label: 'SETTINGS',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(cronjobId),
                      'pipelines'
                    )
                  ),
                },
              ],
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
                          `${data.navigateBasePath}/${cronJob?.id}/edit`
                        )
                      : undefined,
                  tooltip: handleTooltipEditOption(cronJob, userPermissions),
                  disabled:
                    !userPermissions?.includes('cronjob:update') ||
                    cronJob?.auto_generated,
                },
                {
                  label: 'Remove',
                  onClick: userPermissions?.includes('cronjob:delete')
                    ? navigateTo(
                        `${data.navigateBasePath}/${cronJob?.id}/remove`
                      )
                    : undefined,
                  tooltip: handleTooltipRemoveOption(cronJob, userPermissions),
                  disabled: !userPermissions?.includes('cronjob:delete'),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${cronJob?.id}/linked-resources`
                  ),
                },
              ],
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/edit[/]?$',
      data: (cronjobId, data, cronJob) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: cronJob
            ? [
                {
                  label: cronJob?.name,
                  list: [
                    {
                      label: 'All cron jobs',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add cron job',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(cronJob?.id)),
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines[/]?$',
      data: (cronjobId, data, cronJob) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJob?.name ?? 'Cron Job',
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
                url: path.join(data.navigateBasePath, String(cronjobId)),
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
                path.join(
                  data.navigateBasePath,
                  String(cronjobId),
                  'pipelines',
                  'add'
                )
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+[/]?$',
      data: (cronjobId, data, cronJob, _, pipeline) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJob?.name ?? 'Cron Job',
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
                url: path.join(data.navigateBasePath, String(cronjobId)),
              },
            },
            {
              label: pipeline?.name ?? 'Pipeline',
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(cronjobId),
                      'pipelines'
                    )
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(cronjobId),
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
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Remove',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(cronjobId),
                      'pipelines',
                      String(pipeline?.id),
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: (cronjobId, data, cronJob, _, pipeline) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJob?.name ?? 'Cron Job',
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
                url: path.join(data.navigateBasePath, String(cronjobId)),
              },
            },
            {
              label: pipeline?.name ?? 'Pipeline',
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(cronjobId),
                      'pipelines'
                    )
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(cronjobId),
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  String(cronjobId),
                  'pipelines',
                  String(pipeline?.id)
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/add[/]?$',
      data: (cronjobId, data, cronJob) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: [
            {
              label: cronJob?.name ?? 'Cron Job',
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
                url: path.join(data.navigateBasePath, String(cronjobId)),
              },
            },
            {
              label: 'Pipelines',
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(cronjobId),
                      'pipelines'
                    )
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      String(cronjobId),
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  String(cronjobId),
                  'pipelines'
                ),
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
      data: (cronjobId, data, cronJob) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: cronJob
            ? [
                {
                  label: `${cronJob.name}`,
                  list: [
                    {
                      label: 'All cron jobs',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add cron job',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(cronJob.id)),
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
                `${data.navigateBasePath}/${cronJob.id}/linked-resources/link`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/link[/]?$',
      data: (cronjobId, data, cronJob) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/link[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: cronJob
            ? [
                {
                  label: `${cronJob.name}`,
                  list: [
                    {
                      label: 'All cron jobs',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add cron job',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(cronJob.id)),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(cronJob.id),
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
        '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
      data: (cronjobId, data, cronJob) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: cronJob
            ? [
                {
                  label: `${cronJob.name}`,
                  list: [
                    {
                      label: 'All cron jobs',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add cron job',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(cronJob.id)),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(cronJob.id),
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
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs[/]?$',
      data: (cronjobId, data) => ({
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
              borderColor: getColor('cronJob'),
              color: getColor('cronJob'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(`${data.navigateBasePath}/actions`),
            },
            {
              label: 'ADD CRON JOB',
              backgroundColor: getColor('cronJob'),
              borderColor: getColor('cronJob'),
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/actions[/]?$',
      data: (cronjobId, data) => ({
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
      regex: '/projects/[0-9]+/environments/[0-9]+/cronjobs/add[/]?$',
      data: (cronjobId, data) => ({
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
      data: (cronjobId, data, cronJob) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/cronjobs/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbCronJob,
          subcrumbs: cronJob
            ? [
                {
                  label: cronJob?.name,
                  list: [
                    {
                      label: 'All cron jobs',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add cron job',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(data.navigateBasePath, String(cronJob?.id)),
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

export const useCronJobBreadcrumb = (
  {
    projectId,
    environmentId,
    cronjobId,
    resourceId,
    subResourceId,
    collectionId,
    pipelineId,
  }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    int(environmentId || collectionId),
    breadcrumbFetchOptions
  )
  const { data: cronJob } = useCronJob(
    int(cronjobId || resourceId),
    breadcrumbFetchOptions
  )
  const { data: pipeline } = usePipeline(
    int(pipelineId || subResourceId),
    breadcrumbFetchOptions
  )
  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute && environmentData) {
      const routeOptions = getCronJobBreadcrumb()

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(project, environmentData, profile?.id)
      setBreadcrumb({
        ...currentOptions.data(
          cronjobId || resourceId,
          genericData,
          cronJob,
          environmentData.current_user_permissions,
          pipeline
        ),
        path: location.pathname,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    project,
    profile?.id,
    pipeline,
    environmentData,
    projectId,
    location,
    cronJob,
    cronjobId,
  ])
  return {}
}
