import { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'

import useProfile from 'src/services/hooks/profile'
import { useBreadcrumb } from 'src/app/redux/breadcrumb'
import useLocation from 'src/hooks/useLocation'
import useEnvironment from 'src/services/hooks/environment'
import useProject from 'src/services/hooks/project'
import { useUI } from 'src/app/redux/ui'

import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import {
  breadcrumbFetchOptions,
  Route,
  getProfileBreadcrumb,
  navigateTo,
  navigationModuleOptions,
} from './'
import { SubMenuButtonType } from 'src/components/SubMenu'
import { Params } from 'src/redux/routes/reducer'
import useApplication from 'src/services/hooks/application'
import { ButtonType } from 'src/components/Button'
import { HistoryLocation } from '@reach/router'

enum ROUTES {
  '/projects/[0-9]+/environments/[0-9]+/applications[/]?$' = 'summary',
  '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$' = 'detail',
  '/projects/[0-9]+/environments/[0-9]+/applications/actions[/]?$' = 'actions',
}

const SUBMENU_BUTTONS = {
  detail: (
    isSslInactiveOrInaccessible: boolean,
    navigateBasePath: string,
    application: SdkModels.Application | undefined,
    setDeleteDialog: Function
  ) => [
    {
      color: getColor('gray30'),
      icon: 'edit',
      label: 'EDIT',
      buttonType: ButtonType.OutlinedAuxiliary,
      typeAction: SubMenuButtonType.Link,
      onClick:
        application &&
        navigateTo(`${navigateBasePath}/${application.id}/edit/`),
    },
    {
      color: getColor('gray30'),
      label: 'SETTINGS',
      buttonType: ButtonType.OutlinedAuxiliary,
      typeAction: SubMenuButtonType.Dropdown,
      list: [
        {
          label: 'Pipeline',
          onClick:
            application &&
            navigateTo(`${navigateBasePath}/${application.id}/pipeline/`),
        },
        {
          label: 'Configuration files',
          onClick:
            application &&
            navigateTo(`${navigateBasePath}/${application.id}/files/`),
        },
        {
          label: 'Remove',
          onClick: () => setDeleteDialog(true),
        },
      ],
    },

    {
      title:
        application && getApplicationSslState(application) === 'inaccessible'
          ? 'You need to make a at least one successful deploy to apply the SSL certificate in your Application.'
          : undefined,
      icon: isSslInactiveOrInaccessible ? 'lockOpen' : 'lock',
      color: isSslInactiveOrInaccessible
        ? getColor('gray30')
        : getColor('success50'),
      label: 'SSL',
      disabled:
        !application || getApplicationSslState(application) === 'inaccessible',
      buttonType: ButtonType.OutlinedAuxiliary,
      notAppear: application && application?.type !== 'web',
      typeAction: SubMenuButtonType.Link,
      onClick:
        application && navigateTo(`${navigateBasePath}/${application.id}/ssl/`),
    },
    {
      label: 'DEPLOYMENTS',
      buttonType: ButtonType.OutlinedSecondary,
      typeAction: SubMenuButtonType.Link,
      onClick:
        application &&
        navigateTo(`${navigateBasePath}/${application.id}/deployments/`),
    },
    {
      typeAction: SubMenuButtonType.Link,
      label: 'DEPLOY',
      onClick:
        application &&
        navigateTo(`${navigateBasePath}/${application.id}/deploy/`),
    },
  ],
}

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

interface BreadcrumbDetailProps {
  project: SdkModels.Project
  application: SdkModels.Application | undefined
  profileId: number
  environment: SdkModels.Environment | undefined
  setDeleteDialog: Function
}
interface BreadcrumbSummaryProps {
  project: SdkModels.Project
  environment: SdkModels.Environment | undefined
  profileId: number
}

const BREADCRUMBS = {
  detail: ({
    project,
    application,
    profileId,
    environment,
    setDeleteDialog,
  }: BreadcrumbDetailProps): Route | undefined => {
    if (!application || !environment) return
    const navigateBasePath = `/projects/${project?.id}/environments/${environment?.id}/applications`
    const isProjectOwner = project.created_by_user?.id === profileId
    const profileBreadcrumb =
      project && getProfileBreadcrumb(project, isProjectOwner)
    const applicationSslState =
      application && getApplicationSslState(application)
    const isSslInactiveOrInaccessible = ['inaccessible', 'inactive'].includes(
      applicationSslState
    )
    return {
      regex: '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
      meta: {
        breadcrumbsStyle: {
          borderColor: '#786efd',
          backgroundColor: '#f2f2fa',
        },
        breadcrumbs: [
          profileBreadcrumb,
          {
            badge: {
              bgColor: getMiniCardBackground(project.id),
            },
            label: `${project.name}`,
            onClick: navigateTo(`/projects/${project.id}/environments/`),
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
            onClick: navigateTo(`${navigateBasePath}/`),
            list: navigationModuleOptions(project.id, environment.id),
          },
        ],
        subcrumbs: [
          {
            label: `${application.name}`,
            list: [
              {
                label: 'All applications',
                onClick: navigateTo(`../`),
              },
              {
                label: 'Add application',
                onClick: navigateTo(`${navigateBasePath}/add/`),
              },
            ],
          },
        ],
        submenuButtons: SUBMENU_BUTTONS['detail'](
          isSslInactiveOrInaccessible,
          navigateBasePath,
          application,
          setDeleteDialog
        ),
        deleteDialog: {
          module: 'applications',
        },
      },
    }
  },
  summary: ({
    project,
    environment,
    profileId,
  }: BreadcrumbSummaryProps): Route | undefined => {
    const navigateBasePath = `/projects/${project?.id}/environments`
    const isProjectOwner = project?.created_by_user?.id === profileId
    const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

    if (project && environment) {
      return {
        regex: '/projects/[0-9]+/environments/[0-9]+/applications[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: '#786efd',
            backgroundColor: '#f2f2fa',
          },
          breadcrumbs: [
            profileBreadcrumb,
            {
              badge: {
                bgColor: getMiniCardBackground(project.id),
              },
              label: `${project.name}`,
              onClick: navigateTo(`/projects/${project.id}/environments/`),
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
              onClick: navigateTo(
                `${navigateBasePath}/${environment.id}/applications/`
              ),
              list: navigationModuleOptions(project.id, environment.id),
            },
          ],
          subcrumbs: [
            {
              label: 'All applications',
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(
                    `${navigateBasePath}/${environment.id}/applications/`
                  ),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(
                    `${navigateBasePath}/${environment.id}/applications/add/`
                  ),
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
              onClick: navigateTo(`../applications/actions/`),
            },
            {
              label: 'ADD APPLICATION',
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                `${navigateBasePath}/${environment.id}/applications/add/`
              ),
            },
          ],
        },
      }
    }
  },
  actions: ({
    project,
    environment,
    profileId,
  }: BreadcrumbSummaryProps): Route | undefined => {
    const navigateBasePath = `/projects/${project?.id}/environments`
    const isProjectOwner = project?.created_by_user?.id === profileId
    const profileBreadcrumb = getProfileBreadcrumb(project, isProjectOwner)

    if (project && environment) {
      return {
        regex: '/projects/[0-9]+/environments/[0-9]+/applications/actions[/]?$',
        meta: {
          breadcrumbsStyle: {
            borderColor: '#786efd',
            backgroundColor: '#f2f2fa',
          },
          breadcrumbs: [
            profileBreadcrumb,
            {
              badge: {
                bgColor: getMiniCardBackground(project.id),
              },
              label: `${project.name}`,
              onClick: navigateTo(`/projects/${project.id}/environments/`),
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
              onClick: navigateTo(
                `${navigateBasePath}/${environment.id}/applications/`
              ),
              list: navigationModuleOptions(project.id, environment.id),
            },
          ],
          subcrumbs: [
            {
              label: 'All applications',
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(
                    `${navigateBasePath}/${environment.id}/applications/`
                  ),
                  active: true,
                  activeColor: getColor('navigationActivePage'),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(
                    `${navigateBasePath}/${environment.id}/applications/add/`
                  ),
                },
              ],
            },
            {
              label: 'Actions',
              list: [],
            }
          ],
          submenuButtons: [],
        },
      }
    }
  },
}

const getCurrentRegex = (location: HistoryLocation) =>
  Object.keys(ROUTES).find((regex) => location.pathname.match(regex)) as
    | keyof typeof ROUTES
    | undefined

const getEnvironemntBreadcrumb = (
  project: SdkModels.Project,
  profileId: number,
  environment: SdkModels.Environment | undefined,
  application: SdkModels.Application | undefined,
  location: HistoryLocation,
  setDeleteDialog: Function
): Route => {
  const currentRegex = getCurrentRegex(location)

  const currentRoute = ROUTES[currentRegex as keyof typeof ROUTES]

  const breadcrumbData = BREADCRUMBS[currentRoute]({
    project,
    environment,
    profileId,
    application,
    setDeleteDialog,
  })
  if (breadcrumbData) return breadcrumbData

  const placeholderValue = {
    regex: '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+[/]?$',
    meta: {
      placeholder: true,
      breadcrumbsStyle: {
        borderColor: '#786efd',
        backgroundColor: '#f2f2fa',
      },
      breadcrumbs: [],
      subcrumbs: [],
      submenuButtons: SUBMENU_BUTTONS['detail'](
        true,
        '',
        application,
        setDeleteDialog
      ),
      deleteDialog: {
        module: 'applications',
      },
    },
  }
  return placeholderValue
}

export const useApplicationBreadcrumb = ({
  projectId,
  applicationId,
  environmentId,
}: Params) => {
  const { setDeleteDialog } = useUI()
  const { location } = useLocation()
  const isCurrentRoute = getCurrentRegex(location)
  const { project } = useProject(projectId, breadcrumbFetchOptions)
  const { application } = useApplication(applicationId)
  const { profile } = useProfile(breadcrumbFetchOptions)
  const { data: environment } = useEnvironment(
    environmentId,
    breadcrumbFetchOptions
  )

  const { setBreadcrumb, currentBreadcrumb } = useBreadcrumb()
  useEffect(() => {
    if (!isCurrentRoute || !project) return
    const routeOptions = getEnvironemntBreadcrumb(
      project?.data,
      profile?.id,
      environment,
      application,
      location,
      setDeleteDialog
    )
    if (routeOptions.meta?.placeholder) {
      setBreadcrumb({
        ...currentBreadcrumb,
        meta: {
          ...currentBreadcrumb.meta,
          submenuButtons: routeOptions?.meta.submenuButtons,
        },
      })
    } else {
      setBreadcrumb({ ...routeOptions, path: location.pathname })
    }
  }, [environment, project, profile?.id, projectId, location, application])
  return null
}
