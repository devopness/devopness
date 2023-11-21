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
      bgColor: getColor('tailwind.orange.600'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Servers',
    icon: {
      name: 'server',
      bgColor: getColor('tailwind.blue.500'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Applications',
    icon: {
      name: 'devices',
      bgColor: getColor('tailwind.purple.500'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Services',
    icon: {
      name: 'fillGearFill',
      bgColor: getColor('tailwind.brown.400'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'SSH Keys',
    icon: {
      name: 'key',
      bgColor: getColor('tailwind.red.400'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Cron jobs',
    icon: {
      name: 'alarmOn',
      bgColor: getColor('tailwind.yellow.700'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Daemons',
    icon: {
      name: 'eye2Line',
      bgColor: getColor('tailwind.cyan.950'),
    },
    onClick: () => {},
  },
  {
    brokenSequence: false,
    label: 'Network rules',
    icon: {
      name: 'security',
      bgColor: getColor('tailwind.orange.500'),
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

const Template: ComponentStory<typeof BreadCrumbs> = (args) => {
  return <BreadCrumbs {...args} />
}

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
