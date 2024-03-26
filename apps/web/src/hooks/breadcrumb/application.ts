import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'
import path from 'path'

import type { HistoryLocationProps } from '../useLocation'
import type { Route } from './'
import {
  getPipelineIdFromParams,
  breadcrumbFetchOptions,
  getProfileBreadcrumb,
  navigateTo,
  getCrumbConfigurationOption,
  navigationModuleOptions,
  getLinkedResourceLabel,
  getResourceTypeToBeLinked,
} from './'
import type { CrumbProps } from 'src/components/BreadCrumbs'
import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import type { RouteParams as Params } from 'src/constants/routes'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { useBreadcrumb } from 'src/redux/breadcrumb'
import useApplication from 'src/services/hooks/application'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { joinPaths } from 'src/utils/joinPaths'
import { isDefined } from 'src/utils/type-guards'

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/applications[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/add[/]?$',
]

interface GetStaticData {
  navigateBasePath: '/projects/:projectId/environments/:environmentId/applications'
  breadcrumbApplications: CrumbProps[]
  applicationSslState: string
  isSslInactiveOrInaccessible: boolean
  isProjectOwner: boolean
}

interface DataProps {
  data: GetStaticData
  application: SdkModels.Application | undefined
  userPermissions: string[]
  applicationName: string
  pipelineName: string
  configFileName: string
  variableName: string
  applicationId: string
  sslCertificateId: string
  pipelineId: string
  variableId: string
  configFileId: string
}

interface BreadcrumbList {
  regex: string
  data(props: DataProps): Route
}

interface GetStaticDataProps {
  project: SdkModels.Project | undefined
  environment: SdkModels.Environment | undefined
  application: SdkModels.Application | undefined
  projectId: string
  environmentId: string
  isProjectOwner: boolean
}

const getStaticData = ({
  project,
  environment,
  application,
  projectId,
  environmentId,
  isProjectOwner,
}: GetStaticDataProps) => {
  const navigateBasePath = joinPaths([
    '/',
    'projects',
    projectId as ':projectId',
    'environments',
    environmentId as ':environmentId',
    'applications',
  ])
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })
  const getApplicationSslState = (application?: SdkModels.Application) => {
    if (application) {
      const wasDeployed = application.last_deployments?.live

      if (Array.isArray(application.ssl_certificates) && wasDeployed) {
        const hasSslActiveCertificates =
          application.ssl_certificates.at(0)?.active &&
          application.ssl_certificates.at(0)?.active !== undefined

        return hasSslActiveCertificates ? 'active' : 'inactive'
      }
    }

    return 'inaccessible'
  }

  const applicationSslState = getApplicationSslState(application)
  const isSslInactiveOrInaccessible = [
    'inaccessible',
    'inactive',
  ].includes(applicationSslState)

  const breadcrumbApplications: CrumbProps[] = [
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
      label: 'Applications',
      icon: {
        name: 'devices',
        bgColor: getColor('tailwind.purple.500'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(projectId, environmentId),
    },
  ]

  return {
    navigateBasePath,
    breadcrumbApplications,
    applicationSslState,
    isSslInactiveOrInaccessible,
    isProjectOwner,
  }
}

const getApplicationsBreadcrumb = (): BreadcrumbList[] => {
  const { breadcrumbsStyle } = getCrumbConfigurationOption(
    SdkModels.ResourceType.Application
  )

  return [
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/applications/actions[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/applications/actions[/]?$',
        meta: {
          breadcrumbsStyle: breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: 'All applications',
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/actions[/]?$',
      data: ({ data, applicationName, applicationId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: path.join(data.navigateBasePath, applicationId) },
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
      regex: '/projects/[0-9]+/environments/[0-9]+/applications[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/applications[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: '#786efd',
            backgroundColor: '#f2f2fa',
          },
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: 'All applications',
              list: [],
            },
          ],
          submenuButtons: [
            {
              label: 'actions',
              borderColor: getColor('tailwind.purple.500'),
              color: getColor('tailwind.purple.500'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'add application',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
      data: ({
        applicationId,
        data,
        applicationName,
        application,
        userPermissions,
        sslCertificateId,
      }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: '#786efd',
            backgroundColor: '#f2f2fa',
          },
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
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
          submenuButtons: [
            {
              title:
                (data.applicationSslState === 'inaccessible' &&
                  'In order to have an SSL Certificate this application needs to be successfully deployed at least once') ||
                (!!sslCertificateId &&
                  !userPermissions.includes('application:read') &&
                  'To access SSL Details is necessary read permission') ||
                (!sslCertificateId &&
                  !userPermissions.includes('application:update') &&
                  'Only users with required permissions can manage') ||
                undefined,
              icon:
                data.applicationSslState === 'inaccessible' ||
                data.applicationSslState === 'active'
                  ? 'lock'
                  : 'lockOpen',
              color:
                data.applicationSslState === 'active'
                  ? getColor('tailwind.green.600')
                  : getColor('tailwind.gray.400'),
              label: 'ssl',
              disabled:
                data.applicationSslState === 'inaccessible' ||
                (!!sslCertificateId &&
                  !userPermissions.includes('application:read')) ||
                (!sslCertificateId &&
                  !userPermissions.includes('application:update')),
              buttonType: ButtonType.OutlinedAuxiliary,
              notAppear: application && application.type !== 'web',
              typeAction: SubMenuButtonType.Link,
              onClick:
                (!!sslCertificateId &&
                  userPermissions.includes('application:read') &&
                  navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId
                    )
                  )) ||
                (!sslCertificateId &&
                  userPermissions.includes('application:update') &&
                  navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      'add'
                    )
                  )) ||
                undefined,
            },
            {
              label: 'deployments',
              buttonType: ButtonType.OutlinedSecondary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'deployments')
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/run-pipeline[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  applicationId as ':applicationId',
                  '#pipelines',
                ]),
              },
              list: [
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      applicationId as ':applicationId',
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/edit[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/remove[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/applications/add[/]?$',
      data: ({ data }) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/applications/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: 'All applications',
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/add[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'Configuration files',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  applicationId as ':applicationId',
                  '#files',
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+[/]?$',
      data: ({ applicationId, data, applicationName, configFileName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('tailwind.blue.250'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: configFileName,
              list: [
                {
                  label: 'All Configuration Files',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      applicationId as ':applicationId',
                      '#files',
                    ])
                  ),
                },
                {
                  label: 'Add Configuration File',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'files',
                      'add'
                    )
                  ),
                },
              ],
            },
          ],
          submenu: {
            deploy: true,
            actions: false,
            settings: false,
            edit: true,
            remove: true,
          },
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/edit[/]?$',
      data: ({
        applicationId,
        configFileId,
        data,
        applicationName,
        configFileName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('tailwind.blue.250'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: configFileName,
              list: [
                {
                  label: 'All Configuration Files',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      applicationId as ':applicationId',
                      '#files',
                    ])
                  ),
                },
                {
                  label: 'Add Configuration File',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'files',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'files',
                  configFileId
                ),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/remove[/]?$',
      data: ({
        applicationId,
        configFileId,
        data,
        applicationName,
        configFileName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('tailwind.blue.250'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: configFileName,
              list: [
                {
                  label: 'All Configuration Files',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      applicationId as ':applicationId',
                      '#files',
                    ])
                  ),
                },
                {
                  label: 'Add Configuration File',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'files',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'files',
                  configFileId
                ),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/add[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'Variables',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  applicationId as ':applicationId',
                  '#variables',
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+[/]?$',
      data: ({ applicationId, data, applicationName, variableName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('tailwind.blue.250'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: variableName,
              list: [
                {
                  label: 'All Variables',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      applicationId as ':applicationId',
                      '#variables',
                    ])
                  ),
                },
                {
                  label: 'Add Variable',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'variables',
                      'add'
                    )
                  ),
                },
              ],
            },
          ],
          submenu: {
            deploy: true,
            actions: false,
            settings: false,
            edit: true,
            remove: true,
          },
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/edit[/]?$',
      data: ({
        applicationId,
        variableId,
        data,
        applicationName,
        variableName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('tailwind.blue.250'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: variableName,
              list: [
                {
                  label: 'All Variables',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      applicationId as ':applicationId',
                      '#variables',
                    ])
                  ),
                },
                {
                  label: 'Add Variable',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'variables',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'variables',
                  variableId
                ),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/remove[/]?$',
      data: ({
        applicationId,
        variableId,
        data,
        applicationName,
        variableName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                  active: window.location.pathname.includes(
                    data.navigateBasePath
                  ),
                  activeColor: getColor('tailwind.blue.250'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],

              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: variableName,
              list: [
                {
                  label: 'All Variables',
                  onClick: navigateTo(
                    joinPaths([
                      data.navigateBasePath,
                      applicationId as ':applicationId',
                      '#variables',
                    ])
                  ),
                },
                {
                  label: 'Add Variable',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'variables',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'variables',
                  variableId
                ),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deploy[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deploy[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            { label: 'Deploy', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/add[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificates',
              list: [],
            },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificates',
              list: [],
            },
          ],
          submenu: {
            deploy: true,
            actions: {
              previousActions: true,
            },
            edit: false,
            remove: true,
          },
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/remove[/]?$',
      data: ({ applicationId, data, applicationName, sslCertificateId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificates',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
              },
            },
            { label: 'Remove', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/run-pipeline[/]?$',
      data: ({ applicationId, applicationName, data, sslCertificateId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/run-pipeline[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificate',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
              },
            },
            { label: 'Run Pipeline', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        applicationId,
        data,
        applicationName,
        pipelineId,
        pipelineName,
        sslCertificateId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificate',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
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
                      applicationId as ':applicationId',
                      'ssl-certificates',
                      sslCertificateId as ':sslCertificateId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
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
            actions: false,
            settings: false,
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
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({
        data,
        applicationId,
        applicationName,
        pipelineId,
        pipelineName,
        sslCertificateId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificate',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
              },
            },
            {
              label: pipelineName,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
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
                      applicationId as ':applicationId',
                      'ssl-certificates',
                      sslCertificateId as ':sslCertificateId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({
        applicationId,
        data,
        applicationName,
        pipelineId,
        pipelineName,
        sslCertificateId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificate',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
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
                      applicationId as ':applicationId',
                      'ssl-certificates',
                      sslCertificateId as ':sslCertificateId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/add[/]?$',
      data: ({ applicationId, data, applicationName, sslCertificateId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(path.join(data.navigateBasePath)),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificate',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  applicationId as ':applicationId',
                  'ssl-certificates',
                  sslCertificateId as ':sslCertificateId',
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({
        applicationId,
        pipelineId,
        data,
        applicationName,
        pipelineName,
        sslCertificateId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificate',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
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
                      applicationId as ':applicationId',
                      'ssl-certificates',
                      sslCertificateId as ':sslCertificateId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({
        applicationId,
        pipelineId,
        data,
        applicationName,
        pipelineName,
        sslCertificateId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificate',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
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
                      applicationId as ':applicationId',
                      'ssl-certificates',
                      sslCertificateId as ':sslCertificateId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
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
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/actions[/]?$',
      data: ({ data, applicationName, applicationId, sslCertificateId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: { url: path.join(data.navigateBasePath, applicationId) },
            },
            {
              label: 'SSL Certificate',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
              },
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({
        pipelineId,
        applicationId,
        data,
        applicationName,
        pipelineName,
        sslCertificateId,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'SSL Certificate',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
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
                      applicationId as ':applicationId',
                      'ssl-certificates',
                      sslCertificateId as ':sslCertificateId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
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
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/add[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  applicationId as ':applicationId',
                  '#pipelines',
                ]),
              },
              list: [],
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        applicationId,
        pipelineId,
        data,
        applicationName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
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
                      applicationId as ':applicationId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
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
            settings: false,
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
                  applicationId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/edit[/]?$',
      data: ({
        applicationId,
        pipelineId,
        data,
        applicationName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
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
                      applicationId as ':applicationId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'pipelines',
                  pipelineId
                ),
              },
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/actions[/]?$',
      data: ({
        applicationId,
        pipelineId,
        data,
        applicationName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/actions[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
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
                      applicationId as ':applicationId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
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
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: ({
        applicationId,
        pipelineId,
        data,
        applicationName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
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
                      applicationId as ':applicationId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: ({
        applicationId,
        pipelineId,
        data,
        applicationName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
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
                      applicationId as ':applicationId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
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
          submenu: {
            deploy: true,
          },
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: ({
        applicationId,
        pipelineId,
        data,
        applicationName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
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
                      applicationId as ':applicationId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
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
                  applicationId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: ({
        pipelineId,
        applicationId,
        data,
        applicationName,
        pipelineName,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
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
                      applicationId as ':applicationId',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'pipelines',
                      'add'
                    )
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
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
                  applicationId,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  applicationId as ':applicationId',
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: [
            {
              label: applicationName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(path.join(data.navigateBasePath, 'add')),
                },
              ],
              link: {
                url: path.join(data.navigateBasePath, applicationId),
              },
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  data.navigateBasePath,
                  applicationId as ':applicationId',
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
  ]
}

// TODO: move this to a more generic place, in some 'utils' folder
function getVariableIdFromParams({
  params,
}: {
  params: Pick<
    Params,
    | 'variableId'
    | 'configFileId'
    | 'childSubResourceType'
    | 'childSubResourceId'
    | 'subResourceType'
    | 'subResourceId'
    | 'resourceType'
    | 'resourceId'
  >
}) {
  const VARIABLE_RESOURCE_TYPES = [
    'variables',
    'files',
  ]

  const resourceType = params.resourceType as ResourceTypePlural | undefined
  if (isDefined(resourceType) && VARIABLE_RESOURCE_TYPES.includes(resourceType))
    return params.resourceId

  const subResourceType = params.subResourceType as
    | ResourceTypePlural
    | undefined
  if (
    isDefined(subResourceType) &&
    VARIABLE_RESOURCE_TYPES.includes(subResourceType)
  )
    return params.subResourceId

  const childSubResourceType = params.childSubResourceType as
    | ResourceTypePlural
    | undefined
  if (
    isDefined(childSubResourceType) &&
    VARIABLE_RESOURCE_TYPES.includes(childSubResourceType)
  )
    return params.childSubResourceId

  return params.variableId || params.configFileId
}

function getApplicationIdFromParams({
  params,
}: {
  params: Pick<
    Params,
    | 'applicationId'
    | 'parentResourceType'
    | 'parentResourceId'
    | 'resourceType'
    | 'resourceId'
  >
}) {
  const resourceType = params.resourceType as ResourceTypePlural | undefined
  if (isDefined(resourceType) && resourceType === 'applications')
    return params.resourceId

  const parentResourceType = params.parentResourceType as
    | ResourceTypePlural
    | undefined
  if (isDefined(parentResourceType) && parentResourceType === 'applications')
    return params.parentResourceId

  return params.applicationId
}

const useApplicationBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const pipelineId = getPipelineIdFromParams({ params: urlParams })
  const variableId = getVariableIdFromParams({ params: urlParams })
  const applicationId = getApplicationIdFromParams({ params: urlParams })

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: pipeline } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )

  const { data: variable } = useVariable({ variableId: int(variableId) })

  const { data: application } = useApplication(
    int(applicationId),
    breadcrumbFetchOptions
  )

  const sslCertificate = application?.ssl_certificates?.at(0)
  const sslCertificateId = sslCertificate
    ? String(sslCertificate.id)
    : urlParams.subResourceId

  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )
    if (!isCurrentRoute) return

    const routeOptions = getApplicationsBreadcrumb()
    const currentOptions = routeOptions.find(({ regex }) =>
      location.pathname.match(regex)
    )
    if (!currentOptions) return

    const genericData = getStaticData({
      project,
      environment,
      application,
      isProjectOwner:
        !!project && !!profile && project.created_by_user?.id === profile.id,
      projectId: projectId ? String(projectId) : '',
      environmentId: environmentId ? String(environmentId) : '',
    })

    setBreadcrumb({
      ...currentOptions.data({
        data: genericData,
        applicationId: applicationId ? String(applicationId) : '',
        pipelineId: pipelineId ? String(pipelineId) : '',
        variableId: variableId ? String(variableId) : '',
        configFileId: variableId ? String(variableId) : '',
        sslCertificateId: sslCertificateId ?? '',
        applicationName: application?.name ?? 'Application',
        pipelineName: pipeline?.name ?? 'Pipeline',
        configFileName: variable?.key ?? 'Configuration file',
        variableName: variable?.key ?? 'Variable',
        application,
        userPermissions: environment?.current_user_permissions ?? [],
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
    application,
    applicationId,
    variable,
    variableId,
    sslCertificateId,
  ])
  return {}
}

export {
  getPipelineIdFromParams,
  getVariableIdFromParams,
  useApplicationBreadcrumb,
}
