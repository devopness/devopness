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
import useEnvironment from 'src/services/hooks/environment'
import type { PipelineActions } from 'src/services/hooks/pipeline'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useSshkey from 'src/services/hooks/sshKey'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import int from 'src/utils/int'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines[/]?$',
  'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/add[/]?$',
  'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbSshKey: CrumbProps[]
  isProjectOwner: boolean
}

interface DataProps {
  data: GetStaticData
  pipelineId: string
  pipelineName: string
  pipeline:
    | (ReturnType<typeof usePipeline>['data'] & {
        actions: PipelineActions
      })
    | undefined
  sshKey: SdkModels.SshKey | undefined
  userPermissions: string[]
  sshKeyId: string
  sshKeyName: string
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
}: GetStaticDataProps): GetStaticData => {
  const navigateBasePath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'ssh-keys'
  )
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
              label: 'Actions',
              borderColor: getColor('tailwind.red.400'),
              color: getColor('tailwind.red.400'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'ADD SSH key',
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
              link: { url: `${data.navigateBasePath}/${sshKeyId}` },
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
      data: ({ sshKeyId, data, sshKeyName, userPermissions }) => ({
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
          submenuButtons: [
            {
              label: 'ACTIONS',
              borderColor: getColor('primary'),
              color: getColor('primary'),
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, sshKeyId, 'actions')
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
                    path.join(data.navigateBasePath, sshKeyId, 'pipelines')
                  ),
                },
              ],
            },
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, sshKeyId, 'run-pipeline')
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
                  onClick: userPermissions.includes('ssh-key:update')
                    ? navigateTo(
                        path.join(data.navigateBasePath, sshKeyId, 'edit')
                      )
                    : undefined,
                  tooltip: userPermissions.includes('ssh-key:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('ssh-key:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions.includes('ssh-key:delete')
                    ? navigateTo(
                        path.join(data.navigateBasePath, sshKeyId, 'remove')
                      )
                    : undefined,
                  tooltip: userPermissions.includes('ssh-key:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('ssh-key:delete'),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      sshKeyId,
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
                url: path.join(data.navigateBasePath, sshKeyId, 'pipelines'),
              },
              list: [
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
            { label: 'Run Pipeline', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines[/]?$',
      data: ({ sshKeyId, data, sshKeyName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines[/]?$',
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
            { label: 'Pipelines', list: [] },
          ],
          submenuButtons: [
            {
              label: 'ADD PIPELINE',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, sshKeyId, 'pipelines', 'add')
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        'projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        data,
        pipelineId,
        pipelineName,
        sshKeyId,
        sshKeyName,
        pipeline,
      }) => ({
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
                    path.join(data.navigateBasePath, sshKeyId, 'pipelines')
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
          submenuButtons: [
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, sshKeyId, 'run-pipeline'),
                { state: { pipeline: JSON.stringify(pipeline) } }
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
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
                      sshKeyId,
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
                      sshKeyId,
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
              label: 'All Pipelines',
              list: [],
              link: {
                url: path.join(data.navigateBasePath, sshKeyId, 'pipelines'),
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
                    path.join(data.navigateBasePath, sshKeyId, 'pipelines')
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
                    path.join(data.navigateBasePath, sshKeyId, 'pipelines')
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
      data: ({
        sshKeyId,
        pipelineId,
        data,
        sshKeyName,
        pipelineName,
        pipeline,
      }) => ({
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
                    path.join(data.navigateBasePath, sshKeyId, 'pipelines')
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
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, sshKeyId, 'run-pipeline'),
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
                    path.join(data.navigateBasePath, sshKeyId, 'pipelines')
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
                    path.join(data.navigateBasePath, sshKeyId, 'pipelines')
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
                url: path.join(data.navigateBasePath, sshKeyId, 'pipelines'),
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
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
        '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources[/]?$',
      data: ({ data, sshKeyId, sshKeyName, resourcesCanBeLinkedTo }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/ssh-keys/[0-9]+/linked-resources[/]?$',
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
                      sshKeyId,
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  sshKeyId,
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
  const sshKeyId = urlParams.sshKeyId || urlParams.resourceId
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const pipelineId = urlParams.pipelineId || urlParams.subResourceId

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: sshKey } = useSshkey(int(sshKeyId), breadcrumbFetchOptions)
  const { setBreadcrumb } = useBreadcrumb()
  const { data: pipeline, addPipelineAction } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )
  const { data: staticSshKeyData } = useStaticResourceType('ssh-key')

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
        sshKey,
        sshKeyId: sshKeyId ? String(sshKeyId) : '',
        sshKeyName: sshKey?.name ?? 'SSH Key',
        pipelineId: pipelineId ? String(pipelineId) : '',
        pipelineName: pipeline?.name ?? 'Pipeline',
        userPermissions: environment?.current_user_permissions ?? [],
        pipeline: { ...pipeline, actions: { addPipelineAction } },
        resourcesCanBeLinkedTo:
          staticSshKeyData?.can_be_parent_of
            .concat(staticSshKeyData.can_be_child_of)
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
    sshKey,
    sshKeyId,
    pipelineId,
    pipeline,
  ])
  return {}
}
