import {
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { getColor } from 'src/helpers/theme'

import type { BreadcrumbGenerator } from '.'
import {
  getCrumbConfigurationOption,
  navigateTo,
  navigationModuleOptions,
} from '.'

const icon = {
  name: resourceTypeToIcon.application,
  bgColor: getColor(resourceTypeToColor.application),
}

export const breadcrumb: readonly BreadcrumbGenerator[] = [
  {
    regex:
      '/projects/[0-9]+/environments/[0-9]+/applications/[0-9]+/deployments[/]?$',
    generate: ({
      staticData: data,
      projectId,
      environmentId,
      resourceId,
      resourceName,
    }) => {
      const { breadcrumbsStyle } = getCrumbConfigurationOption('applications')
      const navigateBasePath = `/projects/${projectId}/environments/${environmentId}/applications`

      return {
        meta: {
          breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: 'Applications',
              badge: {
                icon: true,
                name: icon.name,
                backgroundColor: icon.bgColor,
              },
              onClick: navigateTo(`${navigateBasePath}/`),
              list: navigationModuleOptions(projectId, environmentId),
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              list: [
                {
                  label: 'All applications',
                  onClick: navigateTo(`${navigateBasePath}/`),
                },
                {
                  label: 'Add application',
                  onClick: navigateTo(`${navigateBasePath}/add/`),
                },
              ],
              onClick: navigateTo(`${navigateBasePath}/${resourceId}/`),
            },
            {
              label: 'Deployments',
              list: [],
            },
          ],
          submenu: {
            deploy: true,
          },
        },
      }
    },
  },
] as const
