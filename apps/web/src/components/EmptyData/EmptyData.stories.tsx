import React from 'react'

import type { ComponentMeta, ComponentStory } from '@storybook/react'

import EmptyDataComponent from '.'
import { getImageAssetURLFor } from 'src/helpers/assets'

const EMPTY_APPLICATIONS = getImageAssetURLFor('applications_module.svg')
const EMPTY_CRON_JOBS = getImageAssetURLFor('cron_jobs_module.svg')
const EMPTY_DAEMONS = getImageAssetURLFor('daemons_module.svg')
const EMPTY_SOURCE_PROVIDERS = getImageAssetURLFor(
  'source_providers_module.svg'
)
const EMPTY_ENVIRONMENTS = getImageAssetURLFor('environments_module.svg')
const EMPTY_NETWORK_RULES = getImageAssetURLFor('network_rules_module.svg')
const EMPTY_SERVERS = getImageAssetURLFor('servers_module.svg')
const EMPTY_SSH_KEYS = getImageAssetURLFor('ssh_keys_module.svg')
const EMPTY_SERVICES = getImageAssetURLFor('services_module.svg')

const optionsImage = {
  Applications: EMPTY_APPLICATIONS,
  'Cron jobs': EMPTY_CRON_JOBS,
  Daemons: EMPTY_DAEMONS,
  Environments: EMPTY_ENVIRONMENTS,
  Network_rules: EMPTY_NETWORK_RULES,
  Servers: EMPTY_SERVERS,
  Services: EMPTY_SERVICES,
  'SSH-Keys': EMPTY_SSH_KEYS,
  'Source providers': EMPTY_SOURCE_PROVIDERS,
}

export default {
  title: 'EmptyData',
  component: EmptyDataComponent,
  argTypes: {
    smallContainer: {
      control: 'boolean',
    },
    message: {
      control: 'text',
    },
    image: {
      options: optionsImage,
      control: {
        type: 'select',
      },
    },
  },
} as ComponentMeta<typeof EmptyDataComponent>

const Template: ComponentStory<typeof EmptyDataComponent> = (args) => (
  <EmptyDataComponent {...args} />
)

export const Default = Template.bind({})

Default.args = {
  message:
    'You do not have any items created for this module. To create use the Add button above.',
  smallContainer: false,
  image: EMPTY_APPLICATIONS,
}
