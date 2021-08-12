import React from 'react'
import {
  // Github Octicons icons
  GoKey,
  GoGitCommit,
  // Ant Design Icons
  AiOutlineDeploymentUnit,
  AiOutlineCheck,
  AiOutlineCloudServer,
  // BoxIcons
  BiGitBranch,
  // Font Awesome
  FaServer,
  FaSort,
  FaCog,
  FaLockOpen,
  FaLock,
  FaCubes,
  FaCopy,
  FaRegCopy,
  FaUserCheck,
  FaUserClock,
  FaUserTimes,
  // Material Design icons
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdCheckCircle,
  MdError,
  MdWarning,
  MdAlarmOn,
  MdDelete,
  MdEdit,
  MdSecurity,
  MdDevices,
  MdSettings,
  MdSnooze,
  MdTimerOff,
  MdPersonOutline,
  MdLens,
  MdAdd,
  // Remix Icon
  RiEye2Line,
  // Bootstrap Icons
  BsFillGearFill,
  // Feather
  FiLogOut,
  FiGitBranch,
  // Devicons
  DiCodeBadge,
  // Grommet-Icons
  GrConnect,
  GrLaunch,
  GrStorage,
  // Heroicons
  HiOutlineServer,
} from 'react-icons/all'
import { getImageAssetURLFor } from './assets'

const bitbucketSVG = getImageAssetURLFor('icons_svgs/bitbucket.svg')
const bitbucketWhiteSVG = getImageAssetURLFor('icons_svgs/bitbucket_white.svg')
const githubSVG = getImageAssetURLFor('icons_svgs/github.svg')
const githubWhiteSVG = getImageAssetURLFor('icons_svgs/github_white.svg')
const gitlabSVG = getImageAssetURLFor('icons_svgs/gitlab.svg')
const c_sharpSVGsvg = getImageAssetURLFor('icons_svgs/c_sharp.svg')
const dockerSVG = getImageAssetURLFor('icons_svgs/docker.svg')
const dotnetSVG = getImageAssetURLFor('icons_svgs/dotnet.svg')
const htmlSVG = getImageAssetURLFor('icons_svgs/html.svg')
const laravelSVG = getImageAssetURLFor('icons_svgs/laravel.svg')
const nodejsSVG = getImageAssetURLFor('icons_svgs/nodejs.svg')
const phpSVG = getImageAssetURLFor('icons_svgs/php.svg')
const pythonSVG = getImageAssetURLFor('icons_svgs/python.svg')
const awsSVG = getImageAssetURLFor('icons_svgs/aws.svg')
const digitaloceanSVG = getImageAssetURLFor('icons_svgs/digitalocean.svg')

interface IconList {
  type: string
  accessor: string
  component: any
}

export const iconList: IconList[] = [
  { type: 'icon', accessor: 'key', component: GoKey },
  { type: 'icon', accessor: 'server', component: FaServer },
  { type: 'icon', accessor: 'sortIcon', component: FaSort },
  { type: 'icon', accessor: 'add', component: MdAdd },
  {
    type: 'icon',
    accessor: 'downArrow',
    component: MdKeyboardArrowDown,
  },
  { type: 'icon', accessor: 'upArrow', component: MdKeyboardArrowUp },
  {
    type: 'icon',
    accessor: 'leftArrow',
    component: MdKeyboardArrowLeft,
  },
  {
    type: 'icon',
    accessor: 'rightArrow',
    component: MdKeyboardArrowRight,
  },
  { type: 'icon', accessor: 'config', component: FaCog },
  { type: 'icon', accessor: 'userCheck', component: FaUserCheck },
  { type: 'icon', accessor: 'userClock', component: FaUserClock },
  { type: 'icon', accessor: 'userTimes', component: FaUserTimes },
  { type: 'icon', accessor: 'error', component: MdError },
  { type: 'icon', accessor: 'warning', component: MdWarning },
  { type: 'icon', accessor: 'checkCircle', component: MdCheckCircle },
  { type: 'icon', accessor: 'alarmOn', component: MdAlarmOn },
  { type: 'icon', accessor: 'delete', component: MdDelete },
  { type: 'icon', accessor: 'edit', component: MdEdit },
  { type: 'icon', accessor: 'lockOpen', component: FaLockOpen },
  { type: 'icon', accessor: 'lock', component: FaLock },
  { type: 'icon', accessor: 'eye2Line', component: RiEye2Line },
  { type: 'icon', accessor: 'cubes', component: FaCubes },
  { type: 'icon', accessor: 'security', component: MdSecurity },
  { type: 'icon', accessor: 'fillGearFill', component: BsFillGearFill },
  { type: 'icon', accessor: 'devices', component: MdDevices },
  { type: 'icon', accessor: 'logout', component: FiLogOut },
  { type: 'icon', accessor: 'codeBadge', component: DiCodeBadge },
  { type: 'icon', accessor: 'logout', component: FiLogOut },
  { type: 'icon', accessor: 'snooze', component: MdSnooze },
  { type: 'icon', accessor: 'timeroff', component: MdTimerOff },
  {
    type: 'icon',
    accessor: 'deploy',
    component: AiOutlineDeploymentUnit,
  },
  { type: 'icon', accessor: 'outlineCheck', component: AiOutlineCheck },
  { type: 'icon', accessor: 'settings', component: MdSettings },
  { type: 'icon', accessor: 'branch', component: BiGitBranch },
  { type: 'icon', accessor: 'commit', component: GoGitCommit },
  { type: 'icon', accessor: 'user', component: MdPersonOutline },
  { type: 'icon', accessor: 'copy', component: FaCopy },
  { type: 'icon', accessor: 'regCopy', component: FaRegCopy },
  { type: 'icon', accessor: 'lens', component: MdLens },
  { type: 'icon', accessor: 'launch', component: GrLaunch },
  { type: 'icon', accessor: 'connect', component: GrConnect },
  {
    type: 'icon',
    accessor: 'cloudServer',
    component: AiOutlineCloudServer,
  },
  {
    type: 'icon',
    accessor: 'gitBranch',
    component: FiGitBranch,
  },
  { type: 'icon', accessor: 'outlineServer', component: HiOutlineServer },
  { type: 'icon', accessor: 'storage', component: GrStorage },

  { type: 'image', accessor: 'github', component: githubSVG },
  { type: 'image', accessor: 'github_white', component: githubWhiteSVG },
  { type: 'image', accessor: 'gitlab', component: gitlabSVG },
  { type: 'image', accessor: 'bitbucket', component: bitbucketSVG },
  {
    type: 'image',
    accessor: 'bitbucket_white',
    component: bitbucketWhiteSVG,
  },
  { type: 'image', accessor: 'docker', component: dockerSVG },
  { type: 'image', accessor: 'dotnetcore', component: c_sharpSVGsvg },
  { type: 'image', accessor: 'html', component: htmlSVG },
  { type: 'image', accessor: 'nodejs', component: nodejsSVG },
  { type: 'image', accessor: 'php', component: phpSVG },
  { type: 'image', accessor: 'python', component: pythonSVG },
  { type: 'image', accessor: 'aspnetcore', component: dotnetSVG },
  { type: 'image', accessor: 'laravel', component: laravelSVG },
  { type: 'image', accessor: 'aws', component: awsSVG },
  {
    type: 'image',
    accessor: 'digitalocean',
    component: digitaloceanSVG,
  },
]

const iconLoader = (
  accessorName: string,
  size: number = 13,
  color: string = '',
  opacity: number = 1
): JSX.Element => {
  const [Icon] = iconList.filter(({ accessor }) => accessor === accessorName)

  switch (Icon?.type) {
    case 'icon':
      const IconElement = Icon.component
      return <IconElement opacity={opacity} size={size} color={color} />
    case 'image':
      return (
        <img
          width={`${size || 12}px`}
          height={`${size || 12}px`}
          src={Icon.component}
        />
      )
  }
  return <></>
}

export default iconLoader
