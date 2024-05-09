import { ButtonType } from 'src/components/Button'
import { SubMenuButtonType } from 'src/components/SubMenu'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import {
  resourceTypePluralToHumanReadablePlural,
  formatResourceTypePluralToSingular,
  resourceTypeToColor,
  resourceTypeToIcon,
  resourceTypePluralToSettingsList,
  resourceTypePluralWithEditDisabled,
  formatResourceTypePluralToHumanReadable,
} from 'src/constants/resourceTypes'
import { formatTextToSingular } from 'src/helpers/format'
import { getColor } from 'src/helpers/theme'
import {
  getLinkedResourceLabel,
  getResourceTypeToBeLinked,
  navigateTo,
  navigationModuleOptions,
} from 'src/hooks/breadcrumb'
import type { BreadcrumbGenerator } from 'src/hooks/breadcrumb'
import { joinPaths } from 'src/utils/joinPaths'

function createBreadcrumbForResourceType(
  RESOURCE_TYPE_PLURAL: ResourceTypePlural
): readonly BreadcrumbGenerator[] {
  const RESOURCE_TYPE = formatResourceTypePluralToSingular(RESOURCE_TYPE_PLURAL)

  const RESOURCE_TYPE_HUMAN_READABLE =
    formatResourceTypePluralToHumanReadable(RESOURCE_TYPE_PLURAL)

  const RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE =
    RESOURCE_TYPE_HUMAN_READABLE.toLowerCase() as Lowercase<
      typeof RESOURCE_TYPE_HUMAN_READABLE
    >

  const RESOURCE_TYPE_HUMAN_READABLE_PLURAL =
    resourceTypePluralToHumanReadablePlural[RESOURCE_TYPE_PLURAL]

  const RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE =
    RESOURCE_TYPE_HUMAN_READABLE_PLURAL.toLowerCase() as Lowercase<
      typeof RESOURCE_TYPE_HUMAN_READABLE_PLURAL
    >

  return [
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}[/]?$`,
      generate: ({ staticData: data, projectId, environmentId }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: () => {},
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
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
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType',
                  'actions',
                ])
              ),
            },
            {
              label: 'add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
              typeAction: SubMenuButtonType.Link,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType',
                  'add',
                ])
              ),
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/add[/]?$`,
      generate: ({ staticData: data, projectId, environmentId }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/add',
                  '../',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
              list: [],
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/add',
                  '../',
                ]),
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/actions[/]?$`,
      generate: ({ staticData: data, projectId, environmentId }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/actions',
                  '../',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: 'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
              list: [],
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/actions',
                  '../',
                ]),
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        supportedOperations,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id',
                  '../',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id',
                      '../',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id',
                      '../',
                      'add',
                    ])
                  ),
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
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/edit[/]?$`,
      generate: ({
        staticData: data,
        resourceName,
        projectId,
        environmentId,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/edit',
                  '../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/edit',
                  '../',
                ]),
              },
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/edit',
                      '../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/edit',
                      '../..',
                      'add',
                    ])
                  ),
                },
              ],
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/actions[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/actions',
                  '../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/actions',
                  '../',
                ]),
              },
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/actions',
                      '../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/actions',
                      '../..',
                      'add',
                    ])
                  ),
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/remove[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/remove',
                  '../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/remove',
                  '../',
                ]),
              },
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/remove',
                      '../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/remove',
                      '../..',
                      'add',
                    ])
                  ),
                },
              ],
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/run-pipeline[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/run-pipeline',
                  '../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/run-pipeline',
                  '../',
                ]),
              },
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/run-pipeline',
                      '../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/run-pipeline',
                      '../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: 'Pipelines',
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/run-pipeline',
                  '../',
                  '#pipelines',
                ]),
              },
              list: [
                {
                  label: 'All Pipelines',
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/run-pipeline',
                      '../',
                      '#pipelines',
                    ])
                  ),
                },
                {
                  label: 'Add Pipeline',
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/run-pipeline',
                      '../',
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
    ...resourceTypePluralToSettingsList[RESOURCE_TYPE_PLURAL].map(
      (settingNamePlural) =>
        [
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/add[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceName,
            }) => ({
              meta: {
                breadcrumbsStyle: data.breadcrumbsStyle,
                breadcrumbs: [
                  ...data.sharedBreadcrumbs,
                  {
                    label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                        '../../..',
                      ])
                    ),
                    list: navigationModuleOptions(projectId, environmentId),
                    icon: {
                      name: resourceTypeToIcon[RESOURCE_TYPE],
                      bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
                    },
                  },
                ],
                subcrumbs: [
                  {
                    label: resourceName,
                    link: {
                      url: joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                        '../..',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                            '../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                            '../../..',
                            'add',
                          ])
                        ),
                      },
                    ],
                  },
                  {
                    label:
                      resourceTypePluralToHumanReadablePlural[
                        settingNamePlural
                      ],
                    link: {
                      url: joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/add',
                        '../..',
                        `#${settingNamePlural}`,
                      ]),
                    },
                    list: [],
                  },
                  { label: 'Add', list: [] },
                ],
              },
            }),
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceName,
              settingNames,
            }) => ({
              meta: {
                breadcrumbsStyle: data.breadcrumbsStyle,
                breadcrumbs: [
                  ...data.sharedBreadcrumbs,
                  {
                    label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                        '../../..',
                      ])
                    ),
                    list: navigationModuleOptions(projectId, environmentId),
                    icon: {
                      name: resourceTypeToIcon[RESOURCE_TYPE],
                      bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
                    },
                  },
                ],
                subcrumbs: [
                  {
                    label: resourceName,
                    link: {
                      url: joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                        '../..',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                            '../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                            '../../..',
                            'add',
                          ])
                        ),
                      },
                    ],
                  },
                  {
                    label: settingNames[settingNamePlural],
                    list: [
                      {
                        label:
                          'All ' +
                          resourceTypePluralToHumanReadablePlural[
                            settingNamePlural
                          ],
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                            '../..',
                            `#${settingNamePlural}`,
                          ])
                        ),
                      },
                      {
                        label:
                          'Add ' +
                          formatResourceTypePluralToHumanReadable(
                            settingNamePlural
                          ),
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id',
                            '../..',
                            settingNamePlural,
                            'add',
                          ])
                        ),
                      },
                    ],
                  },
                ],
                submenu: {
                  deploy: true,
                  actions: settingNamePlural === 'pipelines',
                  edit: true,
                  remove: true,
                },
                submenuButtons:
                  settingNamePlural === 'pipelines'
                    ? [
                        {
                          typeAction: SubMenuButtonType.Link,
                          buttonType: ButtonType.OutlinedSecondary,
                          label: 'steps',
                          onClick: navigateTo(
                            joinPaths([
                              location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id',
                              'steps',
                            ])
                          ),
                        },
                      ]
                    : undefined,
              },
            }),
          },
          {
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/actions[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceName,
              settingNames,
            }) => ({
              meta: {
                breadcrumbsStyle: data.breadcrumbsStyle,
                breadcrumbs: [
                  ...data.sharedBreadcrumbs,
                  {
                    label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                        '../../../..',
                      ])
                    ),
                    list: navigationModuleOptions(projectId, environmentId),
                    icon: {
                      name: resourceTypeToIcon[RESOURCE_TYPE],
                      bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
                    },
                  },
                ],
                subcrumbs: [
                  {
                    label: resourceName,
                    link: {
                      url: joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                        '../../..',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                            '../../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                            '../../../..',
                            'add',
                          ])
                        ),
                      },
                    ],
                  },
                  {
                    label: settingNames[settingNamePlural],
                    link: {
                      url: joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                        '../',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          resourceTypePluralToHumanReadablePlural[
                            settingNamePlural
                          ],
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                            '../../..',
                            `#${settingNamePlural}`,
                          ])
                        ),
                      },
                      {
                        label:
                          'Add ' +
                          formatResourceTypePluralToHumanReadable(
                            settingNamePlural
                          ),
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/actions',
                            '../../..',
                            settingNamePlural,
                            'add',
                          ])
                        ),
                      },
                    ],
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
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/edit[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceName,
              settingNames,
            }) => ({
              meta: {
                breadcrumbsStyle: data.breadcrumbsStyle,
                breadcrumbs: [
                  ...data.sharedBreadcrumbs,
                  {
                    label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                        '../../../..',
                      ])
                    ),
                    list: navigationModuleOptions(projectId, environmentId),
                    icon: {
                      name: resourceTypeToIcon[RESOURCE_TYPE],
                      bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
                    },
                  },
                ],
                subcrumbs: [
                  {
                    label: resourceName,
                    link: {
                      url: joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                        '../../..',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                            '../../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                            '../../../..',
                            'add',
                          ])
                        ),
                      },
                    ],
                  },
                  {
                    label: settingNames[settingNamePlural],
                    link: {
                      url: joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                        '../',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          resourceTypePluralToHumanReadablePlural[
                            settingNamePlural
                          ],
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                            '../../..',
                            `#${settingNamePlural}`,
                          ])
                        ),
                      },
                      {
                        label:
                          'Add ' +
                          formatResourceTypePluralToHumanReadable(
                            settingNamePlural
                          ),
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/edit',
                            '../../..',
                            settingNamePlural,
                            'add',
                          ])
                        ),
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
            regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/${settingNamePlural}/[0-9]+/remove[/]?$`,
            generate: ({
              staticData: data,
              projectId,
              environmentId,
              resourceName,
              settingNames,
            }) => ({
              meta: {
                breadcrumbsStyle: data.breadcrumbsStyle,
                breadcrumbs: [
                  ...data.sharedBreadcrumbs,
                  {
                    label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
                    onClick: navigateTo(
                      joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                        '../../../..',
                      ])
                    ),
                    list: navigationModuleOptions(projectId, environmentId),
                    icon: {
                      name: resourceTypeToIcon[RESOURCE_TYPE],
                      bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
                    },
                  },
                ],
                subcrumbs: [
                  {
                    label: resourceName,
                    link: {
                      url: joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                        '../../..',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                            '../../../..',
                          ])
                        ),
                      },
                      {
                        label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                            '../../..',
                            'add',
                          ])
                        ),
                      },
                    ],
                  },
                  {
                    label: settingNames[settingNamePlural],
                    link: {
                      url: joinPaths([
                        location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                        '../',
                      ]),
                    },
                    list: [
                      {
                        label:
                          'All ' +
                          resourceTypePluralToHumanReadablePlural[
                            settingNamePlural
                          ],
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                            '../../..',
                            `#${settingNamePlural}`,
                          ])
                        ),
                      },
                      {
                        label:
                          'Add ' +
                          formatResourceTypePluralToHumanReadable(
                            settingNamePlural
                          ),
                        onClick: navigateTo(
                          joinPaths([
                            location.pathname as '/projects/:id/environments/:id/:resourceType/:id/:settingType/:id/remove',
                            '../../..',
                            settingNamePlural,
                            'add',
                          ])
                        ),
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
        ] satisfies BreadcrumbGenerator[]
    ).reduce(
      (breadcrumbs, current) => [
        ...breadcrumbs,
        ...current,
      ],
      [] as BreadcrumbGenerator[]
    ),
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        settingNames,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps',
                  '../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps',
                  '../../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps',
                      '../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps',
                      '../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: settingNames['pipelines'],
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps',
                  '../',
                ]),
              },
              list: [
                {
                  label:
                    'All ' +
                    resourceTypePluralToHumanReadablePlural['pipelines'],
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps',
                      '../../..',
                      `#pipelines`,
                    ])
                  ),
                },
                {
                  label:
                    'Add ' +
                    formatTextToSingular(
                      resourceTypePluralToHumanReadablePlural['pipelines']
                    ),
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps',
                      '../..',
                      'add',
                    ])
                  ),
                },
              ],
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
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps',
                  'add',
                ])
              ),
            },
          ],
        },
      }),
    },
    {
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/add[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        settingNames,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                  '../../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                  '../../../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                      '../../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                      '../../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: settingNames['pipelines'],
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                  '../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' +
                    resourceTypePluralToHumanReadablePlural['pipelines'],
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                      '../../../..',
                      `#pipelines`,
                    ])
                  ),
                },
                {
                  label:
                    'Add ' +
                    formatTextToSingular(
                      resourceTypePluralToHumanReadablePlural['pipelines']
                    ),
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                      '../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: 'Steps',
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/add',
                  '../',
                ]),
              },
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/pipelines/[0-9]+/steps/[0-9]+/remove[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
        settingNames,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                  '../../../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                  '../../../../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: settingNames['pipelines'],
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                  '../../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' +
                    resourceTypePluralToHumanReadablePlural['pipelines'],
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../../../..',
                      `#pipelines`,
                    ])
                  ),
                },
                {
                  label:
                    'Add ' +
                    formatTextToSingular(
                      resourceTypePluralToHumanReadablePlural['pipelines']
                    ),
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                      '../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: 'Steps',
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/pipelines/:id/steps/[0-9]+/remove',
                  '../..',
                ]),
              },
              list: [],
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/linked-resources/link/[a-z-]+[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                  '../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                  '../../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                      '../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                      '../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/link/:resourceToLink',
                  '../../..',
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
      regex: `/projects/[0-9]+/environments/[0-9]+/${RESOURCE_TYPE_PLURAL}/[0-9]+/linked-resources/[a-z-]+/[0-9]+/unlink[/]?$`,
      generate: ({
        staticData: data,
        projectId,
        environmentId,
        resourceName,
      }) => ({
        meta: {
          breadcrumbsStyle: data.breadcrumbsStyle,
          breadcrumbs: [
            ...data.sharedBreadcrumbs,
            {
              label: RESOURCE_TYPE_HUMAN_READABLE_PLURAL,
              onClick: navigateTo(
                joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                  '../../../../..',
                ])
              ),
              list: navigationModuleOptions(projectId, environmentId),
              icon: {
                name: resourceTypeToIcon[RESOURCE_TYPE],
                bgColor: getColor(resourceTypeToColor[RESOURCE_TYPE]),
              },
            },
          ],
          subcrumbs: [
            {
              label: resourceName,
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                  '../../../..',
                ]),
              },
              list: [
                {
                  label:
                    'All ' + RESOURCE_TYPE_HUMAN_READABLE_PLURAL_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                      '../../../../..',
                    ])
                  ),
                },
                {
                  label: 'Add ' + RESOURCE_TYPE_HUMAN_READABLE_LOWER_CASE,
                  onClick: navigateTo(
                    joinPaths([
                      location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                      '../../../../..',
                      'add',
                    ])
                  ),
                },
              ],
            },
            {
              label: getLinkedResourceLabel(),
              link: {
                url: joinPaths([
                  location.pathname as '/projects/:id/environments/:id/:resourceType/:id/linked-resources/:resourceType/:id/unlink',
                  '../../../..',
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
  ] as const
}

export { createBreadcrumbForResourceType }
