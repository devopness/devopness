import React from 'react'
import {
  FaAws,
  FaDigitalOcean,
  FaServer,
  FaSort,
  FaGithub,
  FaCog
} from 'react-icons/fa'
import { GoKey } from 'react-icons/go'
import { IoLogoBitbucket } from 'react-icons/io'
import { AiOutlineGitlab } from 'react-icons/ai'
import { FiChevronLeft } from 'react-icons/fi'
import {
  MdCheckCircle,
  MdError,
  MdWarning,
  MdAlarmOn
} from 'react-icons/md'

const iconLoader = (icon, fontSize) => {
  switch (icon) {
    case 'aws': return <FaAws fontSize={fontSize} />
    case 'digitalOcean': return <FaDigitalOcean fontSize={fontSize} />
    case 'key': return <GoKey fontSize={fontSize} />
    case 'selfHosted': return <FaServer fontSize={fontSize} />
    case 'sortIcon': return <FaSort fontSize={fontSize} />
    case 'gitHub': return <FaGithub fontSize={fontSize} />
    case 'gitlab': return <AiOutlineGitlab fontSize={fontSize} />
    case 'bitbucket': return <IoLogoBitbucket fontSize={fontSize} />
    case 'leftArrow': return <FiChevronLeft fontSize={fontSize} />
    case 'config': return <FaCog fontSize={fontSize} />
    case 'error': return <MdError fontSize={fontSize} />
    case 'warning': return <MdWarning fontSize={fontSize} />
    case 'success': return <MdCheckCircle fontSize={fontSize} />
    case 'alarmOn': return <MdAlarmOn fontSize={fontSize} />
  }
}

export default iconLoader
