import React from 'react'

// Github Octicons icons
import { GoKey } from '@react-icons/all-files/go/GoKey'
import { GoGitCommit } from '@react-icons/all-files/go/GoGitCommit'

// Ant Design Icons
import { AiOutlineDeploymentUnit } from '@react-icons/all-files/ai/AiOutlineDeploymentUnit'
import { AiOutlineCloudServer } from '@react-icons/all-files/ai/AiOutlineCloudServer'
import { AiOutlineCheck } from '@react-icons/all-files/ai/AiOutlineCheck'
import { AiOutlineSafety } from '@react-icons/all-files/ai/AiOutlineSafety'

// BoxIcons
import { BiGitBranch } from '@react-icons/all-files/bi/BiGitBranch'

// Font Awesome
import { FaServer } from '@react-icons/all-files/fa/FaServer'
import { FaSort } from '@react-icons/all-files/fa/FaSort'
import { FaCog } from '@react-icons/all-files/fa/FaCog'
import { FaLockOpen } from '@react-icons/all-files/fa/FaLockOpen'
import { FaLock } from '@react-icons/all-files/fa/FaLock'
import { FaCubes } from '@react-icons/all-files/fa/FaCubes'
import { FaCopy } from '@react-icons/all-files/fa/FaCopy'
import { FaRegCopy } from '@react-icons/all-files/fa/FaRegCopy'
import { FaUserCheck } from '@react-icons/all-files/fa/FaUserCheck'
import { FaUserClock } from '@react-icons/all-files/fa/FaUserClock'
import { FaUserTimes } from '@react-icons/all-files/fa/FaUserTimes'

// Material Design icons
import { MdKeyboardArrowDown } from '@react-icons/all-files/md/MdKeyboardArrowDown'
import { MdKeyboardArrowUp } from '@react-icons/all-files/md/MdKeyboardArrowUp'
import { MdKeyboardArrowLeft } from '@react-icons/all-files/md/MdKeyboardArrowLeft'
import { MdKeyboardArrowRight } from '@react-icons/all-files/md/MdKeyboardArrowRight'
import { MdCheckCircle } from '@react-icons/all-files/md/MdCheckCircle'
import { MdError } from '@react-icons/all-files/md/MdError'
import { MdWarning } from '@react-icons/all-files/md/MdWarning'
import { MdAlarmOn } from '@react-icons/all-files/md/MdAlarmOn'
import { MdDelete } from '@react-icons/all-files/md/MdDelete'
import { MdEdit } from '@react-icons/all-files/md/MdEdit'
import { MdSecurity } from '@react-icons/all-files/md/MdSecurity'
import { MdDevices } from '@react-icons/all-files/md/MdDevices'
import { MdSettings } from '@react-icons/all-files/md/MdSettings'
import { MdSnooze } from '@react-icons/all-files/md/MdSnooze'
import { MdTimerOff } from '@react-icons/all-files/md/MdTimerOff'
import { MdPersonOutline } from '@react-icons/all-files/md/MdPersonOutline'
import { MdLens } from '@react-icons/all-files/md/MdLens'
import { MdAdd } from '@react-icons/all-files/md/MdAdd'

// Remix Icon
import { RiEye2Line } from '@react-icons/all-files/ri/RiEye2Line'
import { RiMapPinLine } from '@react-icons/all-files/ri/RiMapPinLine'

// Bootstrap Icons
import { BsFillGearFill } from '@react-icons/all-files/bs/BsFillGearFill'

// Feather
import { FiLogOut } from '@react-icons/all-files/fi/FiLogOut'
import { FiGitBranch } from '@react-icons/all-files/fi/FiGitBranch'
import { FiPlusCircle } from '@react-icons/all-files/fi/FiPlusCircle'

// Devicons
import { DiCodeBadge } from '@react-icons/all-files/di/DiCodeBadge'

// Devicons
import { FiServer } from '@react-icons/all-files/fi/FiServer'

// Grommet-Icons
import { GrLaunch } from '@react-icons/all-files/gr/GrLaunch'
import { GrConnect } from '@react-icons/all-files/gr/GrConnect'
import { GrStorage } from '@react-icons/all-files/gr/GrStorage'
import { getImageAssetURLFor } from './assets'

import ubuntuSVG from 'src/assets/images/icons_svgs/ubuntu.svg'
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
const gcpSVG = getImageAssetURLFor('icons_svgs/gcp.svg')

interface IconList {
  type: string
  accessor: string
  component: any
}

export const iconList: IconList[] = [
  { type: 'icon', accessor: 'key', component: GoKey },
  { type: 'icon', accessor: 'server', component: FaServer },
  { type: 'icon', accessor: 'self-hosted', component: FaServer },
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
  { type: 'icon', accessor: 'branch', component: FiGitBranch },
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
  { type: 'icon', accessor: 'outlineServer', component: FiServer },
  { type: 'icon', accessor: 'storage', component: GrStorage },
  { type: 'icon', accessor: 'mapPinLine', component: RiMapPinLine },
  { type: 'icon', accessor: 'outlineSafety', component: AiOutlineSafety },
  { type: 'icon', accessor: 'plusCircle', component: FiPlusCircle },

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
  {
    type: 'image',
    accessor: 'ubuntu',
    component: ubuntuSVG,
  },
  {
    type: 'image',
    accessor: 'gcp',
    component: gcpSVG,
  },
]

const iconLoader = (
  accessorName: string = '',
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
