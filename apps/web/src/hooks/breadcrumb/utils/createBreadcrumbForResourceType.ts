import { SubMenuButtonType } from 'src/components/SubMenu'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import {
  formatResourceTypePluralToHumanReadable,
  formatResourceTypePluralToSingular,
  resourceTypeHumanReadable as label,
  resourceTypePluralToHumanReadablePlural,
  resourceTypePluralToSettingsList,
  resourceTypePluralWithEditDisabled,
  resourceTypeToColor,
  resourceTypeToIcon,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { getColor } from 'src/helpers/theme'
import type { BreadcrumbGenerator } from 'src/hooks/breadcrumb'
import {
  getLinkedResourceLabel,
  getResourceTypeToBeLinked,
  navigationModuleOptions,
} from 'src/hooks/breadcrumb'

/**
 * TEMPORARY WORKAROUND: Extract numeric IDs from pathname for deeply nested routes.
 *
 * Used when breadcrumb system doesn't provide all necessary IDs as props.
 * Specifically for pipeline steps and other 3+ level nested resources.
 *
 * TODO (Post-Migration Cleanup):
 * Once all routes are migrated to TanStack Router and breadcrumb system is refactored:
 * 1. Enhance BreadcrumbGenerateProps to include all necessary IDs as typed props:
 *    - Add pipelineId, stepId, linkedResourceId, etc. to the interface
 * 2. Pass these IDs explicitly from the breadcrumb generation logic
 * 3. Remove this helper function entirely
 * 4. Update all usages to use typed props instead of pathname parsing
 *
 * Benefits of removal:
 * - Type safety: IDs would be typed string parameters
 * - Clarity: Explicit props instead of array index magic
 * - Reliability: No dependency on URL structure
 *
 * @example
 * extractIdsFromPathname('/projects/123/environments/456/applications/789/pipelines/101/steps/234')
 * // Returns ['123', '456', '789', '101', '234']
 */
function extractIdsFromPathname(pathname: string): string[] {
  const matches = pathname.match(/\/([0-9]+)/g)
  return matches ? matches.map((match) => match.slice(1)) : []
}

function createBreadcrumbForResourceType(
  RESOURCE_TYPE_PLURAL: ResourceTypePlural
): readonly BreadcrumbGenerator[] {
  const RESOURCE_TYPE = formatResourceTypePluralToSingular(RESOURCE_TYPE_PLURAL)

  const RESOURCE_TYPE_HUMAN_READABLE =
    formatResourceTypePluralToHumanReadable(RESOURCE_TYPE_PLURAL)

  const RESOURCE_TYPE_HUMAN_READABLE_PLURAL =
    resourceTypePluralToHumanReadablePlural[RESOURCE_TYPE_PLURAL]

  return [
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}[/]?$`,
      generate: ({ navigate, staticData: data, projectId, environmentId }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              // Navigate to list page without query params (resets to page 1)
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              list: [],
            },
          ],
          submenu: {
            actions: true,
            add: true,
          },
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/add[/]?$`,
      generate: ({ navigate, staticData: data, projectId, environmentId }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              list: [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
            },
            {
              label: 'Add',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/actions[/]?$`,
      generate: ({ navigate, staticData: data, projectId, environmentId }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              list: [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+[/]?$`,
      generate: ({
        navigate,
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
        supportedOperations,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                    }),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                    }),
                },
              ],
            },
          ],
          submenu: {
            deploy: supportedOperations.includes('deploy'),
            actions: true,
            edit: !resourceTypePluralWithEditDisabled.includes(
              RESOURCE_TYPE_PLURAL
            ),
            remove: supportedOperations.includes('delete'),
          },
          submenuButtons:
            RESOURCE_TYPE_PLURAL === 'applications'
              ? [
                  {
                    label: 'deployments',
                    buttonType: 'outlinedSecondary',
                    typeAction: SubMenuButtonType.NavigationLink,
                    url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/deployments`,
                  },
                ]
              : undefined,
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/edit[/]?$`,
      generate: ({
        navigate,
        staticData: data,
        resourceName,
        projectId,
        environmentId,
        resourceId,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                }),
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                    }),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                    }),
                },
              ],
            },
            {
              label: 'Edit',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/actions[/]?$`,
      generate: ({
        navigate,
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                }),
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                    }),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                    }),
                },
              ],
            },
            {
              label: 'Actions',
              list: [],
            },
          ],
          submenuButtons:
            RESOURCE_TYPE_PLURAL === 'servers'
              ? [
                  {
                    label: 'target actions',
                    borderColor: getColor('purple.800'),
                    color: getColor('purple.800'),
                    buttonType: 'outlinedAuxiliary',
                    typeAction: SubMenuButtonType.NavigationLink,
                    url: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/actions/targets`,
                  },
                ]
              : undefined,
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/actions/targets[/]?$`,
      generate: ({
        navigate,
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                }),
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                    }),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                    }),
                },
              ],
            },
            {
              label: 'Actions',
              list: [],
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/actions`,
                }),
            },
            {
              label: 'Targets',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/deployments[/]?$`,
      generate: ({
        navigate,
        staticData: data,
        resourceName,
        projectId,
        environmentId,
        resourceId,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                }),
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                    }),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                    }),
                },
              ],
            },
            {
              label: 'Deployments',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/remove[/]?$`,
      generate: ({
        navigate,
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                }),
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                    }),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                    }),
                },
              ],
            },
            {
              label: 'Remove',
              list: [],
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/[a-z-]+[/]?$`,
      generate: ({
        navigate,
        staticData: data,
        projectId,
        environmentId,
        resourceId,
        resourceName,
        resourceOperation,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                }),
              list: navigationModuleOptions(projectId, environmentId, navigate),
              badge: {
                icon: true,
                name: resourceTypeToIcon[RESOURCE_TYPE],
                backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              onClick: () =>
                navigate({
                  to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                }),
              list: [
                {
                  label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                    }),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                  onClick: () =>
                    navigate({
                      to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                    }),
                },
              ],
            },
            {
              label: resourceOperation,
              list: [],
            },
          ],
        },
      }),
    },
    ...resourceTypePluralToSettingsList[RESOURCE_TYPE_PLURAL]
      .map(
        (settingNamePlural) =>
          [
            {
              regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/add[/]?$`,
              generate: ({
                navigate,
                staticData: data,
                projectId,
                environmentId,
                resourceId,
                resourceName,
              }) => ({
                meta: {
                  breadcrumbsStyle: data.breadcrumbsStyle,
                  breadcrumbs: [
                    ...data.sharedBreadcrumbs,
                    {
                      label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                        }),
                      list: navigationModuleOptions(
                        projectId,
                        environmentId,
                        navigate
                      ),
                      badge: {
                        icon: true,
                        name: resourceTypeToIcon[RESOURCE_TYPE],
                        backgroundColor: getColor(
                          resourceTypeToColor[RESOURCE_TYPE]
                        ),
                      },
                    },
                  ],
                  subcrumbs: [
                    {
                      label: resourceName,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                        }),
                      list: [
                        {
                          label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                            }),
                        },
                        {
                          label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label:
                        resourceTypePluralToHumanReadablePlural[
                          settingNamePlural
                        ],
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#${settingNamePlural}`,
                        }),
                      list: [],
                    },
                    {
                      label: 'Add',
                      list: [],
                    },
                  ],
                },
              }),
            },
            {
              regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+[/]?$`,
              generate: ({
                navigate,
                staticData: data,
                projectId,
                environmentId,
                resourceId,
                resourceName,
                settingNames,
                isPipelineAutoGenerated,
              }) => {
                return {
                  meta: {
                    breadcrumbsStyle: data.breadcrumbsStyle,
                    breadcrumbs: [
                      ...data.sharedBreadcrumbs,
                      {
                        label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                          }),
                        list: navigationModuleOptions(
                          projectId,
                          environmentId,
                          navigate
                        ),
                        badge: {
                          icon: true,
                          name: resourceTypeToIcon[RESOURCE_TYPE],
                          backgroundColor: getColor(
                            resourceTypeToColor[RESOURCE_TYPE]
                          ),
                        },
                      },
                    ],
                    subcrumbs: [
                      {
                        label: resourceName,
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                          }),
                        list: [
                          {
                            label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                              }),
                          },
                          {
                            label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                              }),
                          },
                        ],
                      },
                      {
                        label:
                          settingNames[formatTextToSingular(settingNamePlural)],
                        list: [
                          {
                            label:
                              'All ' +
                              resourceTypePluralToHumanReadablePlural[
                                settingNamePlural
                              ].toLowerCase(),
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#${settingNamePlural}`,
                              }),
                          },
                          {
                            label:
                              'Add ' +
                              formatResourceTypePluralToHumanReadable(
                                settingNamePlural
                              ).toLowerCase(),
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/${settingNamePlural}/add`,
                              }),
                          },
                        ],
                      },
                    ],
                    submenu: {
                      deploy: true,
                      actions: true,
                      edit:
                        settingNamePlural === 'pipelines'
                          ? !isPipelineAutoGenerated
                          : true,
                      remove:
                        settingNamePlural === 'pipelines'
                          ? !isPipelineAutoGenerated
                          : true,
                    },
                  },
                }
              },
            },
            {
              regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/actions[/]?$`,
              generate: ({
                navigate,
                staticData: data,
                projectId,
                environmentId,
                resourceId,
                resourceName,
                settingNames,
              }) => {
                // Extract setting ID from pathname
                const ids = extractIdsFromPathname(
                  data.pathname ?? location.pathname
                )
                const settingId = ids[3]

                return {
                  meta: {
                    breadcrumbsStyle: data.breadcrumbsStyle,
                    breadcrumbs: [
                      ...data.sharedBreadcrumbs,
                      {
                        label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                          }),
                        list: navigationModuleOptions(
                          projectId,
                          environmentId,
                          navigate
                        ),
                        badge: {
                          icon: true,
                          name: resourceTypeToIcon[RESOURCE_TYPE],
                          backgroundColor: getColor(
                            resourceTypeToColor[RESOURCE_TYPE]
                          ),
                        },
                      },
                    ],
                    subcrumbs: [
                      {
                        label: resourceName,
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                          }),
                        list: [
                          {
                            label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                              }),
                          },
                          {
                            label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                              }),
                          },
                        ],
                      },
                      {
                        label:
                          settingNames[formatTextToSingular(settingNamePlural)],
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/${settingNamePlural}/${settingId}`,
                          }),
                        list: [
                          {
                            label:
                              'All ' +
                              resourceTypePluralToHumanReadablePlural[
                                settingNamePlural
                              ].toLowerCase(),
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#${settingNamePlural}`,
                              }),
                          },
                          {
                            label:
                              'Add ' +
                              formatResourceTypePluralToHumanReadable(
                                settingNamePlural
                              ).toLowerCase(),
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/${settingNamePlural}/add`,
                              }),
                          },
                        ],
                      },
                      {
                        label: 'Actions',
                        list: [],
                      },
                    ],
                  },
                }
              },
            },
            {
              regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/edit[/]?$`,
              generate: ({
                navigate,
                staticData: data,
                projectId,
                environmentId,
                resourceId,
                resourceName,
                settingNames,
              }) => {
                // Extract setting ID from pathname
                const ids = extractIdsFromPathname(
                  data.pathname ?? location.pathname
                )
                const settingId = ids[3]

                return {
                  meta: {
                    breadcrumbsStyle: data.breadcrumbsStyle,
                    breadcrumbs: [
                      ...data.sharedBreadcrumbs,
                      {
                        label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                          }),
                        list: navigationModuleOptions(
                          projectId,
                          environmentId,
                          navigate
                        ),
                        badge: {
                          icon: true,
                          name: resourceTypeToIcon[RESOURCE_TYPE],
                          backgroundColor: getColor(
                            resourceTypeToColor[RESOURCE_TYPE]
                          ),
                        },
                      },
                    ],
                    subcrumbs: [
                      {
                        label: resourceName,
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                          }),
                        list: [
                          {
                            label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                              }),
                          },
                          {
                            label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                              }),
                          },
                        ],
                      },
                      {
                        label:
                          settingNames[formatTextToSingular(settingNamePlural)],
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/${settingNamePlural}/${settingId}`,
                          }),
                        list: [
                          {
                            label:
                              'All ' +
                              resourceTypePluralToHumanReadablePlural[
                                settingNamePlural
                              ].toLowerCase(),
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#${settingNamePlural}`,
                              }),
                          },
                          {
                            label:
                              'Add ' +
                              formatResourceTypePluralToHumanReadable(
                                settingNamePlural
                              ).toLowerCase(),
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/${settingNamePlural}/add`,
                              }),
                          },
                        ],
                      },
                      {
                        label: 'Edit',
                        list: [],
                      },
                    ],
                  },
                }
              },
            },
            {
              regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/remove[/]?$`,
              generate: ({
                navigate,
                staticData: data,
                projectId,
                environmentId,
                resourceId, // Destructured resourceId
                resourceName,
                settingNames,
              }) => {
                // Extract setting ID from pathname
                const ids = extractIdsFromPathname(
                  data.pathname ?? location.pathname
                )
                const settingId = ids[3]

                return {
                  meta: {
                    breadcrumbsStyle: data.breadcrumbsStyle,
                    breadcrumbs: [
                      ...data.sharedBreadcrumbs,
                      {
                        label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                          }),
                        list: navigationModuleOptions(
                          projectId,
                          environmentId,
                          navigate
                        ),
                        badge: {
                          icon: true,
                          name: resourceTypeToIcon[RESOURCE_TYPE],
                          backgroundColor: getColor(
                            resourceTypeToColor[RESOURCE_TYPE]
                          ),
                        },
                      },
                    ],
                    subcrumbs: [
                      {
                        label: resourceName,
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                          }),
                        list: [
                          {
                            label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                              }),
                          },
                          {
                            label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                              }),
                          },
                        ],
                      },
                      {
                        label:
                          settingNames[formatTextToSingular(settingNamePlural)],
                        onClick: () =>
                          navigate({
                            to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/${settingNamePlural}/${settingId}`,
                          }),
                        list: [
                          {
                            label:
                              'All ' +
                              resourceTypePluralToHumanReadablePlural[
                                settingNamePlural
                              ].toLowerCase(),
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#${settingNamePlural}`,
                              }),
                          },
                          {
                            label:
                              'Add ' +
                              formatResourceTypePluralToHumanReadable(
                                settingNamePlural
                              ).toLowerCase(),
                            onClick: () =>
                              navigate({
                                to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/${settingNamePlural}/add`,
                              }),
                          },
                        ],
                      },
                      {
                        label: 'Remove',
                        list: [],
                      },
                    ],
                  },
                }
              },
            },
          ] satisfies BreadcrumbGenerator[]
      )
      .reduce(
        (breadcrumbs, current) => [...breadcrumbs, ...current],
        [] as BreadcrumbGenerator[]
      ),
    ...(resourceTypePluralToSettingsList[RESOURCE_TYPE_PLURAL]?.includes(
      'pipelines'
    )
      ? ([
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/add[/]?$`,
            generate: ({
              navigate,
              staticData: data,
              projectId,
              environmentId,
              resourceId,
              resourceName,
              pipelineId,
              settingNames,
            }) => {
              return {
                meta: {
                  breadcrumbsStyle: data.breadcrumbsStyle,
                  breadcrumbs: [
                    ...data.sharedBreadcrumbs,
                    {
                      label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                        }),
                      list: navigationModuleOptions(
                        projectId,
                        environmentId,
                        navigate
                      ),
                      badge: {
                        icon: true,
                        name: resourceTypeToIcon[RESOURCE_TYPE],
                        backgroundColor: getColor(
                          resourceTypeToColor[RESOURCE_TYPE]
                        ),
                      },
                    },
                  ],
                  subcrumbs: [
                    {
                      label: resourceName,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                        }),
                      list: [
                        {
                          label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                            }),
                        },
                        {
                          label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: settingNames['pipeline'],
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/${pipelineId}`,
                        }),
                      list: [
                        {
                          label:
                            'All ' +
                            resourceTypePluralToHumanReadablePlural[
                              'pipelines'
                            ],
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#pipelines`,
                            }),
                        },
                        {
                          label:
                            'Add ' +
                            formatTextToSingular(
                              resourceTypePluralToHumanReadablePlural[
                                'pipelines'
                              ]
                            ),
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: 'Steps',
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/${pipelineId}#steps`,
                        }),
                      list: [],
                    },
                    {
                      label: 'Add',
                      list: [],
                    },
                  ],
                },
              }
            },
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/[0-9]+[/]?$`,
            generate: ({
              navigate,
              staticData: data,
              projectId,
              environmentId,
              resourceId,
              resourceName,
              pipelineId,
              settingNames,
              isPipelineStepAutoGenerated,
            }) => {
              return {
                meta: {
                  breadcrumbsStyle: data.breadcrumbsStyle,
                  breadcrumbs: [
                    ...data.sharedBreadcrumbs,
                    {
                      label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                        }),
                      list: navigationModuleOptions(
                        projectId,
                        environmentId,
                        navigate
                      ),
                      badge: {
                        icon: true,
                        name: resourceTypeToIcon[RESOURCE_TYPE],
                        backgroundColor: getColor(
                          resourceTypeToColor[RESOURCE_TYPE]
                        ),
                      },
                    },
                  ],
                  subcrumbs: [
                    {
                      label: resourceName,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                        }),
                      list: [
                        {
                          label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                            }),
                        },
                        {
                          label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: settingNames['pipeline'],
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/${pipelineId}`,
                        }),
                      list: [
                        {
                          label:
                            'All ' +
                            resourceTypePluralToHumanReadablePlural[
                              'pipelines'
                            ],
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#pipelines`,
                            }),
                        },
                        {
                          label:
                            'Add ' +
                            formatTextToSingular(
                              resourceTypePluralToHumanReadablePlural[
                                'pipelines'
                              ]
                            ),
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: settingNames['step'],
                      list: [
                        {
                          label: 'All ' + label.steps,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/${pipelineId}#steps`,
                            }),
                        },
                        {
                          label: 'Add ' + label.step,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/${pipelineId}/steps/add`,
                            }),
                        },
                      ],
                    },
                  ],
                  submenu: {
                    deploy: true,
                    edit: !isPipelineStepAutoGenerated,
                    remove: !isPipelineStepAutoGenerated,
                  },
                },
              }
            },
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/edit[/]?$`,
            generate: ({
              navigate,
              staticData: data,
              projectId,
              environmentId,
              resourceId,
              pipelineId,
              pipelineStepId,
              resourceName,
              settingNames,
            }) => {
              const parentResourceId = resourceId

              return {
                meta: {
                  breadcrumbsStyle: data.breadcrumbsStyle,
                  breadcrumbs: [
                    ...data.sharedBreadcrumbs,
                    {
                      label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                        }),
                      list: navigationModuleOptions(
                        projectId,
                        environmentId,
                        navigate
                      ),
                      badge: {
                        icon: true,
                        name: resourceTypeToIcon[RESOURCE_TYPE],
                        backgroundColor: getColor(
                          resourceTypeToColor[RESOURCE_TYPE]
                        ),
                      },
                    },
                  ],
                  subcrumbs: [
                    {
                      label: resourceName,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}`,
                        }),
                      list: [
                        {
                          label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                            }),
                        },
                        {
                          label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: settingNames['pipeline'],
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/pipelines/${pipelineId}`,
                        }),
                      list: [
                        {
                          label:
                            'All ' +
                            resourceTypePluralToHumanReadablePlural[
                              'pipelines'
                            ],
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}#pipelines`,
                            }),
                        },
                        {
                          label:
                            'Add ' +
                            formatTextToSingular(
                              resourceTypePluralToHumanReadablePlural[
                                'pipelines'
                              ]
                            ),
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/pipelines/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: settingNames['step'],
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/pipelines/${pipelineId}/steps/${pipelineStepId}`,
                        }),
                      list: [
                        {
                          label: 'All ' + label.steps,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/pipelines/${pipelineId}#steps`,
                            }),
                        },
                        {
                          label: 'Add ' + label.step,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${parentResourceId}/pipelines/${pipelineId}/steps/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: 'Edit',
                      list: [],
                    },
                  ],
                },
              }
            },
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$`,
            generate: ({
              navigate,
              staticData: data,
              projectId,
              environmentId,
              resourceId,
              resourceName,
              pipelineId,
              pipelineStepId,
              settingNames,
            }) => {
              return {
                meta: {
                  breadcrumbsStyle: data.breadcrumbsStyle,
                  breadcrumbs: [
                    ...data.sharedBreadcrumbs,
                    {
                      label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                        }),
                      list: navigationModuleOptions(
                        projectId,
                        environmentId,
                        navigate
                      ),
                      badge: {
                        icon: true,
                        name: resourceTypeToIcon[RESOURCE_TYPE],
                        backgroundColor: getColor(
                          resourceTypeToColor[RESOURCE_TYPE]
                        ),
                      },
                    },
                  ],
                  subcrumbs: [
                    {
                      label: resourceName,
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                        }),
                      list: [
                        {
                          label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                            }),
                        },
                        {
                          label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: settingNames['pipeline'],
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/${pipelineId}`,
                        }),
                      list: [
                        {
                          label:
                            'All ' +
                            resourceTypePluralToHumanReadablePlural[
                              'pipelines'
                            ],
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#pipelines`,
                            }),
                        },
                        {
                          label:
                            'Add ' +
                            formatTextToSingular(
                              resourceTypePluralToHumanReadablePlural[
                                'pipelines'
                              ]
                            ),
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: settingNames['step'],
                      onClick: () =>
                        navigate({
                          to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/${pipelineId}/steps/${pipelineStepId}`,
                        }),
                      list: [
                        {
                          label: 'All ' + label.steps,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/${pipelineId}#steps`,
                            }),
                        },
                        {
                          label: 'Add ' + label.step,
                          onClick: () =>
                            navigate({
                              to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}/pipelines/${pipelineId}/steps/add`,
                            }),
                        },
                      ],
                    },
                    {
                      label: 'Remove',
                      list: [],
                    },
                  ],
                },
              }
            },
          },
        ] satisfies BreadcrumbGenerator[])
      : []),
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/linked-resources/link/[a-z-]+[/]?$`,
      generate: ({
        navigate,
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        resourceId,
      }) => {
        return {
          meta: {
            breadcrumbsStyle: data.breadcrumbsStyle,
            breadcrumbs: [
              ...data.sharedBreadcrumbs,
              {
                label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                  }),
                list: navigationModuleOptions(
                  projectId,
                  environmentId,
                  navigate
                ),
                badge: {
                  icon: true,
                  name: resourceTypeToIcon[RESOURCE_TYPE],
                  backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
                },
              },
            ],
            subcrumbs: [
              {
                label: resourceName,
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                  }),
                list: [
                  {
                    label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                    onClick: () =>
                      navigate({
                        to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                      }),
                  },
                  {
                    label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                    onClick: () =>
                      navigate({
                        to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                      }),
                  },
                ],
              },
              {
                label: getLinkedResourceLabel(),
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#${getResourceTypeToBeLinked() ?? 'details'}`,
                  }),
                list: [],
              },
              {
                label: 'Link',
                list: [],
              },
            ],
          },
        }
      },
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$`,
      generate: ({
        navigate,
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        resourceId,
      }) => {
        return {
          meta: {
            breadcrumbsStyle: data.breadcrumbsStyle,
            breadcrumbs: [
              ...data.sharedBreadcrumbs,
              {
                label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                  }),
                list: navigationModuleOptions(
                  projectId,
                  environmentId,
                  navigate
                ),
                badge: {
                  icon: true,
                  name: resourceTypeToIcon[RESOURCE_TYPE],
                  backgroundColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
                },
              },
            ],
            subcrumbs: [
              {
                label: resourceName,
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}`,
                  }),
                list: [
                  {
                    label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                    onClick: () =>
                      navigate({
                        to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}`,
                      }),
                  },
                  {
                    label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE,
                    onClick: () =>
                      navigate({
                        to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/add`,
                      }),
                  },
                ],
              },
              {
                label: getLinkedResourceLabel(),
                onClick: () =>
                  navigate({
                    to: `/projects/${projectId}/environments/${environmentId}/${RESOURCE_TYPE_PLURAL}/${resourceId}#${getResourceTypeToBeLinked() ?? 'details'}`,
                  }),
                list: [],
              },
              {
                label: 'Unlink',
                list: [],
              },
            ],
          },
        }
      },
    },
  ] as const
}

export { createBreadcrumbForResourceType }
