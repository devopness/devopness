import React from 'react'
import { FaAws, FaDigitalOcean, FaServer } from 'react-icons/fa'
import { GoKey } from 'react-icons/go'

const iconLoader = (icon) => {
  switch (icon) {
    case 'aws': return <FaAws />
    case 'digitalOcean': return <FaDigitalOcean />
    case 'key': return <GoKey />
    case 'selfHosted': return <FaServer />
    default: return <FaAws />
  }
}

export default iconLoader
