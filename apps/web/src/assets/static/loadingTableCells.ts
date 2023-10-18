import { HeaderVariation, RowVariation } from 'src/components/Table/Loading'
import { textDefinitions as textDefinitionsNetworkRules } from 'src/pages/NetworkRules/text-definitions'

const loadingTableCells = {
  actions: [
    { name: `NAME`, rowVariation: RowVariation.BAR_EFFECT },
    {
      name: 'OPERATION',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    { name: 'STATUS', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'START TIME', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'DURATION', rowVariation: RowVariation.ONE_BUTTON_EFFECT },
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
    { name: 'STATUS', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'START TIME', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'DURATION', rowVariation: RowVariation.ONE_BUTTON_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  applications: [
    { name: 'NAME', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'STACK', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'REPOSITORY', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'CURRENT VERSION', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  application_deploy: [
    { name: 'SERVERS', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    {
      name: '',
      headerVariation: HeaderVariation.CHECKBOX_EFFECT,
      rowVariation: RowVariation.CHECKBOX_EFFECT,
      alignEnd: true,
    },
  ],
  application_deployments: [
    { name: 'STATUS', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'START TIME', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'DURATION', rowVariation: RowVariation.ONE_BUTTON_EFFECT },
    { name: 'BRANCH', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  variables: [
    { name: 'TARGET', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'KEY', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'VALUE', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'CREATED AT', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  pipeline_steps: [
    { name: 'STEPS', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'COMMAND', rowVariation: RowVariation.BAR_EFFECT },
    { name: '', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  pipelines: [
    { name: 'NAME', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'OPERATION TYPE', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'UPDATED AT', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  config_files: [
    { name: 'FILE', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'CREATED AT', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  cronjobs: [
    { name: 'NAME', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'COMMAND', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'FREQUENCY', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'RUN AS', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: 'REQUIRED BY',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  daemons: [
    { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Command', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'Run as', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: 'Required By',
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  network_rules: [
    {
      name: textDefinitionsNetworkRules.name.label,
      rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR,
    },
    {
      name: textDefinitionsNetworkRules.port.label,
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: textDefinitionsNetworkRules.cidrBlock.label,
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: textDefinitionsNetworkRules.protocol.label,
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: textDefinitionsNetworkRules.direction.label,
      rowVariation: RowVariation.BAR_EFFECT,
    },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  networks: [
    { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Cloud Provider', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: 'Region',
      rowVariation: RowVariation.BAR_EFFECT,
    },
    { name: 'CIDR Block', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  subnets: [
    { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Type', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'Region/Zone', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'CIDR Block', rowVariation: RowVariation.BAR_EFFECT },
    { name: '', rowVariation: RowVariation.ONE_BUTTON_EFFECT, alignEnd: true },
  ],
  teams_members: [
    { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Email', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  teams_invitations: [
    { name: 'Email', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Status', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    {
      name: 'Created At',
      rowVariation: RowVariation.BAR_EFFECT,
      alignEnd: true,
    },
  ],
  roles: [
    { name: 'Name', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Description', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  cloud_providers: [
    { name: 'PROVIDER', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'NAME', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  source_providers: [
    { name: 'PROVIDER', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'ACCOUNT', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  profile_teams_invitations: [
    { name: 'PROJECT NAME', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'TEAM NAME', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'CREATED AT', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'STATUS', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  servers: [
    { name: 'Hostname', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Provider', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Ip address', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  services: [
    { name: 'SERVICE', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'VERSION', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  ssh_keys: [
    { name: 'NAME KEY', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'FINGERPRINT', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  progress_viewer_table: [
    { name: 'Servers', rowVariation: RowVariation.CHECKBOX_EFFECT_WITH_BAR },
    { name: 'Duration', rowVariation: RowVariation.ONE_BUTTON_EFFECT },
    { name: 'Status', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  environment_invitations: [
    { name: 'MEMBER', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'MAIL', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'STATUS', rowVariation: RowVariation.BAR_EFFECT },
  ],
  environment_teams: [
    { name: 'TEAMS', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'ROLES', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.ONE_BUTTON_EFFECT,
      alignEnd: true,
    },
  ],
  parent_resource_links: [
    { name: 'DEPENDS ON', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'TYPE', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  children_resource_links: [
    { name: 'DEPENDENCIES', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'TYPE', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  environment_cloud_resources: [
    { name: 'NAME', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'TYPE', rowVariation: RowVariation.BAR_EFFECT },
    {
      name: '',
      rowVariation: RowVariation.TWO_BUTTONS_EFFECT,
      alignEnd: true,
    },
  ],
  usage_user_credits: [
    { name: 'PROJECT', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'NAME', rowVariation: RowVariation.BAR_EFFECT },
    { name: 'USED CREDITS', rowVariation: RowVariation.BAR_EFFECT },
    { name: '', rowVariation: RowVariation.ONE_BUTTON_EFFECT, alignEnd: true },
  ],
}

export default loadingTableCells
