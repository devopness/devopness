// import React, { useState, useEffect } from 'react'

// import { storiesOf } from '@storybook/react'
// import { withKnobs, button, text, color, boolean, radios, select } from '@storybook/addon-knobs'
// import { action } from '@storybook/addon-actions'

// import { getColor } from '../../helpers/theme'

// import { DropdownOption } from '../Dropdown'
// import BreadCrumbs, { CrumbProps } from '.'
// import { ImageThemes } from './CrumbImage'

// const moduleOptions: DropdownOption[] = [
//   {
//     brokenSequence: false,
//     label: 'Environments',
//     icon: {
//       name: 'cubes',
//       bgColor: getColor('environment'),
//     },
//     onClick: action('Dropdown option clicked!')
//   },
//   {
//     brokenSequence: false,
//     label: 'Servers',
//     icon: {
//       name: 'server',
//       bgColor: getColor('server'),
//     },
//     onClick: action('Dropdown option clicked!')
//   },
//   {
//     brokenSequence: false,
//     label: 'Applications',
//     icon: {
//       name: 'devices',
//       bgColor: getColor('applications'),
//     },
//     onClick: action('Dropdown option clicked!')
//   },
//   {
//     brokenSequence: false,
//     label: 'Services',
//     icon: {
//       name: 'fillGearFill',
//       bgColor: getColor('service'),
//     },
//     onClick: action('Dropdown option clicked!')
//   },
//   {
//     brokenSequence: false,
//     label: 'SSH Keys',
//     icon: {
//       name: 'key',
//       bgColor: getColor('sshKey'),
//     },
//     onClick: action('Dropdown option clicked!')
//   },
//   {
//     brokenSequence: false,
//     label: 'Cron jobs',
//     icon: {
//       name: 'alarmOn',
//       bgColor: getColor('cronJob'),
//     },
//     onClick: action('Dropdown option clicked!')
//   },
//   {
//     brokenSequence: false,
//     label: 'Daemons',
//     icon: {
//       name: 'eye2Line',
//       bgColor: getColor('daemon'),
//     },
//     onClick: action('Dropdown option clicked!')
//   },
//   {
//     brokenSequence: false,
//     label: 'Network rules',
//     icon: {
//       name: 'security',
//       bgColor: getColor('networkRule'),
//     },
//     onClick: action('Dropdown option clicked!')
//   },
//   {
//     brokenSequence: true,
//     label: 'Project overview',
//     onClick: action('Dropdown option clicked!')
//   },
// ]

// export const Default = () => {
//   const [crumbs, setCrumbs] = useState<CrumbProps[]>([])
//   const [projectOptions, setProjectOptions] = useState<DropdownOption[]>([
//     {
//       brokenSequence: false,
//       label: 'All projects',
//       onClick: action('Dropdown option clicked!')
//     }
//   ])

//   const modules: CrumbProps = {
//     label: 'Modules',
//     onClick: action('Crumb clicked!'),
//     list: moduleOptions
//   }

//   button('Crumb - Add modules', () => {
//     setCrumbs(crumbs => [...crumbs, modules])
//   })

//   const addCrumb = (newCrumb: CrumbProps) => {
//     setCrumbs(crumbs => ([...crumbs, newCrumb]))
//   }

//   const removeCrumb = () => {
//     if (crumbs.length > 1) {
//       const crumbsData: CrumbProps[] = crumbs
//       crumbsData.pop()

//       setCrumbs([...crumbsData])
//     }
//   }

//   const newCrumb: CrumbProps = {
//     label: text('Crumb name', 'Crumb 01'),
//     onClick: action('Crumb clicked!'),
//     list: []
//   }

//   button('Crumbs - Remove new crumb', () => removeCrumb())
//   button('Crumbs - Add new crumb', () => addCrumb(newCrumb))

//   const themeSelected = select(
//     'Logo theme:',
//     [ImageThemes.Purple, ImageThemes.Dark],
//     ImageThemes.Purple
//   )

//   const projects: CrumbProps = {
//     label: 'Projects',
//     onClick: action('Crumb clicked!'),
//     list: projectOptions
//   }

//   let projectOption = text('Projects dropdown Option', 'Project 1')
//   let brokenSequence = boolean('Broken sequence', false)
//   let isLoading = boolean('loading', true)

//   let avatarDefault = 'default'
//   let optionsSize = {
//     Default: 'default',
//     'Avatar icon': 'icon',
//     'Avatar card': 'badge',
//   }
//   let avatar = radios('Avatar', optionsSize, avatarDefault)

//   let isAvatar =
//     avatar !== 'default' && (avatar === 'icon' || avatar === 'badge')

//   let iconList = {
//     'Icon 01': 'key',
//     'Icon 02': 'server',
//   }
//   let iconSelected =
//     avatar === 'icon' ? radios('Icons', iconList, 'key') : undefined

//   let bgColor = isAvatar ? text('Background', '#0496F5') : undefined

//   const badge = avatar === 'badge' ? { bgColor } : {}
//   const icon = avatar === 'icon' ? { name: iconSelected, bgColor } : {}

//   const newProject = {
//     label: projectOption,
//     onClick: action('Dropdown option clicked!'),
//     brokenSequence,
//     icon,
//     badge,
//   }

//   const addProject = (newProject: DropdownOption) => {
//     setProjectOptions((projects) => [newProject, ...projects])
//   }

//   const removeProject = () => {
//     if (projectOptions.length > 1) {
//       const newProjects = projectOptions
//       newProjects.shift()
//       setProjectOptions(newProjects)
//     }
//   }

//   button('Projects dropdown - Remove option', removeProject)
//   button('Projects dropdown - Add option', () => addProject(newProject))

//   let borderColor = color('Primary color', '#dfe6ff')
//   let backgroundColor = color('Secondary color', '#FFF')

//   useEffect(() => {
//     if (crumbs.length) {
//       const crumbsList = crumbs
//       crumbsList.shift()

//       setCrumbs([projects, ...crumbsList])
//     } else {
//       setCrumbs([projects])
//     }
//   }, [projects.list])

//   return (
//     <BreadCrumbs
//       navigateCrumbs={crumbs}
//       borderColor={borderColor}
//       backgroundColor={backgroundColor}
//       animationHideAndResizeImage={crumbs.length > 1}
//       theme={themeSelected}
//       isLoading={isLoading}
//       imageOnClick={action('Image clicked')}
//     />
//   )
// }

// storiesOf('Breadcrumbs', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)

export { }
