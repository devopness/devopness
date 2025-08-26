import { RowVariation } from 'src/components/Table/Loading'

const loadingTableCells = {
  actions: [
    {
      name: `NAME`,
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'OPERATION',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'STATUS',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'START TIME',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'DURATION',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  actions_by_resource_id: [
    {
      name: 'OPERATION',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'STATUS',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'START TIME',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'DURATION',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  application_deployments: [
    {
      name: 'STATUS',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'START TIME',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'DURATION',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: 'SOURCE',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  pipeline_steps: [
    {
      name: 'STEPS',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'COMMAND',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  progress_viewer_table: [
    {
      name: 'Servers',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: 'Duration',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
    },
    {
      name: 'Status',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  parent_resource_links: [
    {
      name: 'DEPENDS ON',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'TYPE',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  children_resource_links: [
    {
      name: 'DEPENDENCIES',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'TYPE',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  environment_cloud_resources: [
    {
      name: 'NAME',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'TYPE',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  usage_user_credits: [
    {
      name: 'PROJECT',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'NAME',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: 'USED CREDITS',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
}

export default loadingTableCells
