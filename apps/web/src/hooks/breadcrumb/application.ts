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
import useApplication from 'src/services/hooks/application'
import useConfigFile from 'src/services/hooks/configFile'
import useEnvironment from 'src/services/hooks/environment'
import { usePipeline } from 'src/services/hooks/pipeline/pipeline'
import useProject from 'src/services/hooks/project'
import useVariable from 'src/services/hooks/variable'
import int from 'src/utils/int'

const getApplicationSslState = (application: SdkModels.Application): string => {
  if (application) {
    const wasDeployed = application.last_deployments?.live

    if (Array.isArray(application.ssl_certificates) && wasDeployed) {
      const hasSslActiveCertificates =
        application.ssl_certificates[0]?.active &&
        application.ssl_certificates[0]?.active !== undefined

      return hasSslActiveCertificates ? 'active' : 'inactive'
    }
  }

  return 'inaccessible'
}

const ROUTES = [
  '/projects/[0-9]+/environments/[0-9]+/applications[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deploy[/]?$',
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
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/link[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/actions[/]?$',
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

interface BreadcrumbList {
  regex: string
  data(
    params: Params,
    data: GetStaticData,
    application: SdkModels.Application,
    variable: SdkModels.Variable,
    userPermissions: string[] | undefined,
    pipeline: SdkModels.Pipeline | undefined
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  environment: SdkModels.Environment,
  application: SdkModels.Application,
  profileId: number | undefined,
  params: Params
): GetStaticData => {
  const isProjectOwner =
    !!profileId && project?.created_by_user?.id === profileId
  const navigateBasePath = `/projects/${project.id}/environments/${environment.id}/applications`
  const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

  const applicationSslState = application && getApplicationSslState(application)
  const isSslInactiveOrInaccessible = ['inaccessible', 'inactive'].includes(
    applicationSslState
  )

  const applicationActionOptions = application
    ? [
        {
          label: 'Configuration files',
          onClick: navigateTo(
            `${navigateBasePath}/${
              params.applicationId || params.resourceId
            }/files/`
          ),
          active: window.location.pathname.includes('files'),
          activeColor: getColor('navigationActivePage'),
        },
        {
          label: 'Variables',
          onClick: navigateTo(
            `${navigateBasePath}/${
              params.applicationId ?? params.resourceId
            }/variables/`
          ),
          active: window.location.pathname.includes('variables'),
          activeColor: getColor('navigationActivePage'),
        },
        {
          label: 'Deploy',
          onClick: navigateTo(
            `${navigateBasePath}/${
              params.applicationId || params.resourceId
            }/deploy/`
          ),
          active: window.location.pathname.includes('/deploy/'),
          activeColor: getColor('navigationActivePage'),
        },
        {
          label: 'Deployments',
          onClick: navigateTo(
            `${navigateBasePath}/${
              params.applicationId || params.resourceId
            }/deployments/`
          ),
          active: window.location.pathname.includes('deployments'),
          activeColor: getColor('navigationActivePage'),
        },
        {
          label: 'Pipelines',
          onClick: navigateTo(
            `${navigateBasePath}/${
              params.applicationId || params.resourceId
            }/pipelines/`
          ),
          active: window.location.pathname.includes('/pipelines/'),
          activeColor: getColor('navigationActivePage'),
        },
        {
          label: 'SSL Certificates',
          onClick: navigateTo(
            `${navigateBasePath}/${
              params.applicationId || params.resourceId
            }/ssl-certificates/`
          ),
          active: window.location.pathname.includes('ssl-certificates'),
          activeColor: getColor('navigationActivePage'),
        },
      ]
    : []

  const breadcrumbApplications: CrumbProps[] = [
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
      label: 'Applications',
      icon: {
        name: 'devices',
        bgColor: getColor('applications'),
      },
      onClick: navigateTo(navigateBasePath),
      list: navigationModuleOptions(project.id, environment.id),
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
      data: (params, data) => ({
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
      regex: '/projects/[0-9]+/environments/[0-9]+/applications[/]?$',
      data: (params, data) => ({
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
              borderColor: getColor('applications'),
              color: getColor('applications'),
              typeAction: SubMenuButtonType.Link,
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(`${data.navigateBasePath}/actions/`),
            },
            {
              label: 'ADD APPLICATION',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(`${data.navigateBasePath}/add/`),
            },
          ],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
      data: (params, data, application, _configFile, userPermissions) => ({
        regex: '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: '#786efd',
            backgroundColor: '#f2f2fa',
          },
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                },
              ]
            : [],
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
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/files/`
                  ),
                },
                {
                  label: 'Variables',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/variables/`
                  ),
                },
                {
                  label: 'Pipelines',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/pipelines/`
                  ),
                },
              ],
            },
            {
              title:
                (data.applicationSslState === 'inaccessible' &&
                  'In order to have an SSL Certificate this application needs to be successfully deployed at least once') ||
                (application?.ssl_certificates[0] &&
                  !userPermissions?.includes('application:read') &&
                  'To access SSL Details is necessary read permission') ||
                (!application?.ssl_certificates[0] &&
                  !userPermissions?.includes('application:update') &&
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
                !application ||
                data.applicationSslState === 'inaccessible' ||
                (application?.ssl_certificates[0] &&
                  !userPermissions?.includes('application:read')) ||
                (!application?.ssl_certificates[0] &&
                  !userPermissions?.includes('application:update')),
              buttonType: ButtonType.OutlinedAuxiliary,
              notAppear: application && application?.type !== 'web',
              typeAction: SubMenuButtonType.Link,
              onClick:
                (application?.ssl_certificates[0] &&
                  userPermissions?.includes('application:read') &&
                  navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/ssl-certificates/${application?.ssl_certificates[0]?.id}`
                  )) ||
                (!application?.ssl_certificates[0] &&
                  userPermissions?.includes('application:update') &&
                  navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/ssl-certificates/add`
                  )) ||
                undefined,
            },
            {
              label: 'DEPLOYMENTS',
              buttonType: ButtonType.OutlinedSecondary,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/deployments/`
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/deploy/`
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
                  onClick: userPermissions?.includes('application:update')
                    ? navigateTo(
                        `${data.navigateBasePath}/${
                          params.applicationId || params.resourceId
                        }/edit/`
                      )
                    : undefined,
                  tooltip: userPermissions?.includes('application:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('application:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions?.includes('application:delete')
                    ? navigateTo(
                        `${data.navigateBasePath}/${
                          params.applicationId || params.resourceId
                        }/remove/`
                      )
                    : undefined,
                  tooltip: userPermissions?.includes('application:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('application:delete'),
                  color: Colors.failed,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/linked-resources/`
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/edit[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/remove[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                { label: 'Remove', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex: '/projects/[0-9]+/environments/[0-9]+/applications/add[/]?$',
      data: (params, data) => ({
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
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'Configuration files',
                  list: data.applicationActionOptions,
                },
              ]
            : [],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/deploy/`
              ),
            },
            {
              label: 'ADD CONFIGURATION FILE',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/files/add/`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/add[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'Configuration files',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
                      'files'
                    ),
                  },
                },
                { label: 'Add', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+[/]?$',
      data: (params, data, application, variable, userPermissions) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs:
            application && variable
              ? [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id)
                      ),
                    },
                  },
                  {
                    label: variable.key,
                    list: data.applicationActionOptions,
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
                  onClick: userPermissions?.includes('application:update')
                    ? navigateTo(
                        `${data.navigateBasePath}/${application?.id}/files/${variable?.id}/edit`
                      )
                    : undefined,
                  tooltip: userPermissions?.includes('application:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('application:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions?.includes('application:delete')
                    ? navigateTo(
                        `${data.navigateBasePath}/${application?.id}/files/${variable?.id}/remove`
                      )
                    : undefined,
                  tooltip: userPermissions?.includes('application:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('application:delete'),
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
      data: (params, data, application, variable) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs:
            application && variable
              ? [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id)
                      ),
                    },
                  },
                  {
                    label: variable.key,
                    list: data.applicationActionOptions,
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id),
                        'files',
                        String(variable.id)
                      ),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/remove[/]?$',
      data: (params, data, application, variable) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs:
            application && variable
              ? [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id)
                      ),
                    },
                  },
                  {
                    label: variable.key,
                    list: data.applicationActionOptions,
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id),
                        'files',
                        String(variable.id)
                      ),
                    },
                  },
                  { label: 'Remove', list: [] },
                ]
              : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(`${data.navigateBasePath}/`),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'Variables',
                  list: data.applicationActionOptions,
                },
              ]
            : [],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/deploy/`
              ),
            },
            {
              label: 'ADD VARIABLE',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/variables/add/`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/add[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'Variables',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
                      'variables'
                    ),
                  },
                },
                { label: 'Add', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+[/]?$',
      data: (params, data, application, variable, userPermissions) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs:
            application && variable
              ? [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id)
                      ),
                    },
                  },
                  {
                    label: variable.key,
                    list: data.applicationActionOptions,
                  },
                ]
              : [],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/deploy/`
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
                  onClick: userPermissions?.includes('application:update')
                    ? navigateTo(
                        `${data.navigateBasePath}/${application?.id}/variables/${variable?.id}/edit`
                      )
                    : undefined,
                  tooltip: userPermissions?.includes('application:update')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('application:update'),
                },
                {
                  label: 'Remove',
                  onClick: userPermissions?.includes('application:delete')
                    ? navigateTo(
                        `${data.navigateBasePath}/${application?.id}/variables/${variable?.id}/remove`
                      )
                    : undefined,
                  tooltip: userPermissions?.includes('application:delete')
                    ? undefined
                    : 'Only users with required permissions can manage.',
                  disabled: !userPermissions?.includes('application:delete'),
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
      data: (params, data, application, variable) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs:
            application && variable
              ? [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id)
                      ),
                    },
                  },
                  {
                    label: variable.key,
                    list: data.applicationActionOptions,
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id),
                        'variables',
                        String(variable.id)
                      ),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/remove[/]?$',
      data: (params, data, application, variable) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/variables/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs:
            application && variable
              ? [
                  {
                    label: `${application.name}`,
                    list: [
                      {
                        label: 'All applications',
                        onClick: navigateTo(`${data.navigateBasePath}/`),
                        active: window.location.pathname.includes(
                          data.navigateBasePath
                        ),
                        activeColor: getColor('navigationActivePage'),
                      },
                      {
                        label: 'Add application',
                        onClick: navigateTo(`${data.navigateBasePath}/add/`),
                      },
                    ],

                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id)
                      ),
                    },
                  },
                  {
                    label: variable.key,
                    list: data.applicationActionOptions,
                    link: {
                      url: path.join(
                        data.navigateBasePath,
                        String(application.id),
                        'variables',
                        String(variable.id)
                      ),
                    },
                  },
                  { label: 'Remove', list: [] },
                ]
              : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deploy[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deploy[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                { label: 'Deploy', list: data.applicationActionOptions },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/add[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'SSL Certificates',
                  list: data.applicationActionOptions,
                },
              ]
            : [],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/deploy/`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+[/]?$',
      data: (params, data, application, _configFiles, userPermissions) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'SSL Certificates',
                  list: data.applicationActionOptions,
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
                  label: 'Remove',
                  disabled:
                    !application?.ssl_certificates[0] ||
                    !userPermissions?.includes('application:update'),
                  onClick:
                    application?.ssl_certificates[0] &&
                    userPermissions?.includes('application:update')
                      ? navigateTo(
                          `${data.navigateBasePath}/${application?.id}/ssl-certificates/${application.ssl_certificates[0].id}/remove`
                        )
                      : undefined,
                  color: Colors.failed,
                  tooltip: !userPermissions?.includes('application:update')
                    ? 'Only users with required permissions can manage'
                    : undefined,
                },
                {
                  label: 'Linked resources',
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${application?.id}/ssl-certificates/${application?.ssl_certificates[0].id}/linked-resources`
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
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'SSL Certificates',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                { label: 'Remove', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/linked-resources[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl-certificates/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'SSL Certificates',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                { label: 'Linked resources', list: [] },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'Pipelines',
                  list: data.applicationActionOptions,
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/pipelines/`
                  ),
                },
              ]
            : [],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/deploy/`
              ),
            },
            {
              label: 'ADD PIPELINE',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/pipelines/add/`
              ),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/add[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: 'Pipelines',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
                      'pipelines'
                    ),
                  },
                },
                {
                  label: 'Add',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+[/]?$',
      data: (
        params,
        data,
        application,
        _configFile,
        userPermissions,
        pipeline
      ) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: pipeline?.name ?? 'Pipeline',
                  list: data.applicationActionOptions,
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/pipelines/`
                  ),
                },
              ]
            : [],
          submenuButtons: [
            {
              buttonType: ButtonType.OutlinedAuxiliary,
              typeAction: SubMenuButtonType.Link,
              borderColor: getColor('primary'),
              label: 'DEPLOY',
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/deploy/`
              ),
            },
            {
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/pipelines/${pipeline?.id}/steps/`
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
                  disabled: !userPermissions?.includes('application:update'),
                  label: 'Edit',
                  onClick: userPermissions?.includes('application:update')
                    ? navigateTo(
                        `${data.navigateBasePath}/${
                          params.applicationId || params.resourceId
                        }/pipelines/${pipeline?.id}/edit/`
                      )
                    : undefined,
                  tooltip: !userPermissions?.includes('application:update')
                    ? 'Only users with required permissions can manage.'
                    : undefined,
                },
                {
                  disabled: !userPermissions?.includes('application:delete'),
                  label: 'Remove',
                  color: Colors.failed,
                  onClick: userPermissions?.includes('application:delete')
                    ? navigateTo(
                        `${data.navigateBasePath}/${
                          params.applicationId || params.resourceId
                        }/pipelines/${pipeline?.id}/remove/`
                      )
                    : undefined,
                  tooltip: !userPermissions?.includes('application:delete')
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
      data: (
        params,
        data,
        application,
        _configFile,
        _userPermissions,
        pipeline
      ) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: pipeline?.name ?? 'Pipelines',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
                      'pipelines',
                      `${pipeline?.id}`
                    ),
                  },
                },
                {
                  label: 'Edit',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: (
        params,
        data,
        application,
        _configFile,
        _userPermissions,
        pipeline
      ) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: pipeline?.name ?? 'Pipelines',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
                      'pipelines',
                      `${pipeline?.id}`
                    ),
                  },
                },
                {
                  label: 'Remove',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps[/]?$',
      data: (
        params,
        data,
        application,
        _configFile,
        _userPermissions,
        pipeline
      ) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
                      'pipelines',
                      `${pipeline?.id}`
                    ),
                  },
                },
                {
                  label: pipeline?.name ?? 'Pipelines',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
                      'pipelines',
                      `${pipeline?.id}`
                    ),
                  },
                },
                {
                  label: 'Steps',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [
            {
              typeAction: SubMenuButtonType.Link,
              label: 'DEPLOY',
              buttonType: ButtonType.OutlinedSecondary,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/deploy/`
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
      data: (
        params,
        data,
        application,
        _configFile,
        _userPermissions,
        pipeline
      ) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: pipeline?.name ?? 'Pipelines',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
                      'pipelines',
                      `${pipeline?.id}`
                    ),
                  },
                },
                {
                  label: 'Steps',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
                      'pipelines',
                      String(params.pipelineId),
                      'steps'
                    ),
                  },
                },
                {
                  label: 'Remove',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
      data: (
        params,
        data,
        application,
        _configFile,
        _userPermissions,
        pipeline
      ) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId)
                    ),
                  },
                },
                {
                  label: pipeline?.name ?? 'Pipelines',
                  list: data.applicationActionOptions,
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(params.applicationId ?? params.resourceId),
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
                      String(params.applicationId ?? params.resourceId),
                      'pipelines',
                      String(params.pipelineId),
                      'steps'
                    ),
                  },
                },
                {
                  label: 'Add',
                  list: [],
                },
              ]
            : [],
          submenuButtons: [],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/link[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/link[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(application.id)
                    ),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(application.id),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources/servers/[0-9]+/unlink[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(application.id)
                    ),
                  },
                },
                {
                  label: 'Linked resources',
                  list: [],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(application.id),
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
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/linked-resources[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs: application
            ? [
                {
                  label: `${application.name}`,
                  list: [
                    {
                      label: 'All applications',
                      onClick: navigateTo(data.navigateBasePath),
                    },
                    {
                      label: 'Add application',
                      onClick: navigateTo(`${data.navigateBasePath}/add/`),
                    },
                  ],
                  link: {
                    url: path.join(
                      data.navigateBasePath,
                      String(application.id)
                    ),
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
                `${data.navigateBasePath}/${application.id}/linked-resources/link`
              ),
            },
          ],
        },
      }),
    },
  ]
}

export const useApplicationBreadcrumb = (
  {
    projectId,
    environmentId,
    applicationId,
    configFileId,
    pipelineId,
    variableId,
    resourceId,
    collectionId,
    resourceType,
    resource,
    subResourceType,
    subResourceId,
  }: Params,
  profile: SdkModels.User | undefined,
  location: HistoryLocationProps
) => {
  const { project } = useProject(int(projectId), breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    int(environmentId || collectionId),
    breadcrumbFetchOptions
  )
  const isApplicationResource = (resourceType || resource) === 'applications'

  const { data: application } = useApplication(
    int(isApplicationResource ? resourceId : applicationId),
    breadcrumbFetchOptions
  )

  const isPipelineResource = subResourceType === 'pipelines'
  const { pipeline } = usePipeline(
    int(isPipelineResource ? subResourceId : pipelineId),
    breadcrumbFetchOptions
  )
  const isVariableResource = subResourceType === 'variables'
  const { data: variable } = useVariable(
    int(isVariableResource ? subResourceId : variableId)
  )
  const isConfigFileResource = subResourceType === 'files'
  const { data: configFile } = useConfigFile(
    int(isConfigFileResource ? subResourceId : configFileId)
  )

  const { setBreadcrumb } = useBreadcrumb()

  useEffect(() => {
    const isCurrentRoute = ROUTES.some((route) =>
      location.pathname.match(route)
    )

    if (project && isCurrentRoute && environmentData) {
      const routeOptions = getApplicationsBreadcrumb()

      const currentOptions = routeOptions.find(({ regex }) =>
        location.pathname.match(regex)
      ) as BreadcrumbList

      const genericData = getStaticData(
        project,
        environmentData,
        application,
        profile?.id,
        { projectId, environmentId, applicationId, pipelineId, resourceId }
      )

      setBreadcrumb({
        ...currentOptions.data(
          {
            projectId,
            environmentId,
            applicationId,
            pipelineId,
            resourceId,
            subResourceId,
          },
          genericData,
          application,
          variable || configFile,
          environmentData?.current_user_permissions,
          pipeline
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
    applicationId,
    application,
    variable?.key,
    configFile?.key,
    pipeline,
    resourceId,
  ])
  return {}
}
