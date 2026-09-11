import { TableRowVariation } from '@devopness/ui-react'

const loadingTableCells = {
  actions: [
    {
      name: `NAME`,
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'OPERATION',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'STATUS',
      rowVariation: TableRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'START TIME',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'DURATION',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  actions_by_resource_id: [
    {
      name: 'OPERATION',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'STATUS',
      rowVariation: TableRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'START TIME',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'DURATION',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  application_deployments: [
    {
      name: 'STATUS',
      rowVariation: TableRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'START TIME',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'DURATION',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: 'SOURCE',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  pipeline_steps: [
    {
      name: 'STEPS',
      rowVariation: TableRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'COMMAND',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  progress_viewer_table: [
    {
      name: 'Servers',
      rowVariation: TableRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'Duration',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: 'Status',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  parent_resource_links: [
    {
      name: 'DEPENDS ON',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'TYPE',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  children_resource_links: [
    {
      name: 'DEPENDENCIES',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'TYPE',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  environment_cloud_resources: [
    {
      name: 'NAME',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'TYPE',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  usage_user_credits: [
    {
      name: 'PROJECT',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'NAME',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: 'USED CREDITS',
      rowVariation: TableRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
}

export default loadingTableCells
