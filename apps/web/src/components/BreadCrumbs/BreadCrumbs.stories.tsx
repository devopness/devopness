import React from 'react'

import type { ComponentMeta, ComponentStory } from '@storybook/react'

import type { CrumbProps } from '.'
import BreadCrumbs from '.'
import { getColor } from '../../helpers/theme'
import type { DropdownOption } from '../Dropdown'
import { ImageThemes } from './CrumbImage'

const moduleOptions: DropdownOption[] = [
  {
    brokenSequence: false,
    label: 'Environments',
    icon: {
      name: 'cubes',
      bgColor: getColor('orange.600'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Servers',
    icon: {
      name: 'server',
      bgColor: getColor('blue.500'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Applications',
    icon: {
      name: 'devices',
      bgColor: getColor('purple.800'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Services',
    icon: {
      name: 'fillGearFill',
      bgColor: getColor('brown.400'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'SSH Keys',
    icon: {
      name: 'key',
      bgColor: getColor('red.400'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Cron jobs',
    icon: {
      name: 'alarmOn',
      bgColor: getColor('amber.800'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Daemons',
    icon: {
      name: 'eye2Line',
      bgColor: getColor('cyan.800'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Network rules',
    icon: {
      name: 'security',
      bgColor: getColor('orange.500'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: true,
    label: 'Project overview',
    onClick: () => {},
  },
]

const modules: CrumbProps = {
  label: 'Modules',
  onClick: () => {},
  list: moduleOptions,
}

const newCrumb: CrumbProps = {
  label: 'Crumb 01',
  onClick: () => {},
  list: [],
}

export default {
  title: 'BreadCrumbs',
  component: BreadCrumbs,
  argTypes: {
    borderColor: { control: 'color' },
    backgroundColor: { control: 'color' },
    isLoading: { control: 'boolean' },
    optionsSize: {
      control: 'select',
      options: [
        'Default',
        'Avatar icon',
        'Avatar card',
      ],
    },
  },
} as ComponentMeta<typeof BreadCrumbs>

const Template: ComponentStory<typeof BreadCrumbs> = (args) => (
  <BreadCrumbs {...args} />
)

export const Default = Template.bind({})

Default.args = {
  navigateCrumbs: [
    newCrumb,
    modules,
  ],
  borderColor: '#dfe6ff',
  backgroundColor: '#FFF',
  animationHideAndResizeImage: false,
  theme: ImageThemes.Purple,
  isLoading: false,
  imageOnClick: () => {},
}
