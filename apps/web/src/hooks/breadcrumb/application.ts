import { useEffect } from 'react'

import { SdkModels } from '@devopness/sdk-js'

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
import useEnvironment from 'src/services/hooks/environment'
import { usePipeline } from 'src/services/hooks/pipeline/pipeline'
import useProject from 'src/services/hooks/project'
import useVariable from 'src/services/hooks/variable'

const getApplicationSslState = (application: SdkModels.Application): string => {
  if (application) {
    const wasDeployed = application.last_deployments?.live

    if (Array.isArray(application.ssl_certificates) && wasDeployed) {
      const hasSslCetificates = application.ssl_certificates.length > 0
      return hasSslCetificates ? 'active' : 'inactive'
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
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/edit[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/add[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/remove[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl[/]?$',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl/[0-9]+/remove[/]?$',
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
    configFile: SdkModels.Variable,
    userPermissions: string[] | undefined,
    pipeline: SdkModels.Pipeline | undefined
  ): Route
}

const getStaticData = (
  project: SdkModels.Project,
  environment: SdkModels.Environment,
  application: SdkModels.Application,
  profileId: number,
  params: Params
): GetStaticData => {
  const isProjectOwner = project?.created_by_user?.id === profileId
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
          active: /pipelines[/]?$/.test(window.location.pathname),
          activeColor: getColor('navigationActivePage'),
        },
        {
          label: 'SSL',
          onClick: navigateTo(
            `${navigateBasePath}/${
              params.applicationId || params.resourceId
            }/ssl/`
          ),
          active: window.location.pathname.includes('ssl'),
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
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(data.navigateBasePath),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(`${data.navigateBasePath}/add/`),
                },
              ],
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
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(`${data.navigateBasePath}/`),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(`${data.navigateBasePath}/add/`),
                },
              ],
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
      data: (params, data, application, configFile, userPermissions) => ({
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
                data.applicationSslState === 'inaccessible'
                  ? 'You need to make a at least one successful deploy to apply the SSL certificate in your Application.'
                  : undefined,
              icon: data.isSslInactiveOrInaccessible ? 'lockOpen' : 'lock',
              color: data.isSslInactiveOrInaccessible
                ? getColor('gray30')
                : getColor('success50'),
              label: 'SSL',
              disabled:
                !application ||
                data.applicationSslState === 'inaccessible' ||
                data.isSslInactiveOrInaccessible,
              buttonType: ButtonType.OutlinedAuxiliary,
              notAppear: application && application?.type !== 'web',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${data.navigateBasePath}/${
                  params.applicationId || params.resourceId
                }/ssl/`
              ),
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
              onClick: navigateTo(data.navigateBasePath),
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
                },
                {
                  label: 'Configuration files',
                  list: data.applicationActionOptions,
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/files/`
                  ),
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
      data: (params, data, application, configFile, userPermissions) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs:
            application && configFile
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
                    onClick: navigateTo(
                      `${data.navigateBasePath}/${application.id}/`
                    ),
                  },
                  {
                    label: configFile.key,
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
                        `${data.navigateBasePath}/${application?.id}/files/${configFile?.id}/edit`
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
                        `${data.navigateBasePath}/${application?.id}/files/${configFile?.id}/remove`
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
      data: (params, data, application, configFile) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/edit[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs:
            application && configFile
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
                    onClick: navigateTo(
                      `${data.navigateBasePath}/${application.id}/`
                    ),
                  },
                  {
                    label: configFile.key,
                    list: data.applicationActionOptions,
                    onClick: navigateTo(
                      `${data.navigateBasePath}/${application.id}/files/${configFile.id}/`
                    ),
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
      data: (params, data, application, configFile) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/files/[0-9]+/remove[/]?$',
        meta: {
          breadcrumbsStyle,
          breadcrumbs: data.breadcrumbApplications,
          subcrumbs:
            application && configFile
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
                    onClick: navigateTo(
                      `${data.navigateBasePath}/${application.id}/`
                    ),
                  },
                  {
                    label: configFile.key,
                    list: data.applicationActionOptions,
                    onClick: navigateTo(
                      `${data.navigateBasePath}/${application.id}/files/${configFile.id}/`
                    ),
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl[/]?$',
      data: (params, data, application, _configFiles, userPermissions) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl[/]?$',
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
                },
                { label: 'SSL', list: data.applicationActionOptions },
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
              buttonType: ButtonType.OutlinedAuxiliary,
              icon: 'more',
              hideDropdownIcon: true,
              tooltip: { value: 'More' },
              typeAction: SubMenuButtonType.Dropdown,
              list: [
                {
                  label: 'Remove',
                  disabled: !userPermissions?.includes('application:delete'),
                  onClick:
                    application?.ssl_certificates[0]?.id &&
                    userPermissions?.includes('application:delete')
                      ? navigateTo(
                          `${data.navigateBasePath}/${application?.id}/ssl/${application.ssl_certificates[0].id}/remove`
                        )
                      : undefined,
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl/[0-9]+/remove[/]?$',
      data: (params, data, application) => ({
        regex:
          '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/ssl/[0-9]+/remove[/]?$',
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
                },
                {
                  label: 'SSL',
                  list: data.applicationActionOptions,
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
                },
                {
                  label: pipeline?.name || 'Pipeline',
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
              disabled: !userPermissions?.includes(
                'application:change-pipeline-step-user'
              ),
              typeAction: SubMenuButtonType.Link,
              label: 'STEPS',
              onClick: userPermissions?.includes(
                'application:change-pipeline-step-user'
              )
                ? navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/pipelines/${pipeline?.id}/steps/`
                  )
                : undefined,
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
                },
                {
                  label: pipeline?.name || 'Pipelines',
                  list: data.applicationActionOptions,
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/pipelines/`
                  ),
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
        _environmentData,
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
                },
                {
                  label: pipeline?.name || 'Pipelines',
                  list: data.applicationActionOptions,
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/pipelines/`
                  ),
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
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/remove[/]?$',
      data: (params, data, application) => ({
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
      data: (params, data, application) => ({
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
              onClick: navigateTo(`${location.pathname}add`),
            },
          ],
        },
      }),
    },
    {
      regex:
        '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$',
      data: (params, data, application) => ({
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
                {
                  label: 'Steps',
                  list: [],
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/pipelines/${params.pipelineId}/steps`
                  ),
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
      data: (params, data, application) => ({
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
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/`
                  ),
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
                {
                  label: 'Steps',
                  list: [],
                  onClick: navigateTo(
                    `${data.navigateBasePath}/${
                      params.applicationId || params.resourceId
                    }/pipelines/${params.pipelineId}/steps`
                  ),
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
  ]
}

export const useApplicationBreadcrumb = (
  {
    projectId,
    environmentId,
    applicationId,
    configFileId,
    resourceId,
    pipelineId,
  }: Params,
  profile: SdkModels.Application,
  location: HistoryLocationProps
) => {
  const { variable: configFile } = useVariable(parseInt(configFileId || ''))
  const { project } = useProject(projectId, breadcrumbFetchOptions)
  const { data: environmentData } = useEnvironment(
    environmentId,
    breadcrumbFetchOptions
  )
  const { application } = useApplication(
    parseInt(applicationId || resourceId || ''),
    breadcrumbFetchOptions
  )
  const { pipeline } = usePipeline(
    parseInt(pipelineId!),
    breadcrumbFetchOptions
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
        project.data,
        environmentData,
        application,
        profile?.id,
        { projectId, environmentId, applicationId, resourceId, pipelineId }
      )
      setBreadcrumb({
        ...currentOptions.data(
          { projectId, environmentId, applicationId, resourceId, pipelineId },
          genericData,
          application,
          configFile,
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
    resourceId,
    application,
    configFile?.key,
    pipeline,
  ])
  return {}
}
