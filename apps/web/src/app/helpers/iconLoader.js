import React from 'react'
import {
  FaAws,
  FaDigitalOcean,
  FaServer,
  FaSort,
  FaGithub
} from 'react-icons/fa'
import { GoKey } from 'react-icons/go'
import { IoLogoBitbucket } from 'react-icons/io'
import { AiOutlineGitlab } from 'react-icons/ai'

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
    default: return <FaAws fontSize={fontSize} />
  }
}

export default iconLoader
