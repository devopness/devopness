import React from 'react'
import { GoKey } from 'react-icons/go'
import { IoLogoBitbucket } from 'react-icons/io'
import { AiOutlineGitlab } from 'react-icons/ai'
import {
  FaAws,
  FaDigitalOcean,
  FaServer,
  FaSort,
  FaGithub,
  FaCog
} from 'react-icons/fa'
import {
  MdKeyboardArrowLeft,
  MdCheckCircle,
  MdError,
  MdWarning,
  MdAlarmOn,
  MdDelete,
  MdBorderColor,
  MdHttps
} from 'react-icons/md'

export const iconList = [
  { icon: 'aws', component: FaAws },
  { icon: 'digitalOcean', component: FaDigitalOcean },
  { icon: 'key', component: GoKey },
  { icon: 'selfHosted', component: FaServer },
  { icon: 'sortIcon', component: FaSort },
  { icon: 'gitHub', component: FaGithub },
  { icon: 'gitlab', component: AiOutlineGitlab },
  { icon: 'bitbucket', component: IoLogoBitbucket },
  { icon: 'leftArrow', component: MdKeyboardArrowLeft },
  { icon: 'config', component: FaCog },
  { icon: 'error', component: MdError },
  { icon: 'warning', component: MdWarning },
  { icon: 'success', component: MdCheckCircle },
  { icon: 'alarmOn', component: MdAlarmOn },
  { icon: 'delete', component: MdDelete },
  { icon: 'editLine', component: MdBorderColor },
  { icon: 'lockHttps', component: MdHttps },
]

const iconLoader = (iconName, fontSize) => {
  const [Icon] = iconList
    .filter(({ icon }) => (icon === iconName))
    .map(({ component }) => (component))

  return Icon ? <Icon fontSize={fontSize} /> : <></>
}

export default iconLoader
