import React, { useState, useEffect } from 'react'

import { storiesOf } from "@storybook/react";
import { withKnobs, button, text, boolean, radios, select } from '@storybook/addon-knobs'
import { action } from '@storybook/addon-actions';

import { getColor } from '../../app/helpers/theme';

import { DropdownOption } from '../Dropdown'
import BreadCrumbs, { Crumb } from '.';
import { ImageThemes } from './CrumbImage';

export const Default = () => {
  const [crumbs, setCrumbs] = useState<Crumb[]>([])
  const [projectOptions, setProjectOptions] = useState<DropdownOption[]>([
    {
      brokenSequence: false,
      label: 'All projects',
      onClick: action('Dropdown option clicked!')
    }
  ])

  button('Crumb - Add modules', () => {
    setCrumbs(crumbs => [...crumbs, modules])
  })

  const addCrumb = (newCrumb: Crumb) => {
    setCrumbs(crumbs => ([...crumbs, newCrumb]))
  }

  const removeCrumb = () => {
    if (crumbs.length > 1) {
      const crumbsData: Crumb[] = crumbs
      crumbsData.pop()

      setCrumbs([...crumbsData])
    }
  }

  const newCrumb: Crumb = {
    label: text('Crumb name', 'Crumb 01'),
    onClick: action('Crumb clicked!'),
    list: []
  }

  button('Crumbs - Remove new crumb', () => removeCrumb())
  button('Crumbs - Add new crumb', () => addCrumb(newCrumb))

  const themeSelected = select(
    'Logo theme:',
    [ImageThemes.Purple, ImageThemes.Dark],
    ImageThemes.Purple
  )

  const moduleOptions: DropdownOption[] = [
    {
      brokenSequence: false,
      label: 'Environments',
      icon: 'cubes',
      iconBgColor: getColor('environment'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Servers',
      icon: 'server',
      iconBgColor: getColor('server'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Applications',
      icon: 'devices',
      iconBgColor: getColor('applications'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Services',
      icon: 'fillGearFill',
      iconBgColor: getColor('service'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'SSH Keys',
      icon: 'key',
      iconBgColor: getColor('sshKey'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Cron jobs',
      icon: 'alarmOn',
      iconBgColor: getColor('cronJob'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Daemons',
      icon: 'eye2Line',
      iconBgColor: getColor('daemon'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: false,
      label: 'Network rules',
      icon: 'security',
      iconBgColor: getColor('network'),
      onClick: action('Dropdown option clicked!')
    },
    {
      brokenSequence: true,
      label: 'Project overview',
      onClick: action('Dropdown option clicked!')
    },
  ]

  const projects: Crumb = {
    label: 'Projects',
    onClick: action('Crumb clicked!'),
    list: projectOptions
  }

  const modules: Crumb = {
    label: 'Modules',
    onClick: action('Crumb clicked!'),
    list: moduleOptions
  }

  let projectOption = text('Projects dropdown Option', 'Project 1')
  let brokenSequence = boolean('Broken sequence', false)

  let avatarDefault = 'default'
  let optionsSize = {
    'Default': 'default',
    'Avatar icon': 'icon',
    'Avatar card': 'badge'
  }
  let avatar = radios('Avatar', optionsSize, avatarDefault)

  let isAvatar = (avatar !== 'default') && ((avatar === 'icon') || (avatar === 'badge'))

  let iconList = {
    'Icon 01': 'key',
    'Icon 02': 'server'
  }
  let iconSelected = (avatar === 'icon') ? radios('Icons', iconList, 'key') : undefined

  let bgColor = isAvatar ? text('Background', '#0496F5') : undefined

  let newProject = {
    label: projectOption,
    onClick: action('Dropdown option clicked!'),
    brokenSequence,
    badge: avatar === 'badge',
    badgeBgColor: bgColor,
    icon: iconSelected,
    iconBgColor: bgColor
  }

  const addProject = (newProject: DropdownOption) => {
    setProjectOptions(projects => ([newProject, ...projects]))
  }

  const removeProject = () => {
    if (projectOptions.length > 1) {
      const newProjects = projectOptions
      newProjects.shift()
      setProjectOptions(newProjects)
    }
  }

  button('Projects dropdown - Remove option', removeProject)
  button('Projects dropdown - Add option', () => addProject(newProject))

  let primaryColor = text('Primary color', '#dfe6ff')
  let secondaryColor = text('Secondary color', '#FFF')

  useEffect(() => {
    if (crumbs.length) {
      const crumbsList = crumbs
      crumbsList.shift()

      setCrumbs([projects, ...crumbsList])
    } else {
      setCrumbs([projects])
    }
  }, [projects.list])

  return (
    <BreadCrumbs
      crumbs={crumbs}
      primaryColor={primaryColor}
      secondaryColor={secondaryColor}
      animationHideAndResizeImage={crumbs.length > 1}
      theme={themeSelected}
      imageOnClick={action('Image clicked')}
    />
  )
}

storiesOf("Menu Breadcrumb", module)
  .addDecorator(withKnobs)
  .add("Default", () => <Default />)
