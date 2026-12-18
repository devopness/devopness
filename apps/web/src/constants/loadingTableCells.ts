import { TableLoadingRowVariation } from '@devopness/ui-react'

const loadingTableCells = {
  actions: [
    {
      name: `NAME`,
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'OPERATION',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'STATUS',
      rowVariation: TableLoadingRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'START TIME',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'DURATION',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  actions_by_resource_id: [
    {
      name: 'OPERATION',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'STATUS',
      rowVariation: TableLoadingRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'START TIME',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'DURATION',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  application_deployments: [
    {
      name: 'STATUS',
      rowVariation: TableLoadingRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'START TIME',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'DURATION',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: 'SOURCE',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  pipeline_steps: [
    {
      name: 'STEPS',
      rowVariation: TableLoadingRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'COMMAND',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  progress_viewer_table: [
    {
      name: 'Servers',
      rowVariation: TableLoadingRowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'Duration',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: 'Status',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: 'Timestamp',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
      alignEnd: true,
    },
  ],
  parent_resource_links: [
    {
      name: 'DEPENDS ON',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'TYPE',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  children_resource_links: [
    {
      name: 'DEPENDENCIES',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'TYPE',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  environment_cloud_resources: [
    {
      name: 'NAME',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'TYPE',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  usage_user_credits: [
    {
      name: 'PROJECT',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'NAME',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: 'USED CREDITS',
      rowVariation: TableLoadingRowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: TableLoadingRowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
}

export default loadingTableCells
