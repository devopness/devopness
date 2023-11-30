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
import useApplication from 'src/services/hooks/application'
import useEnvironment from 'src/services/hooks/environment'
import usePipeline from 'src/services/hooks/pipeline'
import useProject from 'src/services/hooks/project'
import useStaticResourceType from 'src/services/hooks/staticResourceType'
import { useVariable } from 'src/services/hooks/variables'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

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

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/applications[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+[/]?$',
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
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/run-pipeline[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/link/[a-z-]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/actions[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/add[/]?$',
]

interface GetStaticData {
  navigateBasePath: string
  breadcrumbApplications: CrumbProps[]
  applicationActionOptions: any
  applicationSslState: string
  isSslInactiveOrInaccessible: boolean
  isProjectOwner: boolean
}

interface DataProps {
  data: GetStaticData
  application: SdkModels.Application | undefined
  variable: SdkModels.Variable | undefined
  userPermissions: string[]
  pipeline: SdkModels.Pipeline | undefined
  applicationName: string
  pipelineName: string
  configFileName: string
  variableName: string
  applicationId: string
  sslCertificateId: string
  pipelineId: string
  variableId: string
  configFileId: string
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
  application: SdkModels.Application | undefined
  applicationId: string
  projectId: string
  environmentId: string
  isProjectOwner: boolean
}

const getStaticData = ({
  project,
  environment,
  application,
  applicationId,
  projectId,
  environmentId,
  isProjectOwner,
}: GetStaticDataProps) => {
  const navigateBasePath = path.join(
    '/',
    'projects',
    projectId,
    'environments',
    environmentId,
    'applications'
  )
  const profileBreadcrumb = getProfileBreadcrumb({ project, isProjectOwner })

  const applicationSslState = getApplicationSslState(application)
  const isSslInactiveOrInaccessible = [
    'inaccessible',
    'inactive',
  ].includes(applicationSslState)

  const applicationActionOptions = [
    {
      label: 'Configuration files',
      onClick: navigateTo(path.join(navigateBasePath, applicationId, 'files')),
      active: window.location.pathname.includes('files'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Variables',
      onClick: navigateTo(
        path.join(navigateBasePath, applicationId, 'variables')
      ),
      active: window.location.pathname.includes('variables'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Deploy',
      onClick: navigateTo(
        path.join(navigateBasePath, applicationId, 'run-pipeline')
      ),
      active: window.location.pathname.includes('deploy'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Deployments',
      onClick: navigateTo(
        path.join(navigateBasePath, applicationId, 'deployments')
      ),
      active: window.location.pathname.includes('deployments'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'Pipelines',
      onClick: navigateTo(
        path.join(navigateBasePath, applicationId, 'pipelines')
      ),
      active:
        window.location.pathname.includes('pipelines') &&
        !window.location.pathname.includes('ssl-certificates'),
      activeColor: getColor('navigationActivePage'),
    },
    {
      label: 'SSL Certificates',
      onClick: navigateTo(
        path.join(navigateBasePath, applicationId, 'ssl-certificates')
      ),
      active: window.location.pathname.includes('ssl-certificates'),
      activeColor: getColor('navigationActivePage'),
    },
  ]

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
    applicationActionOptions,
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
              link: { url: `${data.navigateBasePath}/${applicationId}` },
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
              label: 'Actions',
              borderColor: getColor('tailwind.purple.500'),
              color: getColor('tailwind.purple.500'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(path.join(data.navigateBasePath, 'actions')),
            },
            {
              label: 'ADD APPLICATION',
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
          submenuButtons: [
            {
              color: getColor('gray30'),
              label: 'SETTINGS',
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Configuration files',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, applicationId, 'files')
                  ),
                },
                {
                  label: 'Variables',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, applicationId, 'variables')
                  ),
                },
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, applicationId, 'pipelines')
                  ),
                },
              ],
            },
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
                  ? getColor('success50')
                  : getColor('gray30'),
              label: 'SSL',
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
              label: 'DEPLOYMENTS',
              buttonType: ButtonType.OutlinedSecondary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'deployments')
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'run-pipeline')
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
                  onClick: userPermissions.includes('application:update')
                    ? navigateTo(
                        path.join(data.navigateBasePath, applicationId, 'edit')
                      )
                    : undefined,
                  tooltip: userPermissions.includes('application:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('application:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions.includes('application:delete')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          applicationId,
                          'remove'
                        )
                      )
                    : undefined,
                  tooltip: userPermissions.includes('application:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('application:delete'),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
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
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'pipelines'
                ),
              },
              list: [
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files[/]?$',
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
              list: data.applicationActionOptions,
            },
          ],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'run-pipeline')
              ),
            },
            {
              label: 'ADD CONFIGURATION FILE',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'files', 'add')
              ),
            },
          ],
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
              list: data.applicationActionOptions,
              link: {
                url: path.join(data.navigateBasePath, applicationId, 'files'),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+[/]?$',
      data: ({
        applicationId,
        data,
        applicationName,
        configFileId,
        configFileName,
        userPermissions,
      }) => ({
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
                  activeColor: getColor('navigationActivePage'),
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
              list: data.applicationActionOptions,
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
                  label: 'Edit',
                  onClick: userPermissions.includes('application:update')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          applicationId,
                          'files',
                          configFileId,
                          'edit'
                        )
                      )
                    : undefined,
                  tooltip: userPermissions.includes('application:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('application:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions.includes('application:delete')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          applicationId,
                          'files',
                          configFileId,
                          'remove'
                        )
                      )
                    : undefined,
                  tooltip: userPermissions.includes('application:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('application:delete'),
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
                  activeColor: getColor('navigationActivePage'),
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
              list: data.applicationActionOptions,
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
                  activeColor: getColor('navigationActivePage'),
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
              list: data.applicationActionOptions,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables[/]?$',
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
              list: data.applicationActionOptions,
            },
          ],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'run-pipeline')
              ),
            },
            {
              label: 'ADD VARIABLE',
              typeAction: SubMenuButtonType.Link,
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
              list: data.applicationActionOptions,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'variables'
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+[/]?$',
      data: ({
        variableId,
        applicationId,
        data,
        applicationName,
        variableName,
        userPermissions,
      }) => ({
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
                  activeColor: getColor('navigationActivePage'),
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
              list: data.applicationActionOptions,
            },
          ],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'run-pipeline')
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
                  onClick: userPermissions.includes('application:update')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          applicationId,
                          'variables',
                          variableId,
                          'edit'
                        )
                      )
                    : undefined,
                  tooltip: userPermissions.includes('application:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('application:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions.includes('application:delete')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          applicationId,
                          'variables',
                          variableId,
                          'remove'
                        )
                      )
                    : undefined,
                  tooltip: userPermissions.includes('application:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions.includes('application:delete'),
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
                  activeColor: getColor('navigationActivePage'),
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
              list: data.applicationActionOptions,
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
                  activeColor: getColor('navigationActivePage'),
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
              list: data.applicationActionOptions,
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
            { label: 'Deploy', list: data.applicationActionOptions },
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
              list: data.applicationActionOptions,
            },
          ],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'run-pipeline')
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+[/]?$',
      data: ({
        applicationId,
        sslCertificateId,
        data,
        applicationName,
        userPermissions,
      }) => ({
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
              list: data.applicationActionOptions,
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
                path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
                  'actions'
                )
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
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines'
                    )
                  ),
                },
              ],
            },
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
                  'run-pipeline'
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
                  label: 'Remove',
                  disabled:
                    !!sslCertificateId ||
                    !userPermissions.includes('application:update'),
                  onClick: userPermissions.includes('application:update')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          applicationId,
                          'ssl-certificates',
                          sslCertificateId,
                          'remove'
                        )
                      )
                    : undefined,
                  color: Colors.failed,
                  tooltip: !userPermissions.includes('application:update')
                    ? 'Only users with required permissions can manage'
                    : undefined,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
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
              list: data.applicationActionOptions,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/linked-resources[/]?$',
      data: ({ applicationId, data, applicationName, sslCertificateId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/linked-resources[/]?$',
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
              list: data.applicationActionOptions,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
              },
            },
            { label: 'Linked resources', list: [] },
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
              list: data.applicationActionOptions,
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
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
                  'pipelines'
                ),
              },
              list: [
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
            { label: 'Run Pipeline', list: [] },
          ],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines[/]?$',
      data: ({ applicationId, data, applicationName, sslCertificateId }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/pipelines[/]?$',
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
              list: data.applicationActionOptions,
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId
                ),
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
        pipeline,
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
              list: data.applicationActionOptions,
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
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines'
                    )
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
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              label: 'STEPS',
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
            {
              label: 'DEPLOY',
              buttonType: ButtonType.Primary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
                  'run-pipeline'
                ),
                { state: { pipeline } }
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
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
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
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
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
              list: data.applicationActionOptions,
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
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines'
                    )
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
              list: data.applicationActionOptions,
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
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines'
                    )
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
              list: data.applicationActionOptions,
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
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'ssl-certificates',
                  sslCertificateId,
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
              list: data.applicationActionOptions,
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
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines'
                    )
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
          submenuButtons: [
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
              list: data.applicationActionOptions,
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
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines'
                    )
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
              link: { url: `${data.navigateBasePath}/${applicationId}` },
            },
            {
              label: 'SSL Certificate',
              list: data.applicationActionOptions,
              link: {
                url: `${data.navigateBasePath}/${applicationId}/ssl-certificates/${sslCertificateId}`,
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
              list: data.applicationActionOptions,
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
                    path.join(
                      data.navigateBasePath,
                      applicationId,
                      'ssl-certificates',
                      sslCertificateId,
                      'pipelines'
                    )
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
                  'pipelines'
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines[/]?$',
      data: ({ applicationId, data, applicationName }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines[/]?$',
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
              list: [],
            },
          ],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'run-pipeline')
              ),
            },
            {
              label: 'ADD PIPELINE',
              typeAction: SubMenuButtonType.Link,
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
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    path.join(data.navigateBasePath, applicationId, 'pipelines')
                  ),
                },
              ],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
                  'pipelines'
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+[/]?$',
      data: ({
        applicationId,
        pipelineId,
        data,
        applicationName,
        userPermissions,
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
                    path.join(data.navigateBasePath, applicationId, 'pipelines')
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
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'pipelines')
              ),
            },
          ],
          submenuButtons: [
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              borderColor: getColor('primary'),
              label: 'DEPLOY',
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'run-pipeline')
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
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
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Dropdown,
              tooltip: { value: 'More' },
              hideDropdownIcon: true,
              icon: 'more',
              list: [
                {
                  disabled: !userPermissions.includes('application:update'),
                  label: 'Edit',
                  onClick: userPermissions.includes('application:update')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          applicationId,
                          'pipelines',
                          pipelineId,
                          'edit'
                        )
                      )
                    : undefined,
                  tooltip: !userPermissions.includes('application:update')
                    ? 'Only users with required permissions can manage.'
                    : undefined,
                },
                {
                  disabled: !userPermissions.includes('application:delete'),
                  label: 'Remove',
                  color: Colors.failed,
                  onClick: userPermissions.includes('application:delete')
                    ? navigateTo(
                        path.join(
                          data.navigateBasePath,
                          applicationId,
                          'pipelines',
                          pipelineId,
                          'remove'
                        )
                      )
                    : undefined,
                  tooltip: !userPermissions.includes('application:delete')
                    ? 'Only users with required permissions can manage.'
                    : undefined,
                },
              ],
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
                    path.join(data.navigateBasePath, applicationId, 'pipelines')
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
                    path.join(data.navigateBasePath, applicationId, 'pipelines')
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
                    path.join(data.navigateBasePath, applicationId, 'pipelines')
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
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                path.join(data.navigateBasePath, applicationId, 'run-pipeline')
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
                    path.join(data.navigateBasePath, applicationId, 'pipelines')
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
                    path.join(data.navigateBasePath, applicationId, 'pipelines')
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
                  'pipelines'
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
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
              label: 'Linked resources',
              list: [],
              link: {
                url: path.join(
                  data.navigateBasePath,
                  applicationId,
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources[/]?$',
      data: ({
        applicationId,
        data,
        applicationName,
        resourcesCanBeLinkedTo,
      }) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources[/]?$',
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
                      applicationId,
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
  ]
}

// TODO: move this to a more generic place, in some 'utils' folder
function getVariableIdFromParams({
  params,
}: {
  params: Pick<
    Params,
    'variableId' | 'configFileId' | 'subResourceType' | 'subResourceId'
  >
}) {
  const { subResourceType } = params
  if (!isDefined(subResourceType))
    return params.variableId || params.configFileId
  if (
    [
      'variables',
      'files',
    ].includes(subResourceType)
  )
    return params.subResourceId
  return undefined
}

// TODO: move this to a more generic place, in some 'utils' folder
function getPipelineIdFromParams({
  params,
}: {
  params: Pick<
    Params,
    | 'pipelineId'
    | 'childSubResourceType'
    | 'childSubResourceId'
    | 'subResourceType'
    | 'subResourceId'
  >
}) {
  const { pipelineId } = params
  if (isDefined(pipelineId)) return pipelineId
  if (params.childSubResourceType === 'pipelines')
    return params.childSubResourceId
  if (params.subResourceType === 'pipelines') return params.subResourceId
  return undefined
}

const useApplicationBreadcrumb = (
  { projectId, ...urlParams }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const environmentId = urlParams.environmentId || urlParams.collectionId
  const pipelineId = getPipelineIdFromParams({ params: urlParams })
  const variableId = getVariableIdFromParams({ params: urlParams })
  const applicationId = urlParams.applicationId || urlParams.resourceId

  const { data: project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    int(environmentId),
    breadcrumbFetchOptions
  )
  const { data: pipeline } = usePipeline(
    int(pipelineId),
    breadcrumbFetchOptions
  )

  const { data: variable } = useVariable(int(variableId))

  const { data: application } = useApplication(
    int(applicationId),
    breadcrumbFetchOptions
  )
  const { data: staticApplicationData } = useStaticResourceType('application')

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
      applicationId: applicationId ? String(applicationId) : '',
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
        variable,
        userPermissions: environment?.current_user_permissions ?? [],
        pipeline,
        resourcesCanBeLinkedTo:
          staticApplicationData?.can_be_parent_of
            .concat(staticApplicationData.can_be_child_of)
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
